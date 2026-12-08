// 予約中の登録申請(submission-queue.json)を、YouTube APIの枠がある時に確認して submissions.json へ移す。
// 申請フォームは、APIの枠切れなどでその場で確認できないとき、URLだけを予約として貯める。
// ここで実在確認(動画1本以上)を通った人だけが本申請になる。枠切れに当たったら残りは次回に回す。
import { readFileSync, writeFileSync, existsSync } from "node:fs";

const KEY = process.env.YOUTUBE_API_KEY;
const QUEUE = new URL("./sources/submission-queue.json", import.meta.url);
const SUBS = new URL("./sources/submissions.json", import.meta.url);
const DATA = new URL("../public/data/vtubers.json", import.meta.url);
const MAX_PER_RUN = 50;

if (!KEY) { console.log("YOUTUBE_API_KEY が無いため、予約処理をスキップします"); process.exit(0); }
if (!existsSync(QUEUE)) process.exit(0);
const queue = JSON.parse(readFileSync(QUEUE, "utf-8"));
if (!Array.isArray(queue) || queue.length === 0) process.exit(0);

const subs = existsSync(SUBS) ? JSON.parse(readFileSync(SUBS, "utf-8")) : [];
const subIds = new Set(subs.map((s) => s.id));
let dataIds = new Set();
try { dataIds = new Set(JSON.parse(readFileSync(DATA, "utf-8")).map((v) => v.id)); } catch { /* 前回データが無ければ重複チェックは申請分だけ */ }

const keep = [];
let added = 0, dropped = 0, processed = 0, stopped = false;
for (const item of queue) {
  if (stopped || processed >= MAX_PER_RUN) { keep.push(item); continue; }
  if (!item.id && !item.handle) { dropped++; continue; }
  processed++;
  const params = new URLSearchParams({ part: "snippet,statistics", key: KEY });
  if (item.id) params.set("id", item.id); else params.set("forHandle", item.handle);
  const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?${params}`);
  if (!r.ok) { stopped = true; keep.push(item); console.log(`YouTube API ${r.status}: 残りの予約は次回に回します`); continue; }
  const j = await r.json();
  const ch = j.items?.[0];
  if (!ch) { dropped++; continue; } // 実在しないチャンネルは破棄
  if (Number(ch.statistics?.videoCount ?? 0) < 1) { dropped++; continue; } // 動画が無い人は破棄
  if (subIds.has(ch.id) || dataIds.has(ch.id)) { dropped++; continue; } // 登録済み・申請済みは破棄
  const title = ch.snippet?.title ?? "";
  const desc = ch.snippet?.description ?? "";
  const t = `${title}${desc}`;
  const lang = ch.snippet?.country === "JP" || /[\u3040-\u30ff]/.test(t) ? "jp"
    : /[\uac00-\ud7af]/.test(t) ? "kr"
    : /[\u4e00-\u9fff]/.test(t) ? "cn" : "en";
  const thumbs = ch.snippet?.thumbnails;
  subs.push({
    id: ch.id,
    name: title,
    thumbnail: (thumbs?.high ?? thumbs?.medium ?? thumbs?.default)?.url,
    subscriberCount: ch.statistics && !ch.statistics.hiddenSubscriberCount ? Number(ch.statistics.subscriberCount) : undefined,
    language: [lang],
    country: ch.snippet?.country || undefined,
    isActive: true,
    submittedAt: item.at ?? new Date().toISOString(),
  });
  subIds.add(ch.id);
  added++;
}

writeFileSync(SUBS, JSON.stringify(subs, null, 1));
writeFileSync(QUEUE, JSON.stringify(keep, null, 1));
console.log(`予約処理: 追加 ${added}件 / 破棄 ${dropped}件 / 残り ${keep.length}件`);
