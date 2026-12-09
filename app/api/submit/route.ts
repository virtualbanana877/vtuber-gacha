import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { inboxRepoOf, inboxCreateFile, inboxFileExists, safeName } from "@/lib/inbox";

// 投稿されたYouTubeチャンネルを検証して、GitHubリポジトリの scripts/sources/submissions.json に追加する。
// 追加された分は、次回のデータ統合(GitHub Actions の update-data、または手元の npm run data)で vtubers.json に入り、サイトに反映される。
// 必要な環境変数(Vercel): YOUTUBE_API_KEY / GITHUB_REPO(=owner/repo) / GITHUB_TOKEN_SUBMIT
//   TwitchのURLの投稿には、追加で TWITCH_CLIENT_ID / TWITCH_CLIENT_SECRET も Vercel に入れる。
//   GITHUB_TOKEN_SUBMIT は、このリポジトリだけに使える fine-grained PAT で、Contents: Read and write と Actions: Read and write を許可する。
// 任意: SUBMIT_BRANCH(既定 main)
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ID_RE = /^UC[\w-]{22}$/;
const IS_V = /v\s?-?tuber|ぶいちゅーばー|ブイチューバー|バーチャル\s?(?:youtuber|ユーチューバー|ライバー|タレント|配信者|アイドル|シンガー)|個人勢|vライバー|v\s?singer|virtual\s?(?:youtuber|streamer|idol)/i;
const BAD_TITLE = /切り抜き|切抜|clip|highlight|まとめ|反応集|リアクション|reaction|ランキング|ニュース|news|compil|アーカイブ|翻訳|字幕|非公式|ファンch|ファンチャンネル|紹介|解説|情報局/i;
const SUBMISSIONS_PATH = "scripts/sources/submissions.json";

const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });

// URL / ハンドル / チャンネルID から、APIで引くためのパラメータを取り出す。TwitchのURLなら twitch にログイン名が入る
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

async function fetchChannel(q: { id?: string; handle?: string }, key: string) {
  const params = new URLSearchParams({ part: "snippet,statistics", key });
  if (q.id) params.set("id", q.id); else params.set("forHandle", q.handle!);
  const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?${params}`);
  if (!r.ok) throw new Error(`YouTube API ${r.status}`);
  const j = await r.json();
  return j.items?.[0] ?? null;
}

const ghHeaders = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "Content-Type": "application/json",
});

type Submission = { id: string; [k: string]: unknown };

const QUEUE_PATH = "scripts/sources/submission-queue.json";
type Queued = { url: string; id?: string; handle?: string; at: string };

// YouTube APIが枠切れなどで使えないときの受け皿。URLだけ予約として貯めておき、
// 定期実行の中の process-queue.mjs が枠のある時に確認して submissions.json へ移す。
async function queueSubmission(repo: string, token: string, branch: string, url: string, q: { id?: string; handle?: string }): Promise<boolean> {
  try {
    const r = await fetch(`https://api.github.com/repos/${repo}/contents/${QUEUE_PATH}?ref=${branch}`, { headers: ghHeaders(token) });
    let list: Queued[] = [];
    let sha: string | undefined;
    if (r.ok) {
      const j = await r.json();
      sha = j.sha as string | undefined;
      const text = Buffer.from(String(j.content ?? ""), "base64").toString("utf-8");
      const parsed: unknown = text.trim() ? JSON.parse(text) : [];
      if (Array.isArray(parsed)) list = parsed as Queued[];
    } else if (r.status !== 404) return false;
    const key = (q.id ?? q.handle ?? url).toLowerCase();
    if (list.some((x) => (x.id ?? x.handle ?? x.url).toLowerCase() === key)) return true; // 予約済みなら成功扱い
    list.push({ url, ...(q.id ? { id: q.id } : { handle: q.handle }), at: new Date().toISOString() });
    const put = await fetch(`https://api.github.com/repos/${repo}/contents/${QUEUE_PATH}`, {
      method: "PUT",
      headers: ghHeaders(token),
      body: JSON.stringify({
        message: `queue submission: ${q.id ?? q.handle ?? url}`,
        content: Buffer.from(JSON.stringify(list, null, 1), "utf-8").toString("base64"),
        branch,
        ...(sha ? { sha } : {}),
      }),
    });
    return put.ok;
  } catch {
    return false;
  }
}

async function readSubmissions(repo: string, token: string, branch: string): Promise<{ list: Submission[]; sha: string | undefined }> {
  const r = await fetch(`https://api.github.com/repos/${repo}/contents/${SUBMISSIONS_PATH}?ref=${branch}`, { headers: ghHeaders(token) });
  if (r.status === 404) return { list: [], sha: undefined };
  if (!r.ok) throw new Error(`GitHub API ${r.status}`);
  const j = await r.json();
  const text = Buffer.from(String(j.content ?? ""), "base64").toString("utf-8");
  const parsed: unknown = text.trim() ? JSON.parse(text) : [];
  return { list: Array.isArray(parsed) ? (parsed as Submission[]) : [], sha: j.sha as string | undefined };
}

export async function POST(req: Request) {
  const { GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  const branch = process.env.SUBMIT_BRANCH || "main";
  if (!GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) {
    return json({ code: "not_configured" }, 503);
  }

  let url = "";
  try { url = String((await req.json())?.url ?? ""); } catch { /* JSONでなければ無効扱い */ }
  const q = parseInput(url);
  if (!q) return json({ code: "invalid" }, 400);
  if (q.twitch) return handleTwitch(q.twitch, branch);

  const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
  if (!YOUTUBE_API_KEY) return json({ code: "not_configured" }, 503);

  let ch: Awaited<ReturnType<typeof fetchChannel>>;
  try {
    ch = await fetchChannel(q, YOUTUBE_API_KEY);
  } catch {
    // YouTube APIが使えない(枠切れなど)ときは、エラーにせず予約として受け付ける。
    // 置き場は受信箱の q/。使えない時だけ従来の本体ファイルへ。
    const inbox = inboxRepoOf(GITHUB_REPO);
    const key = safeName(q.id ?? q.handle ?? url);
    const inc = await inboxCreateFile(GITHUB_TOKEN_SUBMIT, inbox, `q/${key}.json`,
      { url, ...(q.id ? { id: q.id } : { handle: q.handle }), at: new Date().toISOString() },
      `queue submission: ${q.id ?? q.handle ?? url}`);
    if (inc === "created" || inc === "exists") return json({ code: "queued" });
    const queued = await queueSubmission(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, branch, url, q);
    return queued ? json({ code: "queued" }) : json({ code: "error" }, 500);
  }
  try {
    if (!ch) return json({ code: "invalid" }, 400);
    const title: string = ch.snippet?.title ?? "";
    const desc: string = ch.snippet?.description ?? "";
    // 投稿フォームからは原則通す(「Vtuber」と書いていないだけの人もいるため、文言での判定はしない)。
    // 最低限、動画が1本以上ある実在チャンネルだけを受ける。自動発見(discover)側の基準は従来どおり。
    if (Number(ch.statistics?.videoCount ?? 0) < 1) {
      return json({ code: "not_vtuber" }, 422);
    }
    const id: string = ch.id;

    // すでに本データにいるか(同梱の vtubers.json で確認)
    try {
      const file = path.join(process.cwd(), "public/data/vtubers.json");
      const list: { id: string }[] = JSON.parse(fs.readFileSync(file, "utf-8"));
      if (list.some((v) => v.id === id)) return json({ code: "already", name: title });
    } catch { /* 読めなければ重複チェックなしで続行 */ }

    const { list, sha } = await readSubmissions(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, branch);
    if (list.some((v) => v.id === id)) return json({ code: "already", name: title });

    const thumbs = ch.snippet?.thumbnails;
    const langOf = () => {
      const t = `${title}${desc}`;
      if (ch.snippet?.country === "JP" || /[\u3040-\u30ff]/.test(t)) return "jp";
      if (/[\uac00-\ud7af]/.test(t)) return "kr";
      if (/[\u4e00-\u9fff]/.test(t)) return "cn";
      return "en";
    };
    const entry = {
      id,
      name: title,
      thumbnail: (thumbs?.high ?? thumbs?.medium ?? thumbs?.default)?.url,
      subscriberCount: ch.statistics && !ch.statistics.hiddenSubscriberCount ? Number(ch.statistics.subscriberCount) : undefined,
      language: [langOf()],
      country: ch.snippet?.country || undefined,
      isActive: true,
      submittedAt: new Date().toISOString(),
    };

    // 置き場は受信箱リポジトリ(本体にコミットを作らないため)。受信箱が使えない時だけ従来どおり本体へ書く
    const inbox = inboxRepoOf(GITHUB_REPO);
    if (await inboxFileExists(GITHUB_TOKEN_SUBMIT, inbox, `s/${safeName(id)}.json`)) {
      return json({ code: "already", name: title });
    }
    const inc = await inboxCreateFile(GITHUB_TOKEN_SUBMIT, inbox, `s/${safeName(id)}.json`, entry, `add submission: ${title}`);
    if (inc === "created") return json({ code: "ok", name: title, triggered: false });
    if (inc === "exists") return json({ code: "already", name: title });

    list.push(entry);
    const put = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${SUBMISSIONS_PATH}`, {
      method: "PUT",
      headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
      body: JSON.stringify({
        message: `add submission: ${title}`,
        content: Buffer.from(JSON.stringify(list, null, 1), "utf-8").toString("base64"),
        branch,
        ...(sha ? { sha } : {}),
      }),
    });
    if (!put.ok) throw new Error(`GitHub API ${put.status}`);

    // 申請のたびにデータ更新は起動しない(2026-12-08のデプロイ上限事故の対策)。
    // 申請は submissions.json に積むだけにして、定期実行(6時/14時/21時)でまとめて取り込む。
    return json({ code: "ok", name: title, triggered: false });
  } catch (e) {
    console.error("submit failed:", e);
    return json({ code: "error" }, 500);
  }
}

// TwitchのURLが投稿されたときの処理。Twitch APIで実在とVtuberらしさを確認して、同じ submissions.json に tw:<login> で追加する
async function handleTwitch(login: string, branch: string) {
  const CID = process.env.TWITCH_CLIENT_ID;
  const SECRET = process.env["TWITCH_CLIENT_" + "SECRET"];
  const { GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  if (!CID || !SECRET || !GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) {
    return json({ code: "not_configured" }, 503);
  }
  try {
    const tr = await fetch("https://id.twitch.tv/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: CID, client_secret: SECRET, grant_type: "client_credentials" }),
    });
    if (!tr.ok) throw new Error(`Twitch token ${tr.status}`);
    const token = (await tr.json()).access_token as string;
    const headers = { "Client-Id": CID, Authorization: `Bearer ${token}` };

    const ur = await fetch(`https://api.twitch.tv/helix/users?login=${encodeURIComponent(login)}`, { headers });
    if (!ur.ok) throw new Error(`Twitch users ${ur.status}`);
    const user = (await ur.json()).data?.[0];
    if (!user) return json({ code: "invalid" }, 400);

    const cr = await fetch(`https://api.twitch.tv/helix/channels?broadcaster_id=${user.id}`, { headers });
    const info = cr.ok ? (await cr.json()).data?.[0] : undefined;
    // Twitch側も文言での判定はしない(実在すれば通す)

    let followers: number | undefined;
    try {
      const fr = await fetch(`https://api.twitch.tv/helix/channels/followers?broadcaster_id=${user.id}&first=1`, { headers });
      if (fr.ok) { const fj = await fr.json(); if (typeof fj.total === "number") followers = fj.total; }
    } catch { /* 取れなければ無しで続行 */ }

    const id = `tw:${login}`;
    const name: string = user.display_name;

    try {
      const file = path.join(process.cwd(), "public/data/vtubers.json");
      const list2: { id: string }[] = JSON.parse(fs.readFileSync(file, "utf-8"));
      if (list2.some((v) => v.id === id)) return json({ code: "already", name });
    } catch { /* 読めなければ重複チェックなしで続行 */ }

    const { list, sha } = await readSubmissions(GITHUB_REPO, GITHUB_TOKEN_SUBMIT, branch);
    if (list.some((v) => v.id === id)) return json({ code: "already", name });

    const LANGMAP: Record<string, string> = { ja: "jp", ko: "kr", zh: "cn" };
    const bl = info?.broadcaster_language as string | undefined;
    const entry = {
      id,
      platform: "twitch",
      name,
      thumbnail: user.profile_image_url || undefined,
      subscriberCount: followers,
      language: bl ? [LANGMAP[bl] ?? bl] : undefined,
      isActive: true,
      submittedAt: new Date().toISOString(),
    };

    // YouTube側と同じく、置き場は受信箱。使えない時だけ従来どおり本体へ
    const inbox = inboxRepoOf(GITHUB_REPO);
    if (await inboxFileExists(GITHUB_TOKEN_SUBMIT, inbox, `s/${safeName(id)}.json`)) {
      return json({ code: "already", name });
    }
    const inc = await inboxCreateFile(GITHUB_TOKEN_SUBMIT, inbox, `s/${safeName(id)}.json`, entry, `add submission: ${name} (Twitch)`);
    if (inc === "created") return json({ code: "ok", name, triggered: false });
    if (inc === "exists") return json({ code: "already", name });

    list.push(entry);
    const put = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/contents/${SUBMISSIONS_PATH}`, {
      method: "PUT",
      headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
      body: JSON.stringify({
        message: `add submission: ${name} (Twitch)`,
        content: Buffer.from(JSON.stringify(list, null, 1), "utf-8").toString("base64"),
        branch,
        ...(sha ? { sha } : {}),
      }),
    });
    if (!put.ok) throw new Error(`GitHub API ${put.status}`);

    // YouTube側と同じく、申請ではデータ更新を起動しない(定期実行でまとめて取り込む)
    return json({ code: "ok", name, triggered: false });
  } catch (e) {
    console.error("submit(twitch) failed:", e);
    return json({ code: "error" }, 500);
  }
}
