import { NextResponse } from "next/server";

// /dev 画面から、削除依頼(scripts/sources/removal-requests.json)の状態を変える。
// status: "rejected"=却下(保留の取り消し) / "done"=対応済みとして閉じる。
// パスワード確認は /api/dev-overrides と同じ DEV_PASSWORD を使う。
// 必要な環境変数(Vercel): DEV_PASSWORD / GITHUB_REPO / GITHUB_TOKEN_SUBMIT
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const REQ_PATH = "scripts/sources/removal-requests.json";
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
    const gr = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${REQ_PATH}?ref=${branch}`, { headers: ghHeaders(GITHUB_TOKEN_SUBMIT), cache: "no-store" });
    if (gr.status === 404) return json({ code: "ok", list: [] });
    if (!gr.ok) throw new Error(`GitHub API ${gr.status}`);
    const gj = await gr.json();
    const text = Buffer.from(String(gj.content ?? ""), "base64").toString("utf-8");
    const parsed: unknown = text.trim() ? JSON.parse(text) : [];
    return json({ code: "ok", list: Array.isArray(parsed) ? parsed : [] });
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
  if (!password || password !== DEV_PASSWORD) return json({ code: "wrong_password" }, 401);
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
    if (!target) return json({ code: "not_found" }, 404);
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
