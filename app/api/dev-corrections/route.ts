import { NextResponse } from "next/server";
import { clientIp, passwordLocked, recordPasswordFail, recordPasswordSuccess, sleep } from "@/lib/guard";
import { inboxRepoOf, inboxListDir, inboxReadJson } from "@/lib/inbox";

// /dev 画面から、修正依頼(受信箱 c/)の一覧取得と処理を行う。
// action: "apply"=overrides.json に {group} または {name} を書き込んでデータ更新を起動し、対応済みに閉じる
//         "rejected"=却下 / "done"=適用せず対応済みとして閉じる
// 処理済みの記録は本体の scripts/sources/correction-state.json(削除依頼の removal-state.json と同じ考え方)。
// パスワード確認は /api/dev-overrides と同じ DEV_PASSWORD を使う。
// 必要な環境変数(Vercel): DEV_PASSWORD / GITHUB_REPO / GITHUB_TOKEN_SUBMIT
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATE_PATH = "scripts/sources/correction-state.json";
const OVR_PATH = "scripts/overrides.json";
type CorrectionState = Record<string, { status?: string; file?: string }>;
type CorrectionReq = { id: string; name?: string; group?: string; url?: string; field?: string; value?: string; contact?: string; at?: string; status?: string };

const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });

const ghHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json",
});

async function readJsonFile<T>(repo: string, token: string, path: string, branch: string): Promise<{ data: T | null; sha: string | undefined }> {
  const r = await fetch(`https://api.github.com/repos/${repo}/contents/${path}?ref=${branch}`, { headers: ghHeaders(token), cache: "no-store" });
  if (r.status === 404) return { data: null, sha: undefined };
  if (!r.ok) throw new Error(`GitHub API ${r.status}`);
  const j = await r.json();
  const text = Buffer.from(String(j.content ?? ""), "base64").toString("utf-8");
  return { data: text.trim() ? (JSON.parse(text) as T) : null, sha: j.sha as string | undefined };
}

async function writeJsonFile(repo: string, token: string, path: string, branch: string, data: unknown, sha: string | undefined, message: string, indent = 1) {
  const put = await fetch(`https://api.github.com/repos/${repo}/contents/${path}`, {
    method: "PUT",
    headers: ghHeaders(token),
    body: JSON.stringify({
      message,
      content: Buffer.from(JSON.stringify(data, null, indent), "utf-8").toString("base64"),
      branch,
      ...(sha ? { sha } : {}),
    }),
  });
  if (!put.ok) throw new Error(`GitHub API ${put.status}`);
}

// 受信箱(c/)の依頼を、状態ファイルの上書き込みで1つの一覧にする
async function mergedList(repo: string, token: string, branch: string): Promise<CorrectionReq[]> {
  const { data } = await readJsonFile<CorrectionState>(repo, token, STATE_PATH, branch).catch(() => ({ data: null, sha: undefined }));
  const state = data && typeof data === "object" ? data : {};
  const inbox = inboxRepoOf(repo);
  const names = (await inboxListDir(token, inbox, "c")).slice(0, 200);
  const items: CorrectionReq[] = [];
  for (const n of names) {
    const r = await inboxReadJson<CorrectionReq>(token, inbox, `c/${n}`);
    if (r && r.id) items.push({ ...r, status: state[`${r.id}|${r.at}`]?.status ?? r.status });
  }
  return items;
}

export async function GET() {
  const { GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  const branch = process.env.SUBMIT_BRANCH || "main";
  if (!GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) return json({ code: "not_configured" }, 503);
  try {
    return json({ code: "ok", list: await mergedList(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, branch) });
  } catch (e) {
    console.error("dev-corrections GET failed:", e);
    return json({ code: "error" }, 500);
  }
}

export async function POST(req: Request) {
  const { DEV_PASSWORD, GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  const branch = process.env.SUBMIT_BRANCH || "main";
  if (!DEV_PASSWORD || !GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) {
    return json({ code: "not_configured" }, 503);
  }

  let password = "", id = "", at = "", action = "";
  try {
    const body = await req.json();
    password = String(body?.password ?? "");
    id = String(body?.id ?? "");
    at = String(body?.at ?? "");
    action = String(body?.action ?? "");
  } catch { /* JSONでなければ無効扱い */ }
  const ip = clientIp(req);
  if (passwordLocked(ip)) return json({ code: "locked" }, 429);
  if (!password || password !== DEV_PASSWORD) {
    await sleep(recordPasswordFail(ip));
    return json({ code: "wrong_password" }, 401);
  }
  recordPasswordSuccess(ip);
  if (!id || !at || (action !== "apply" && action !== "rejected" && action !== "done")) return json({ code: "invalid" }, 400);

  try {
    // 対象の依頼を受信箱から引く(適用する値は画面からではなく依頼ファイルの内容を使う)
    const inbox = inboxRepoOf(GITHUB_REPO);
    const names = (await inboxListDir(GITHUB_TOKEN_SUBMIT, inbox, "c")).slice(0, 200);
    let file: string | undefined;
    let target: CorrectionReq | null = null;
    for (const n of names) {
      const r = await inboxReadJson<CorrectionReq>(GITHUB_TOKEN_SUBMIT, inbox, `c/${n}`);
      if (r && r.id === id && r.at === at) { file = n; target = r; break; }
    }
    if (!file || !target) return json({ code: "not_found" }, 404);

    let triggered = false;
    if (action === "apply") {
      const field = target.field;
      let value = String(target.value ?? "").trim().slice(0, 200);
      if ((field !== "group" && field !== "name") || !value) return json({ code: "invalid" }, 400);
      // 個人勢の表記ゆれはデータ上の正式表記に寄せる(「個人勢」という事務所が別に立たないように)
      if (field === "group" && /^(個人勢|個人|無所属|所属なし|independent|indie|개인세|개인|無所屬|个人势)$/i.test(value)) value = "Independent";
      // 現在の overrides.json を取得して合体させる(dev-overrides と同じ書き方)
      const { data, sha } = await readJsonFile<Record<string, Record<string, unknown>>>(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, OVR_PATH, branch);
      const current = data && typeof data === "object" && !Array.isArray(data) ? data : {};
      const merged = { ...current, [id]: { ...(current[id] ?? {}), [field]: value } };
      await writeJsonFile(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, OVR_PATH, branch, merged, sha, `dev: correction applied (${field}): ${String(target.name ?? id)}`, 2);
      // データ統合ワークフローをすぐ起動する(失敗しても定期実行で反映される)
      try {
        const d = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/actions/workflows/update-data.yml/dispatches`, {
          method: "POST",
          headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
          body: JSON.stringify({ ref: branch }),
        });
        triggered = d.ok;
      } catch { /* 任意なので無視 */ }
    }

    const status = action === "apply" ? "done" : action;
    const { data, sha: stateSha } = await readJsonFile<CorrectionState>(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, STATE_PATH, branch);
    const state = data && typeof data === "object" ? data : {};
    state[`${id}|${at}`] = { status, file };
    await writeJsonFile(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, STATE_PATH, branch, state, stateSha, `dev: correction request ${status}: ${id} (inbox)`);

    return json({ code: "ok", triggered });
  } catch (e) {
    console.error("dev-corrections failed:", e);
    return json({ code: "error" }, 500);
  }
}
