import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { inboxRepoOf, inboxCreateFile, inboxListDir, inboxReadJson, safeName } from "@/lib/inbox";
import { isBotTrap } from "@/lib/guard";
import { loadLatestList } from "@/lib/serverData";

// 掲載の削除依頼を受け付ける。チャンネルが実在し、サイトに掲載されていることを確認してから、
// GitHubリポジトリの scripts/sources/removal-requests.json に「保留中」として追記する。
// 削除そのものは自動では行わない(運営が内容を確認し、/dev の除外指定などで反映する)。
// 必要な環境変数(Vercel): GITHUB_REPO / GITHUB_TOKEN_SUBMIT / YOUTUBE_API_KEY
//   TwitchのURLには TWITCH_CLIENT_ID / TWITCH_CLIENT_SECRET も使う(投稿フォームと同じもの)。
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ID_RE = /^UC[\w-]{22}$/;
const REQUESTS_PATH = "scripts/sources/removal-requests.json";

const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });

function parseInput(raw: string): { id?: string; handle?: string; twitch?: string } | null {
  const s = raw.trim();
  const tw = s.match(/twitch\.tv\/([A-Za-z0-9_]{3,25})/i);
  if (tw) return { twitch: tw[1].toLowerCase() };
  if (ID_RE.test(s)) return { id: s };
  const idInUrl = s.match(/channel\/(UC[\w-]{22})/);
  if (idInUrl) return { id: idInUrl[1] };
  const handle = s.match(/@([\w.-]+)/);
  if (handle) return { handle: `@${handle[1]}` };
  return null;
}

const ghHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json",
});

type RemovalRequest = { id: string; status?: string; [k: string]: unknown };

async function readRequests(repo: string, token: string, branch: string): Promise<{ list: RemovalRequest[]; sha: string | undefined }> {
  const r = await fetch(`https://api.github.com/repos/${repo}/contents/${REQUESTS_PATH}?ref=${branch}`, { headers: ghHeaders(token) });
  if (r.status === 404) return { list: [], sha: undefined };
  if (!r.ok) throw new Error(`GitHub API ${r.status}`);
  const j = await r.json();
  const text = Buffer.from(String(j.content ?? ""), "base64").toString("utf-8");
  const parsed: unknown = text.trim() ? JSON.parse(text) : [];
  return { list: Array.isArray(parsed) ? (parsed as RemovalRequest[]) : [], sha: j.sha as string | undefined };
}

async function listedName(id: string): Promise<string | null> {
  const list = await loadLatestList();
  return list.find((v) => v.id === id)?.name ?? null;
}

export async function POST(req: Request) {
  const { GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  const branch = process.env.SUBMIT_BRANCH || "main";
  if (!GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) return json({ code: "not_configured" }, 503);

  let url = "", reason = "", contact = "";
  try {
    const b = await req.json();
    if (isBotTrap(b ?? {})) return json({ code: "ok" }); // 自動送信は受け付けた顔で捨てる
    url = String(b?.url ?? "");
    reason = String(b?.reason ?? "").slice(0, 1000);
    contact = String(b?.contact ?? "").slice(0, 200);
  } catch { /* JSONでなければ無効扱い */ }
  if (!reason.trim()) return json({ code: "need_reason" }, 400);
  const q = parseInput(url);
  if (!q) return json({ code: "invalid" }, 400);

  try {
    // チャンネルIDの確定(YouTubeはハンドルから引く。Twitchは tw:<login>)
    let id: string | null = null;
    if (q.twitch) {
      id = `tw:${q.twitch}`;
    } else if (q.id) {
      id = q.id;
    } else if (q.handle) {
      const key = process.env.YOUTUBE_API_KEY;
      if (!key) return json({ code: "not_configured" }, 503);
      const params = new URLSearchParams({ part: "snippet", key, forHandle: q.handle });
      const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?${params}`);
      if (!r.ok) throw new Error(`YouTube API ${r.status}`);
      const j = await r.json();
      id = j.items?.[0]?.id ?? null;
      if (!id) return json({ code: "invalid" }, 400);
    }
    if (!id) return json({ code: "invalid" }, 400);

    // サイトに掲載されている人だけを受ける
    const name = await listedName(id);
    if (!name) return json({ code: "not_found" }, 404);

    const { list, sha } = await readRequests(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, branch);
    if (list.some((v) => v.id === id && v.status === "pending")) return json({ code: "already_requested", name });

    const entry = {
      id,
      name,
      url: url.slice(0, 500),
      reason: reason.trim(),
      contact: contact.trim() || undefined,
      at: new Date().toISOString(),
      status: "pending",
    };

    // 置き場は受信箱の r/(本体にコミットを作らないため)。同じ人への保留中の依頼が受信箱にあれば重複扱い。
    // /dev で閉じられた分は本体の removal-state.json に記録されるので、そちらも見て状態を確定する。
    const inbox = inboxRepoOf(GITHUB_REPO);
    const state = await inboxReadJson<Record<string, { status?: string }>>(GITHUB_TOKEN_SUBMIT, GITHUB_REPO, "scripts/sources/removal-state.json") ?? {};
    const prefix = `${safeName(id)}-`;
    const names = (await inboxListDir(GITHUB_TOKEN_SUBMIT, inbox, "r")).filter((n) => n.startsWith(prefix));
    for (const n of names) {
      const r = await inboxReadJson<RemovalRequest>(GITHUB_TOKEN_SUBMIT, inbox, `r/${n}`);
      if (!r || r.id !== id) continue;
      const st = state[`${r.id}|${r.at}`]?.status ?? r.status;
      if (st === "pending") return json({ code: "already_requested", name });
    }
    const inc = await inboxCreateFile(GITHUB_TOKEN_SUBMIT, inbox, `r/${prefix}${Date.now()}.json`, entry, `removal request: ${name}`);
    if (inc === "created" || inc === "exists") return json({ code: "ok", name });

    // 受信箱が使えない時だけ、従来どおり本体ファイルへ
    list.push(entry);
    const put = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${REQUESTS_PATH}`, {
      method: "PUT",
      headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
      body: JSON.stringify({
        message: `removal request: ${name}`,
        content: Buffer.from(JSON.stringify(list, null, 1), "utf-8").toString("base64"),
        branch,
        ...(sha ? { sha } : {}),
      }),
    });
    if (!put.ok) throw new Error(`GitHub API ${put.status}`);

    return json({ code: "ok", name });
  } catch (e) {
    console.error("remove failed:", e);
    return json({ code: "error" }, 500);
  }
}
