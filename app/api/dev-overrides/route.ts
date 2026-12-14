import { NextResponse } from "next/server";
import { clientIp, passwordLocked, recordPasswordFail, recordPasswordSuccess, sleep } from "@/lib/guard";

// /dev 画面からの上書き(overrides.json)を、パスワード確認のうえで GitHub に直接コミットする。
// 必要な環境変数(Vercel): DEV_PASSWORD / GITHUB_REPO / GITHUB_TOKEN_SUBMIT (投稿フォームと同じトークンでよい)
// 任意: SUBMIT_BRANCH(既定 main)
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const OVR_PATH = "scripts/overrides.json";
const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });

const ghHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json",
});

// 書き込んでよい項目だけに絞る(想定外のキーが repo に入らないように)
const ALLOWED: Record<string, (v: unknown) => boolean> = {
  name: (v) => typeof v === "string",
  nameEn: (v) => typeof v === "string",
  nameJp: (v) => typeof v === "string",
  group: (v) => typeof v === "string",
  language: (v) => Array.isArray(v) && v.every((x) => typeof x === "string"),
  subscriberCount: (v) => typeof v === "number" && Number.isFinite(v),
  thumbnail: (v) => typeof v === "string",
  isActive: (v) => typeof v === "boolean",
  exclude: (v) => typeof v === "boolean",
};

function sanitize(edits: unknown): Record<string, Record<string, unknown>> | null {
  if (!edits || typeof edits !== "object" || Array.isArray(edits)) return null;
  const out: Record<string, Record<string, unknown>> = {};
  const dropped: string[] = [];
  for (const [id, val] of Object.entries(edits as Record<string, unknown>)) {
    if (typeof id !== "string" || id.length > 80) { dropped.push(id); continue; }
    if (!val || typeof val !== "object" || Array.isArray(val)) { dropped.push(id); continue; }
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(val as Record<string, unknown>)) {
      const check = ALLOWED[k];
      // 合わない項目は全体を止めず、その項目だけ落とす(古い画面で作った「国」などの残り対策)
      if (!check || !check(v)) { dropped.push(`${id}.${k}`); continue; }
      clean[k] = v;
    }
    if (Object.keys(clean).length) out[id] = clean;
  }
  if (dropped.length) console.error("dev-overrides dropped fields:", dropped.join(", "));
  return Object.keys(out).length && Object.keys(out).length <= 500 ? out : null;
}

export async function POST(req: Request) {
  const { DEV_PASSWORD, GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  const branch = process.env.SUBMIT_BRANCH || "main";
  if (!DEV_PASSWORD || !GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) {
    return json({ code: "not_configured" }, 503);
  }

  let password = "";
  let editsRaw: unknown = null;
  try {
    const body = await req.json();
    password = String(body?.password ?? "");
    editsRaw = body?.edits;
  } catch { /* JSONでなければ無効扱い */ }
  const ip = clientIp(req);
  if (passwordLocked(ip)) return json({ code: "locked" }, 429);
  if (!password || password !== DEV_PASSWORD) {
    await sleep(recordPasswordFail(ip));
    return json({ code: "wrong_password" }, 401);
  }
  recordPasswordSuccess(ip);
  const edits = sanitize(editsRaw);
  if (!edits) return json({ code: "invalid" }, 400);

  try {
    // 現在の overrides.json を取得して合体させる
    let current: Record<string, Record<string, unknown>> = {};
    let sha: string | undefined;
    const gr = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${OVR_PATH}?ref=${branch}`, { headers: ghHeaders(GITHUB_TOKEN_SUBMIT) });
    if (gr.ok) {
      const gj = await gr.json();
      sha = gj.sha as string | undefined;
      const text = Buffer.from(String(gj.content ?? ""), "base64").toString("utf-8");
      const parsed: unknown = text.trim() ? JSON.parse(text) : {};
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) current = parsed as typeof current;
    } else if (gr.status !== 404) {
      throw new Error(`GitHub API ${gr.status}`);
    }
    const merged: typeof current = { ...current };
    for (const [id, e] of Object.entries(edits)) merged[id] = { ...(merged[id] ?? {}), ...e };

    const put = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${OVR_PATH}`, {
      method: "PUT",
      headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
      body: JSON.stringify({
        message: `dev: overrides update (${Object.keys(edits).length} entries)`,
        content: Buffer.from(JSON.stringify(merged, null, 2), "utf-8").toString("base64"),
        branch,
        ...(sha ? { sha } : {}),
      }),
    });
    if (!put.ok) throw new Error(`GitHub API ${put.status}`);

    // データ統合ワークフローをすぐ起動する(失敗しても毎朝の定期実行で反映される)
    let triggered = false;
    try {
      const d = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/actions/workflows/update-data.yml/dispatches`, {
        method: "POST",
        headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
        body: JSON.stringify({ ref: branch }),
      });
      triggered = d.ok;
    } catch { /* 任意なので無視 */ }

    return json({ code: "ok", count: Object.keys(edits).length, triggered });
  } catch (e) {
    console.error("dev-overrides failed:", e);
    return json({ code: "error" }, 500);
  }
}
