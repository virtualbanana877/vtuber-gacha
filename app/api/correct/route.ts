import { NextResponse } from "next/server";
import { inboxRepoOf, inboxCreateFile, inboxListDir, inboxReadJson, safeName } from "@/lib/inbox";
import { isBotTrap } from "@/lib/guard";
import { loadLatestList } from "@/lib/serverData";

// 掲載内容の修正依頼(事務所名 / 名前の表記)を受け付ける。
// サイトに掲載されている人だけを受け、受信箱リポジトリの c/ に「保留中」として置く。
// 反映は自動では行わない(運営が /dev で内容を確認し、ボタン一押しで overrides に入れる)。
// 必要な環境変数(Vercel): GITHUB_REPO / GITHUB_TOKEN_SUBMIT / YOUTUBE_API_KEY
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ID_RE = /^UC[\w-]{22}$/;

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

type CorrectionRequest = { id: string; field?: string; at?: string; status?: string; [k: string]: unknown };

export async function POST(req: Request) {
  const { GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  if (!GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) return json({ code: "not_configured" }, 503);

  let url = "", field = "", value = "", contact = "";
  try {
    const b = await req.json();
    if (isBotTrap(b ?? {})) return json({ code: "ok" }); // 自動送信は受け付けた顔で捨てる
    url = String(b?.url ?? "");
    field = String(b?.field ?? "");
    value = String(b?.value ?? "").slice(0, 200);
    contact = String(b?.contact ?? "").slice(0, 200);
  } catch { /* JSONでなければ無効扱い */ }
  if (field !== "group" && field !== "name") return json({ code: "invalid" }, 400);
  if (!value.trim()) return json({ code: "need_value" }, 400);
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

    // サイトに掲載されている人だけを受ける(最新データで確認する)
    const listed = (await loadLatestList()).find((v) => v.id === id);
    if (!listed) return json({ code: "not_found" }, 404);

    const entry = {
      id,
      name: listed.name,
      group: listed.group ?? "Independent",
      url: url.slice(0, 500),
      field,
      value: value.trim(),
      contact: contact.trim() || undefined,
      at: new Date().toISOString(),
      status: "pending",
    };

    // 置き場は受信箱の c/(本体にコミットを作らないため)。
    // 同じ人の同じ項目への保留中の依頼があれば重複扱い。
    // /dev で処理された分は本体の correction-state.json に記録されるので、そちらも見て状態を確定する。
    const inbox = inboxRepoOf(GITHUB_REPO);
    const state = await inboxReadJson<Record<string, { status?: string }>>(GITHUB_TOKEN_SUBMIT, GITHUB_REPO, "scripts/sources/correction-state.json") ?? {};
    const prefix = `${safeName(id)}-`;
    const names = (await inboxListDir(GITHUB_TOKEN_SUBMIT, inbox, "c")).filter((n) => n.startsWith(prefix));
    for (const n of names) {
      const r = await inboxReadJson<CorrectionRequest>(GITHUB_TOKEN_SUBMIT, inbox, `c/${n}`);
      if (!r || r.id !== id || r.field !== field) continue;
      const st = state[`${r.id}|${r.at}`]?.status ?? r.status;
      if (st === "pending") return json({ code: "already_requested", name: listed.name });
    }
    const inc = await inboxCreateFile(GITHUB_TOKEN_SUBMIT, inbox, `c/${prefix}${Date.now()}.json`, entry, `correction request: ${listed.name}`);
    if (inc === "created" || inc === "exists") return json({ code: "ok", name: listed.name });
    throw new Error("inbox write failed");
  } catch (e) {
    console.error("correct failed:", e);
    return json({ code: "error" }, 500);
  }
}
