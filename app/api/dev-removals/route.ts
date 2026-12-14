import { NextResponse } from "next/server";
import { clientIp, passwordLocked, recordPasswordFail, recordPasswordSuccess, sleep } from "@/lib/guard";
import { inboxRepoOf, inboxListDir, inboxReadJson } from "@/lib/inbox";

// /dev 画面から、削除依頼(scripts/sources/removal-requests.json)の状態を変える。
// status: "rejected"=却下(保留の取り消し) / "done"=対応済みとして閉じる。
// パスワード確認は /api/dev-overrides と同じ DEV_PASSWORD を使う。
// 必要な環境変数(Vercel): DEV_PASSWORD / GITHUB_REPO / GITHUB_TOKEN_SUBMIT
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const REQ_PATH = "scripts/sources/removal-requests.json";
const STATE_PATH = "scripts/sources/removal-state.json";
type RemovalState = Record<string, { status?: string; file?: string }>;

async function readState(repo: string, token: string, branch: string): Promise<{ state: RemovalState; sha: string | undefined }> {
  const r = await fetch(`https://api.github.com/repos/${repo}/contents/${STATE_PATH}?ref=${branch}`, { headers: ghHeaders(token), cache: "no-store" });
  if (r.status === 404) return { state: {}, sha: undefined };
  if (!r.ok) return { state: {}, sha: undefined };
  const j = await r.json();
  const text = Buffer.from(String(j.content ?? ""), "base64").toString("utf-8");
  const parsed: unknown = text.trim() ? JSON.parse(text) : {};
  return { state: parsed && typeof parsed === "object" ? (parsed as RemovalState) : {}, sha: j.sha as string | undefined };
}

// 本体ファイルの依頼 + 受信箱(r/)の依頼を、状態ファイルの上書き込みで1つの一覧にする
async function mergedList(repo: string, token: string, branch: string): Promise<RemovalReq[]> {
  let legacy: RemovalReq[] = [];
  const gr = await fetch(`https://api.github.com/repos/${repo}/contents/${REQ_PATH}?ref=${branch}`, { headers: ghHeaders(token), cache: "no-store" });
  if (gr.ok) {
    const gj = await gr.json();
    const text = Buffer.from(String(gj.content ?? ""), "base64").toString("utf-8");
    const parsed: unknown = text.trim() ? JSON.parse(text) : [];
    if (Array.isArray(parsed)) legacy = parsed as RemovalReq[];
  }
  const { state } = await readState(repo, token, branch);
  const inbox = inboxRepoOf(repo);
  const names = (await inboxListDir(token, inbox, "r")).slice(0, 200);
  const inboxItems: RemovalReq[] = [];
  for (const n of names) {
    const r = await inboxReadJson<RemovalReq>(token, inbox, `r/${n}`);
    if (r && r.id) inboxItems.push({ ...r, status: state[`${r.id}|${r.at}`]?.status ?? r.status });
  }
  return [...legacy, ...inboxItems];
}
const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });

const ghHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json",
});

type RemovalReq = { id: string; at?: string; status?: string; [k: string]: unknown };

export async function GET() {
  const { GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  const branch = process.env.SUBMIT_BRANCH || "main";
  if (!GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) return json({ code: "not_configured" }, 503);
  try {
    return json({ code: "ok", list: await mergedList(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, branch) });
  } catch (e) {
    console.error("dev-removals GET failed:", e);
    return json({ code: "error" }, 500);
  }
}

export async function POST(req: Request) {
  const { DEV_PASSWORD, GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  const branch = process.env.SUBMIT_BRANCH || "main";
  if (!DEV_PASSWORD || !GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) {
    return json({ code: "not_configured" }, 503);
  }

  let password = "", id = "", at = "", status = "";
  try {
    const body = await req.json();
    password = String(body?.password ?? "");
    id = String(body?.id ?? "");
    at = String(body?.at ?? "");
    status = String(body?.status ?? "");
  } catch { /* JSONでなければ無効扱い */ }
  const ip = clientIp(req);
  if (passwordLocked(ip)) return json({ code: "locked" }, 429);
  if (!password || password !== DEV_PASSWORD) {
    await sleep(recordPasswordFail(ip));
    return json({ code: "wrong_password" }, 401);
  }
  recordPasswordSuccess(ip);
  if (!id || !at || (status !== "rejected" && status !== "done")) return json({ code: "invalid" }, 400);

  try {
    const gr = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${REQ_PATH}?ref=${branch}`, { headers: ghHeaders(GITHUB_TOKEN_SUBMIT) });
    if (!gr.ok) throw new Error(`GitHub API ${gr.status}`);
    const gj = await gr.json();
    const sha = gj.sha as string | undefined;
    const text = Buffer.from(String(gj.content ?? ""), "base64").toString("utf-8");
    const parsed: unknown = text.trim() ? JSON.parse(text) : [];
    const list: RemovalReq[] = Array.isArray(parsed) ? (parsed as RemovalReq[]) : [];

    const target = list.find((r) => r.id === id && r.at === at);
    if (!target) {
      // 本体ファイルに無い=受信箱の依頼。その状態は本体の状態ファイルに記録して閉じる
      const inbox = inboxRepoOf(GITHUB_REPO);
      const names = (await inboxListDir(GITHUB_TOKEN_SUBMIT, inbox, "r")).slice(0, 200);
      let file: string | undefined;
      for (const n of names) {
        const r = await inboxReadJson<RemovalReq>(GITHUB_TOKEN_SUBMIT, inbox, `r/${n}`);
        if (r && r.id === id && r.at === at) { file = n; break; }
      }
      if (!file) return json({ code: "not_found" }, 404);
      const { state, sha: stateSha } = await readState(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, branch);
      state[`${id}|${at}`] = { status, file };
      const sput = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${STATE_PATH}`, {
        method: "PUT",
        headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
        body: JSON.stringify({
          message: `dev: removal request ${status}: ${id} (inbox)`,
          content: Buffer.from(JSON.stringify(state, null, 1), "utf-8").toString("base64"),
          branch,
          ...(stateSha ? { sha: stateSha } : {}),
        }),
      });
      if (!sput.ok) throw new Error(`GitHub API ${sput.status}`);
      return json({ code: "ok" });
    }
    target.status = status;

    const put = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${REQ_PATH}`, {
      method: "PUT",
      headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
      body: JSON.stringify({
        message: `dev: removal request ${status}: ${String(target.name ?? id)}`,
        content: Buffer.from(JSON.stringify(list, null, 1), "utf-8").toString("base64"),
        branch,
        ...(sha ? { sha } : {}),
      }),
    });
    if (!put.ok) throw new Error(`GitHub API ${put.status}`);

    return json({ code: "ok" });
  } catch (e) {
    console.error("dev-removals failed:", e);
    return json({ code: "error" }, 500);
  }
}
