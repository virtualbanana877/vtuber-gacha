import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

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

  try {
    const ch = await fetchChannel(q, YOUTUBE_API_KEY);
    if (!ch) return json({ code: "invalid" }, 400);
    const title: string = ch.snippet?.title ?? "";
    const desc: string = ch.snippet?.description ?? "";
    // 切り抜き等の除外と、Vtuberらしいかの確認(discover-youtube.mjs と同じ基準)
    if (BAD_TITLE.test(title) || !IS_V.test(`${title}\n${desc}`) || Number(ch.statistics?.videoCount ?? 0) < 1) {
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
    list.push({
      id,
      name: title,
      thumbnail: (thumbs?.high ?? thumbs?.medium ?? thumbs?.default)?.url,
      subscriberCount: ch.statistics && !ch.statistics.hiddenSubscriberCount ? Number(ch.statistics.subscriberCount) : undefined,
      language: [langOf()],
      country: ch.snippet?.country || undefined,
      isActive: true,
      submittedAt: new Date().toISOString(),
    });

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

    // データ統合ワークフローをすぐ起動する(失敗しても、毎日の定期実行で取り込まれる)
    let triggered = false;
    try {
      const d = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/actions/workflows/update-data.yml/dispatches`, {
        method: "POST",
        headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
        body: JSON.stringify({ ref: branch }),
      });
      triggered = d.ok;
    } catch { /* 任意なので無視 */ }

    return json({ code: "ok", name: title, triggered });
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
    const hay = `${user.display_name}\n${user.description ?? ""}\n${info?.title ?? ""}\n${(info?.tags ?? []).join(" ")}`;
    if (BAD_TITLE.test(user.display_name) || !IS_V.test(hay)) {
      return json({ code: "not_vtuber" }, 422);
    }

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
    list.push({
      id,
      platform: "twitch",
      name,
      thumbnail: user.profile_image_url || undefined,
      subscriberCount: followers,
      language: bl ? [LANGMAP[bl] ?? bl] : undefined,
      isActive: true,
      submittedAt: new Date().toISOString(),
    });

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

    let triggered = false;
    try {
      const d = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/actions/workflows/update-data.yml/dispatches`, {
        method: "POST",
        headers: ghHeaders(GITHUB_TOKEN_SUBMIT),
        body: JSON.stringify({ ref: branch }),
      });
      triggered = d.ok;
    } catch { /* 任意なので無視 */ }

    return json({ code: "ok", name, triggered });
  } catch (e) {
    console.error("submit(twitch) failed:", e);
    return json({ code: "error" }, 500);
  }
}
