// 受信箱リポジトリ(vtuber-gacha-inbox)の申請を、本体側へまとめて取り込む。
// 受信箱はVercelと無関係なので、申請が来ても本体にコミットはできない。
// ここで初めて本体の submissions.json に反映され、定期実行のコミット(1回分)に収まる。
//   s/<id>.json : 確認済みの申請(そのまま submissions.json へ)
//   q/<key>.json: 未確認の予約(YouTube APIで確認できた人だけ submissions.json へ)
// 処理済みの印は scripts/sources/inbox-sync-state.json に残す(受信箱側のファイルは消さない)。
import { readFileSync, writeFileSync, existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const INBOX_DIR = process.env.INBOX_DIR || "inbox-data";
const KEY = process.env.YOUTUBE_API_KEY;
const SUBS = new URL("./sources/submissions.json", import.meta.url);
const STATE = new URL("./sources/inbox-sync-state.json", import.meta.url);
const DATA = new URL("../public/data/vtubers.json", import.meta.url);
const MAX_QUEUE_PER_RUN = 50;

if (!existsSync(INBOX_DIR)) { console.log("受信箱が無いため、取り込みをスキップします"); process.exit(0); }

const subs = existsSync(SUBS) ? JSON.parse(readFileSync(SUBS, "utf-8")) : [];
const subIds = new Set(subs.map((s) => s.id));
let dataIds = new Set();
try { dataIds = new Set(JSON.parse(readFileSync(DATA, "utf-8")).map((v) => v.id)); } catch { /* 前回データが無ければ申請分だけで判定 */ }
const state = existsSync(STATE) ? JSON.parse(readFileSync(STATE, "utf-8")) : { done: {} };
state.done = state.done ?? {};

const listDir = (d) => {
  const dir = join(INBOX_DIR, d);
  return existsSync(dir) ? readdirSync(dir).filter((n) => n.endsWith(".json")).sort() : [];
};
const readItem = (d, name) => {
  try { return JSON.parse(readFileSync(join(INBOX_DIR, d, name), "utf-8")); } catch { return null; }
};

let added = 0, dup = 0, rejected = 0, changed = false;

// --- 確認済み(s/) ---
for (const name of listDir("s")) {
  const key = `s/${name}`;
  if (state.done[key]) continue;
  const item = readItem("s", name);
  if (!item || !item.id) { state.done[key] = "rejected"; rejected++; changed = true; continue; }
  if (subIds.has(item.id) || dataIds.has(item.id)) { state.done[key] = "duplicate"; dup++; changed = true; continue; }
  subs.push(item);
  subIds.add(item.id);
  state.done[key] = "added";
  added++; changed = true;
}

// --- 予約(q/): YouTube APIで確認。枠切れに当たったら残りは次回へ ---
const qNames = listDir("q").filter((n) => !state.done[`q/${n}`]);
if (qNames.length && !KEY) {
  console.log("YOUTUBE_API_KEY が無いため、予約の確認はスキップします");
}
let processed = 0, stopped = false;
const qItems = qNames
  .map((name) => ({ name, item: readItem("q", name) }))
  .sort((a, b) => String(a.item?.at ?? "").localeCompare(String(b.item?.at ?? "")));
for (const { name, item } of qItems) {
  if (!KEY || stopped || processed >= MAX_QUEUE_PER_RUN) break;
  const key = `q/${name}`;
  if (!item || (!item.id && !item.handle)) { state.done[key] = "rejected"; rejected++; changed = true; continue; }
  processed++;
  const params = new URLSearchParams({ part: "snippet,statistics", key: KEY });
  if (item.id) params.set("id", item.id); else params.set("forHandle", item.handle);
  const r = await fetch(`https://www.googleapis.com/youtube/v3/channels?${params}`);
  if (!r.ok) { stopped = true; console.log(`YouTube API ${r.status}: 残りの予約は次回に回します`); break; }
  const j = await r.json();
  const ch = j.items?.[0];
  if (!ch) { state.done[key] = "rejected"; rejected++; changed = true; continue; }
  if (Number(ch.statistics?.videoCount ?? 0) < 1) { state.done[key] = "rejected"; rejected++; changed = true; continue; }
  if (subIds.has(ch.id) || dataIds.has(ch.id)) { state.done[key] = "duplicate"; dup++; changed = true; continue; }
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
  state.done[key] = "added";
  added++; changed = true;
}

if (changed) {
  writeFileSync(SUBS, JSON.stringify(subs, null, 1));
  writeFileSync(STATE, JSON.stringify(state, null, 1));
}
console.log(`受信箱の取り込み: 追加 ${added}件 / 重複 ${dup}件 / 破棄 ${rejected}件`);
