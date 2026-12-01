import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

// 投稿されたYouTubeチャンネルを検証して、GitHubリポジトリの scripts/sources/submissions.json に追加する。
// 追加された分は、次回のデータ統合(GitHub Actions の update-data、または手元の npm run data)で vtubers.json に入り、サイトに反映される。
// 必要な環境変数(Vercel): YOUTUBE_API_KEY / GITHUB_REPO(=owner/repo) / GITHUB_TOKEN_SUBMIT
//   GITHUB_TOKEN_SUBMIT は、このリポジトリだけに使える fine-grained PAT で、Contents: Read and write と Actions: Read and write を許可する。
// 任意: SUBMIT_BRANCH(既定 main)
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ID_RE = /^UC[\w-]{22}$/;
const IS_V = /v\s?-?tuber|ぶいちゅーばー|ブイチューバー|バーチャル\s?(?:youtuber|ユーチューバー|ライバー|タレント|配信者|アイドル|シンガー)|個人勢|vライバー|v\s?singer|virtual\s?(?:youtuber|streamer|idol)/i;
const BAD_TITLE = /切り抜き|切抜|clip|highlight|まとめ|反応集|リアクション|reaction|ランキング|ニュース|news|compil|アーカイブ|翻訳|字幕|非公式|ファンch|ファンチャンネル|紹介|解説|情報局/i;
const SUBMISSIONS_PATH = "scripts/sources/submissions.json";

const json = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status });

// URL / ハンドル / チャンネルID から、YouTube APIで引くためのパラメータを取り出す
function parseInput(raw: string): { id?: string; handle?: string } | null {
  const s = raw.trim();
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
  const { YOUTUBE_API_KEY, GITHUB_REPO, GITHUB_TOKEN_SUBMIT } = process.env;
  const branch = process.env.SUBMIT_BRANCH || "main";
  if (!YOUTUBE_API_KEY || !GITHUB_REPO || !GITHUB_TOKEN_SUBMIT) {
    return json({ code: "not_configured" }, 503);
  }

  let url = "";
  try { url = String((await req.json())?.url ?? ""); } catch { /* JSONでなければ無効扱い */ }
  const q = parseInput(url);
  if (!q) return json({ code: "invalid" }, 400);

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
