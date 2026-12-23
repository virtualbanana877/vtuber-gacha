// YouTube Data API v3 で、日本の個人勢を中心にVtuberチャンネルの候補を探して scripts/sources/discovered.json に溜める (Node 18+)
//   $env:YOUTUBE_API_KEY="キー"; node scripts/discover-youtube.mjs [--searches=95] [--budget=9000] [--queries=6] [--pages=4] [--crawl]
//   --no-search  検索をせず、チャンネル名と国の取得だけ行う
//   --crawl  既知のVtuberの「おすすめチャンネル」と公開の登録チャンネルをたどって、新しい候補を集める(検索の枠は使わない)
//   --slice=quarter  チャンネル開設時期(3か月ごと)で区切って検索。取れる数が増える(--slice=month でさらに細かく)
// 実行するたびに、検索語を日替わりでずらして新しい候補を追加します(1日1回程度が目安)。
// 終わったら `npm run data` を実行すると、vtubers.json にマージされます。
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";

const KEY = process.env.YOUTUBE_API_KEY;
if (!KEY) throw new Error("YOUTUBE_API_KEY を環境変数に設定してください");
const arg = (n, d) => { const m = process.argv.find((a) => a.startsWith(`--${n}=`)); return m ? Number(m.split("=")[1]) : d; };
const SEARCH_MAX = arg("searches", 95); // search.list は1日100回までの別枠。余裕を残す
const UNITS_MAX = arg("budget", 9000); // それ以外(channels, playlistItems)は1日10,000ユニットまで
const SLICE = (process.argv.find((a) => a.startsWith("--slice=")) ?? "").split("=")[1]; // quarter | month: チャンネル開設時期で区切って検索し、取れる数を増やす
const PAGES = arg("pages", SLICE ? 1 : 4);
const NQ = arg("queries", SLICE ? 2 : 6);
const CRAWL = process.argv.includes("--crawl");
const NOSEARCH = process.argv.includes("--no-search"); // 検索をせず、チャンネル名・国の取得だけ行う(数百ユニットで済む)
const SEEDS = arg("seeds", 3000); // 1回にたどるチャンネル数(1チャンネル2ユニット+登録チャンネルのページ数)
const CRAWL_UNITS = arg("crawl-units", 5000); // たどるのに使うユニットの上限
const LAST_UPLOAD_UNITS = arg("last-upload-units", 2000); // 発見経路外の人の最終投稿日取得に使う、太平洋時間の1日あたりの上限(言語確認と同じ規模)
const CACHE = new URL("./sources/discovered.json", import.meta.url);
const KNOWN = new URL("../public/data/vtubers.json", import.meta.url);
const DAY = 86400000;

const QUERIES = ["個人勢Vtuber", "新人Vtuber", "Vtuber 初配信", "バーチャルYouTuber 個人勢", "Vtuber 歌ってみた", "Vtuber ゲーム実況", "Vtuber 雑談配信", "Vtuber 自己紹介",
  "Vtuber ASMR", "Vtuber 歌枠", "Vtuber ホラーゲーム", "Vtuber マイクラ", "Vtuber APEX", "Vtuber 雀魂", "Vtuber 料理", "Vtuber 朗読", "Vtuber お絵描き", "Vtuber 解説",
  "Vtuber ボイスドラマ", "男性Vtuber", "Vtuber 準備中", "Vtuber 3D", "動物 Vtuber", "魔王 Vtuber", "天使 Vtuber", "猫 Vtuber", "狐 Vtuber", "犬 Vtuber", "龍 Vtuber", "ロボット Vtuber",
  "ご当地Vtuber", "大学生 Vtuber", "社会人 Vtuber", "声優志望 Vtuber", "VSinger", "Vシンガー", "Vストリーマー", "Vtuber 作曲", "Vtuber 英語", "Vtuber 韓国", "Vtuber RPG", "Vtuber レトロゲーム",
  // 他言語の「Vtuber」相当の言葉でも検索する(その言語の人を拾うため)
  "虚拟主播", "虚拟UP主", "虛擬主播", "虛擬偶像", "버튜버", "วีทูบเบอร์", "витубер", "Vtuber Indonesia"];
const ORDERS = SLICE ? ["relevance"] : ["relevance", "date", "viewCount"];
function windows(kind) {
  const step = kind === "month" ? 1 : 3, out = [], now = new Date();
  for (let d = new Date(Date.UTC(2017, 9, 1)); d < now; ) {
    const e = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + step, 1));
    out.push({ after: d.toISOString(), before: e.toISOString() });
    d = e;
  }
  return out;
}
const WINDOWS = SLICE ? windows(SLICE) : [null];

// 判定: Vtuberらしい語があり、切り抜き・まとめ等のチャンネルは除く
const IS_V = /v\s?-?tuber|ぶいちゅーばー|ブイチューバー|バーチャル\s?(?:youtuber|ユーチューバー|ライバー|タレント|配信者|アイドル|シンガー)|個人勢|vライバー|v\s?singer|vシンガー|v\s?streamer|vストリーマー|virtual\s?(?:youtuber|streamer|idol)|虚拟主播|虛擬主播|虚拟UP主|虚拟偶像|虛擬偶像|버튜버|วีทูบเบอร์|витубер/i;
const BAD_TITLE = /切り抜き|切抜|clip|highlight|まとめ|反応集|リアクション|reaction|ランキング|ニュース|news|compil|アーカイブ|翻訳|字幕|非公式|ファンch|ファンチャンネル|紹介|解説|情報局/i;
const BRACKET_ONLY = /^\s*[【\[［（(「『].*[】\]］）)」』]\s*$/; // 【事務所名】だけ、のような名前
const BAD_DESC = /切り抜きチャンネル|切り抜き動画を|非公式(?:の)?ファン|ファンチャンネル|まとめチャンネル|反応集|楽曲提供|(?:vtuber|vチューバー|ブイチューバー|バーチャル(?:youtuber|ユーチューバー))ではありません|fan account|fan channel/i; // 否定・fan account系は巻き込み0で効く(2026-12-18) // 楽曲提供: 作曲者が「Vtuber○○へ楽曲提供」と書いていると本人と誤認するため

// クォータは太平洋時間の0時にリセットされる(日本時間の午後4〜5時ごろ)。使用量は discovered.json に記録して、1日の累計で管理する
const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
class Stop extends Error {}
async function api(path, params, soft = false) {
  const isSearch = path === "search";
  if (isSearch ? usage.search >= SEARCH_MAX : usage.units >= UNITS_MAX)
    throw new Stop(`${isSearch ? "検索の回数" : "ユニット"}の今日の予算に達したので、ここまでで保存します`);
  const u = new URL(`https://www.googleapis.com/youtube/v3/${path}`);
  u.search = new URLSearchParams({ ...params, key: KEY });
  const r = await fetch(u);
  if (isSearch) usage.search++; else usage.units++; // 失敗しても最低1は消費されるので数える
  if (!r.ok) {
    const t = await r.text();
    if (r.status === 429 || (r.status === 403 && /quota/i.test(t))) throw new Stop("YouTube APIの1日の上限に達しました(太平洋時間の0時にリセット)。ここまでで保存します");
    if (r.status === 404 || soft) return { items: [] }; // 登録チャンネル非公開(403)などは、空として扱う
    throw new Error(`YouTube API ${r.status}: ${t.slice(0, 200)}`);
  }
  return r.json();
}
async function channels(ids) {
  const map = new Map();
  for (let i = 0; i < ids.length; i += 50) {
    const r = await api("channels", { part: "snippet,statistics", id: ids.slice(i, i + 50).join(","), maxResults: 50 });
    for (const it of r.items ?? []) map.set(it.id, it);
  }
  return map;
}
const lastUpload = async (id) =>
  (await api("playlistItems", { part: "contentDetails", playlistId: "UU" + id.slice(2), maxResults: 1 })).items?.[0]?.contentDetails?.videoPublishedAt ?? null;
const latestVideoId = async (id) =>
  (await api("playlistItems", { part: "contentDetails", playlistId: "UU" + id.slice(2), maxResults: 1 })).items?.[0]?.contentDetails?.videoId ?? null;

const judgeBase = (it) => {
  const s = it.snippet ?? {};
  const title = s.title ?? "", desc = s.description ?? "";
  return !BRACKET_ONLY.test(title) && !BAD_TITLE.test(title) && !BAD_DESC.test(desc) && Number(it.statistics?.videoCount ?? 0) >= 1;
};
const judge = (it) => {
  const s = it.snippet ?? {};
  return IS_V.test(`${s.title ?? ""}\n${s.description ?? ""}`) && judgeBase(it);
};
// 名前や説明にVtuberの語が無くても、「バーチャル」か単独の「V」が入っていて、
// 登録済みのVの登録チャンネル等からこの人数以上に辿れたら採用する。対象は日本語の人だけ
// (海外では単独の「V」がVでない人にも多く入り、誤採用が増えたため)
// (相互のV同士は登録し合っていることが多いため)
const LINK_MIN = 2;
// 辿り採用の弱い語: 概要や名前に本人が名乗る語があること。単独の「V」は緩すぎるため外した(2026-12-16)
const BAD_LINK = /公式|official|切り抜き|切抜|clip/i; // 辿り採用専用の除外: 公式チャンネルと切り抜き系は辿りでは拾わない(2026-12-17)
const IS_V_WEAK = /バーチャル|virtual|v[\s\-_]?tuber|ブイチューバー|v[\s\-_]?singer|Vシンガー|ブイシンガー|v[\s\-_]?streamer|Vストリーマー|ブイストリーマー|Vのすがた|Vの姿/i;
// 辿り採用の入口になった語を記録用に取り出す(後から「なぜ入ったか」を追えるように。2026-12-18)
const WEAK_WORDS = ["バーチャル", "virtual", "Vtuber", "ブイチューバー", "VSinger", "Vシンガー", "ブイシンガー", "Vストリーマー", "ブイストリーマー", "Vのすがた", "Vの姿"];
const weakWordOf = (text) => {
  const m = text.match(IS_V_WEAK);
  if (!m) return undefined;
  const hit = m[0].toLowerCase();
  return WEAK_WORDS.find((w) => hit.includes(w.toLowerCase().replace(/[\s\-_]/g, "")) || w.toLowerCase().includes(hit)) ?? m[0];
};
const langOf = (it) => {
  const s = it.snippet ?? {}, t = `${s.title ?? ""}${s.description ?? ""}`;
  if (s.country === "JP" || /[\u3040-\u30ff]/.test(t)) return "jp";
  if (/[\uac00-\ud7af]/.test(t)) return "kr";
  if (/[\u4e00-\u9fff]/.test(t)) return "cn";
  return "en";
};
const toRec = (it, old = {}) => {
  const t = it.snippet?.thumbnails;
  return { ...old, id: it.id, name: it.snippet?.title ?? old.name, thumbnail: (t?.high ?? t?.medium ?? t?.default)?.url ?? old.thumbnail ?? "",
    subscriberCount: it.statistics && !it.statistics.hiddenSubscriberCount ? Number(it.statistics.subscriberCount) : undefined,
    videoCount: Number(it.statistics?.videoCount ?? 0), language: old.language ?? [langOf(it)], country: it.snippet?.country ?? old.country };
};

const cache = existsSync(CACHE) ? JSON.parse(readFileSync(CACHE, "utf-8")) : { accepted: {}, rejected: [] };
const usage = cache.usage?.day === today ? cache.usage : { day: today, search: 0, units: 0 };
cache.crawled ??= {}; cache.countries ??= {}; cache.pending ??= []; cache.links ??= {};
cache.videoCounts ??= {}; cache.videoLangs ??= {}; cache.photos ??= {}; cache.subs ??= {}; cache.lastUploads ??= {};
// Twitch/bilibili のみの人(tw:/bili:)は YouTube API では確認できない。既知リスト経由で紛れ込むと
// 「チャンネルが消えた(-1)」扱いになり、統合時に全員消えてしまうため、確認用マップからは外しておく
for (const m of [cache.countries, cache.titles, cache.videoCounts, cache.videoLangs, cache.photos, cache.subs, cache.lastUploads]) {
  if (!m) continue;
  for (const id of Object.keys(m)) if (!id.startsWith("UC")) delete m[id];
}
const rejected = new Set(cache.rejected);
const knownRaw = existsSync(KNOWN) ? JSON.parse(readFileSync(KNOWN, "utf-8")) : [];
const known = new Set(knownRaw.map((v) => v.id));
const knownActive = knownRaw.filter((v) => v.isActive !== false).map((v) => v.id);
let added = 0, rejectedNew = 0, removed = 0;
const found = new Set();
let queue = [], done = 0, queueReady = false; // 判定待ちの候補。止まっても、次回に持ち越す

try {
  // 1) 検索で候補を集める(検索語は日替わりでずらす)
  const start = (Math.floor(Date.now() / DAY) * NQ) % QUERIES.length;
  const picked = Array.from({ length: Math.min(NQ, QUERIES.length) }, (_, i) => QUERIES[(start + i) % QUERIES.length]);
  console.log(`今日の検索語: ${picked.join(" / ")}`);
  const jobs = NOSEARCH ? [] : picked.flatMap((q) => WINDOWS.flatMap((w) => ORDERS.map((order) => ({ q, order, w, token: undefined, done: false }))));
  console.log(`検索 ${jobs.length}本 × 最大${PAGES}ページ(最大${jobs.length * PAGES}回。今日の残り ${SEARCH_MAX - usage.search}回)`);
  try {
  for (let p = 0; p < PAGES; p++) {
    for (const j of jobs) {
      if (j.done) continue;
      const r = await api("search", { part: "snippet", type: "channel", q: j.q, order: j.order, regionCode: "JP", relevanceLanguage: "ja", maxResults: 50, ...(j.w ? { publishedAfter: j.w.after, publishedBefore: j.w.before } : {}), ...(j.token ? { pageToken: j.token } : {}) });
      for (const it of r.items ?? []) if (it.id?.channelId) found.add(it.id.channelId);
      j.token = r.nextPageToken;
      if (!j.token) j.done = true;
    }
    process.stdout.write(`\r検索 ${p + 1}/${PAGES}ページ目 候補 ${found.size}件`);
  }
  } catch (e) {
    if (!(e instanceof Stop)) throw e;
    console.warn(`\n${e.message}`); // 検索が止まっても、見つけた分の判定は続ける
  }
  console.log();

  // 1b) たどる: 既知のVtuberの「おすすめチャンネル」と公開の登録チャンネルから、新しいチャンネルIDを集める
  if (CRAWL) {
    try {
      const seeds = [...new Set([...knownActive, ...Object.keys(cache.accepted)])];
      const todo = seeds.filter((id) => { const d = cache.crawled[id]; return !d || Date.now() - Date.parse(d) > 60 * DAY; }).slice(0, SEEDS);
      console.log(`たどる: 今回 ${todo.length}件(シード全体 ${seeds.length}件)`);
      const u0 = usage.units;
      let n = 0;
      const noteLink = (seed, c) => {
        found.add(c);
        if (cache.accepted[c] || known.has(c)) return;
        const arr = cache.links[c] ??= [];
        if (arr.length < LINK_MIN && !arr.includes(seed)) arr.push(seed);
      };
      for (const id of todo) {
        if (usage.units - u0 >= CRAWL_UNITS) break;
        const sec = await api("channelSections", { part: "contentDetails", channelId: id }, true);
        for (const x of sec.items ?? []) for (const c of x.contentDetails?.channels ?? []) noteLink(id, c);
        // 登録チャンネルは50件で止めず、ページをたどって全部見る(最大10ページ=500件、1ページ1ユニット)
        let subToken;
        for (let page = 0; page < 10; page++) {
          const sub = await api("subscriptions", { part: "snippet", channelId: id, maxResults: 50, ...(subToken ? { pageToken: subToken } : {}) }, true);
          for (const x of sub.items ?? []) { const c = x.snippet?.resourceId?.channelId; if (c) noteLink(id, c); }
          subToken = sub.nextPageToken;
          if (!subToken) break;
        }
        cache.crawled[id] = new Date().toISOString().slice(0, 10);
        if (++n % 100 === 0) process.stdout.write(`\rたどる ${n}/${todo.length} 候補 ${found.size}件`);
      }
      console.log(`\rたどる ${n}件 完了。候補 ${found.size}件`);
    } catch (e) {
      if (!(e instanceof Stop)) throw e;
      console.warn(`\n${e.message}`);
    }
  }

  // 2) 新しい候補だけを詳しく調べて、Vtuberらしいものを残す(前回の持ち越し分も含む)
  for (const [id, arr] of Object.entries(cache.links)) {
    if (arr.length >= LINK_MIN && rejected.has(id)) { rejected.delete(id); found.add(id); }
  }
  queue = [...new Set([...cache.pending, ...found])].filter((id) => !cache.accepted[id] && !rejected.has(id) && !known.has(id));
  queueReady = true;
  console.log(`判定する候補: ${queue.length}件`);
  const ok = [];
  for (; done < queue.length; done += 50) {
    const chunk = queue.slice(done, done + 50);
    const info = await channels(chunk);
    for (const id of chunk) {
      const it = info.get(id);
      if (it && judge(it)) { cache.accepted[id] = toRec(it); ok.push(id); added++; delete cache.links[id]; }
      else if (it && judgeBase(it) && langOf(it) === "jp" && IS_V_WEAK.test(`${it.snippet?.title ?? ""}\n${it.snippet?.description ?? ""}`) && !BAD_LINK.test(`${it.snippet?.title ?? ""}\n${it.snippet?.description ?? ""}`) && (cache.links[id]?.length ?? 0) >= LINK_MIN) {
        // 採用日時・辿った元の登録V(seed)・入口の語を残す。実写等の誤採用を後から追えるように
        cache.accepted[id] = { ...toRec(it), viaLinks: true, linkInfo: { at: new Date().toISOString(), seeds: [...(cache.links[id] ?? [])], word: weakWordOf(`${it.snippet?.title ?? ""}\n${it.snippet?.description ?? ""}`) } };
        ok.push(id); added++; delete cache.links[id];
        console.log(`弱い語+リンク採用(${LINK_MIN}人以上): ${it.snippet?.title ?? id}`);
      }
      else { rejected.add(id); rejectedNew++; }
    }
  }
  console.log(`判定済み: 採用 ${added} / 除外 ${rejectedNew}`);

  // 3) 既存の採用分の登録者数・サムネを更新(消えたチャンネルは外す)。YouTube APIの情報を古いまま持たないため
  const cur = Object.keys(cache.accepted).filter((id) => !ok.includes(id));
  const latest = await channels(cur);
  for (const id of cur) {
    const it = latest.get(id);
    if (it && (judge(it) || (cache.accepted[id].viaLinks && judgeBase(it)))) cache.accepted[id] = toRec(it, cache.accepted[id]);
    else { delete cache.accepted[id]; removed++; if (it) rejected.add(id); } // 消えた or 今の基準で外れたものを整理
  }

  // 3b) YouTube上の正式なチャンネル名・アイコン画像・登録者数と、チャンネル設定の国を、既知のVtuberにも集める(未確認の分だけ。30日ごとに取り直す)
  cache.titles ??= {};
  if (!cache.titlesAt || Date.now() - Date.parse(cache.titlesAt) > 30 * DAY) { cache.titles = {}; cache.videoCounts = {}; cache.photos = {}; cache.subs = {}; cache.titlesAt = new Date().toISOString(); }
  const needInfo = [...known].filter((id) => id.startsWith("UC") && (cache.countries[id] === undefined || cache.titles[id] === undefined || cache.videoCounts[id] === undefined || cache.photos[id] === undefined || cache.subs[id] === undefined));
  for (let i = 0; i < needInfo.length; i += 50) {
    const chunk = needInfo.slice(i, i + 50);
    const got = await channels(chunk);
    for (const id of chunk) {
      cache.countries[id] = got.get(id)?.snippet?.country ?? "";
      cache.titles[id] = got.get(id)?.snippet?.title ?? "";
      // アイコン画像(無い人の補完と、変わった人の更新に使う)
      const th = got.get(id)?.snippet?.thumbnails;
      cache.photos[id] = th?.medium?.url ?? th?.default?.url ?? "";
      // 登録者数(非公開の人は "")
      const sc = got.get(id)?.statistics?.subscriberCount;
      cache.subs[id] = sc != null ? Number(sc) : "";
      // 動画の本数も記録する(0 = 動画なし、-1 = チャンネル自体が消えている)。build-vtubers.mjs が除外判定に使う
      cache.videoCounts[id] = got.has(id) ? Number(got.get(id).statistics?.videoCount ?? 0) : -1;
    }
  }
  if (needInfo.length) console.log(`チャンネル名・国・動画数・画像・登録者数の確認: ${needInfo.length}件`);

  // 3bb) 発見経路外の人(vdb/Holodex/Taiwan/申請のみ)の最終投稿日を集める(2026-12-23)。
  //      この層は最終投稿日を誰も持たず、8年前の投稿の人も活動中になっていた。
  //      1人1ユニット(playlistItems)。太平洋時間の1日あたり上限を決めて数日かけて集め、
  //      以後は30日ごとに取り直す。休止中の人も対象に含める(投稿を再開したら活動中に戻すため)。
  //      発見経路の採用分は手順4で同じ確認をしているので除く。保管は discovered.json の
  //      lastUploads で、build-vtubers.mjs が活動中判定に使う。サイトの通信は増えない。
  {
    const luUsage = cache.lastUploadUsage?.day === today ? cache.lastUploadUsage : { day: today, units: 0 };
    cache.lastUploadUsage = luUsage;
    const targets = knownRaw
      .filter((v) => v.id.startsWith("UC") && !cache.accepted[v.id])
      .map((v) => ({ v, rec: cache.lastUploads[v.id] }))
      .filter(({ rec }) => (!rec?.checkedAt || Date.now() - Date.parse(rec.checkedAt) > 30 * DAY)
        && !(rec?.errorAt && Date.now() - Date.parse(rec.errorAt) < DAY)) // 取得失敗は翌日まで再試行しない(枠を焼かない)
      .sort((a, b) =>
        (a.v.isActive === false) - (b.v.isActive === false) // 活動中の人を先に(見えている誤りを先に直す)
        || (!a.rec?.checkedAt ? 0 : 1) - (!b.rec?.checkedAt ? 0 : 1) // 未確認を先に
        || (!a.rec?.checkedAt && !b.rec?.checkedAt
          ? (b.v.subscriberCount ?? 0) - (a.v.subscriberCount ?? 0) // 未確認同士は登録者の多い順
          : Date.parse(a.rec?.checkedAt ?? 0) - Date.parse(b.rec?.checkedAt ?? 0))); // 確認済み同士は古い順
    let scanned = 0;
    for (const { v, rec } of targets) {
      if (luUsage.units >= LAST_UPLOAD_UNITS) break;
      try {
        const up = await lastUpload(v.id);
        luUsage.units++; scanned++;
        cache.lastUploads[v.id] = { lastUpload: up, checkedAt: new Date().toISOString() };
      } catch (e) {
        if (e instanceof Stop) break; // 全体の予算切れ。今日はここまで
        luUsage.units++; scanned++;
        // 取得失敗を「投稿なし」と混同しない。前回の確認結果は残し、失敗の印だけ付ける
        cache.lastUploads[v.id] = { lastUpload: rec?.lastUpload ?? null, checkedAt: rec?.checkedAt ?? null, errorAt: new Date().toISOString() };
      }
    }
    if (targets.length) console.log(`最終投稿日の確認(発見経路外): 対象 ${targets.length}件のうち今回 ${scanned}件(今日の累計 ${luUsage.units}/${LAST_UPLOAD_UNITS}ユニット、残りは次回以降)`);
  }

  // 3c) 国がまだ分からない既知のVtuberは、最新動画の「音声言語・言語設定」を集める(国の推定材料。build-vtubers.mjs が使う)
  //     1人あたり playlistItems 1ユニット + videos は50件まとめで1ユニット。1日の上限を分けて、数日かけて集める
  {
    const LANG_UNITS = arg("lang-units", 2000);
    const targets = knownRaw.filter((v) => v.id.startsWith("UC") && !v.country && !cache.countries[v.id] && cache.videoLangs[v.id] === undefined).map((v) => v.id);
    const u1 = usage.units;
    const vids = [];
    let scanned = 0;
    for (const id of targets) {
      if (usage.units - u1 >= LANG_UNITS) break;
      try { const vid = await latestVideoId(id); if (vid) vids.push([id, vid]); scanned++; }
      catch (e) { if (e instanceof Stop) break; cache.videoLangs[id] = ""; scanned++; }
    }
    for (let i = 0; i < vids.length; i += 50) {
      const chunk = vids.slice(i, i + 50);
      try {
        const r = await api("videos", { part: "snippet", id: chunk.map(([, vid]) => vid).join(","), maxResults: 50 });
        const byVideo = new Map((r.items ?? []).map((it) => [it.id, it.snippet ?? {}]));
        for (const [cid, vid] of chunk) {
          const s = byVideo.get(vid) ?? {};
          cache.videoLangs[cid] = s.defaultAudioLanguage || s.defaultLanguage || "";
        }
      } catch (e) { if (e instanceof Stop) break; throw e; }
    }
    if (targets.length) console.log(`動画の言語の確認: 対象 ${targets.length}件のうち今回 ${scanned}件(残りは次回以降)`);
  }

  // 4) 最新の投稿日(活動中かどうかの目安)。新規と、30日以上確認していない分
  const need = Object.values(cache.accepted).filter((r) => !r.checkedAt || Date.now() - Date.parse(r.checkedAt) > 30 * DAY);
  for (const r of need) { r.lastUpload = await lastUpload(r.id); r.checkedAt = new Date().toISOString(); }
} catch (e) {
  if (!(e instanceof Stop)) throw e;
  console.warn(`\n${e.message}`);
} finally {
  mkdirSync(new URL("./sources/", import.meta.url), { recursive: true });
  writeFileSync(CACHE, JSON.stringify({ updatedAt: new Date().toISOString(), accepted: cache.accepted, rejected: [...rejected], usage, crawled: cache.crawled, links: cache.links, countries: cache.countries, titles: cache.titles, titlesAt: cache.titlesAt, videoCounts: cache.videoCounts, videoLangs: cache.videoLangs, photos: cache.photos, subs: cache.subs, lastUploads: cache.lastUploads, lastUploadUsage: cache.lastUploadUsage,
    pending: (queueReady ? queue.slice(done) : [...new Set([...cache.pending, ...found])]).slice(0, 300000) }));
  console.log(`今日の累計: 検索 ${usage.search}回・その他 ${usage.units}ユニット / 今回の追加 ${added}件 / 削除 ${removed}件 / 採用済み合計 ${Object.keys(cache.accepted).length}件`);
}
