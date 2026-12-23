// 複数ソースをYouTubeチャンネルIDでマージして public/data/vtubers.json を生成する (Node 18+)
//   HOLODEX_API_KEY=xxxx npm run data
// ソース: vdb.vtbs.moe / Holodex API / VTuber 1B (channels.csv) / Taiwan VTuber Tracking Data
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { resolveIsActive } from "./is-active.mjs";

const OUT = new URL("../public/data/vtubers.json", import.meta.url);
const OVR = new URL("./overrides.json", import.meta.url); // 任意: { "<channelId>": { "group": "...", "isActive": false, "exclude": true } }
// VTuber 1B の channels.csv は Kaggle(VTuber 1B Elements)から手動でダウンロードして置く
const CSV_PATH = process.env.VTUBER_1B_CSV ?? fileURLToPath(new URL("./sources/channels.csv", import.meta.url));
const HOLODEX_KEY = process.env.HOLODEX_API_KEY;
const TAIWAN_URL = "https://raw.githubusercontent.com/TaiwanVtuberData/TaiwanVTuberTrackingDataJson/master/api/v2/all/vtubers/all.json";
const ID_RE = /^UC[\w-]{22}$/;
const PLAT_RE = /^(tw|bili):[\w.-]+$/; // Twitch / bilibili のみの人のID(tw:<login> / bili:<mid>)
const LANG = { ja: "jp", zh: "cn", ko: "kr" }; // アプリ内の言語コードに揃える
const LANG_COUNTRY = { jp: "JP", id: "ID", kr: "KR", ko: "KR", th: "TH", vi: "VN" }; // 国が分からないときの、言語からの推定
const COUNTRY_LANG = { JP: "jp", TW: "cn", HK: "cn", MO: "cn", CN: "cn", KR: "kr", ID: "id", MY: "id", TH: "th", VN: "vi", US: "en", CA: "en", AU: "en", NZ: "en", GB: "en", UK: "en", PH: "en", SG: "en", IN: "en", FR: "fr", DE: "de", ES: "es", MX: "es", AR: "es", BR: "pt", PT: "pt", IT: "it", RU: "ru", TR: "tr", PL: "pl", NL: "nl", SE: "sv" }; // 言語が無いときの、国(公用語)からの補完。アプリは国ではなく言語で扱う
// 動画の音声言語・言語設定(YouTube APIのコード)から国への対応。地域コード付きのものと、言語だけで国がほぼ決まるものだけを使う(en は国が決まらないので入れない)
const VIDEO_LANG_COUNTRY = { ja: "JP", ko: "KR", id: "ID", th: "TH", vi: "VN", "zh-TW": "TW", "zh-HK": "HK", "zh-MO": "MO", "zh-CN": "CN", "zh-SG": "SG", "zh-Hans": "CN", "zh-Hant": "TW" };
const videoLangCountry = (code) => code ? VIDEO_LANG_COUNTRY[code] ?? VIDEO_LANG_COUNTRY[code.split("-")[0]] : undefined;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const str = (s) => (typeof s === "string" && s.trim() ? s.trim() : undefined);
const num = (n) => (n != null && n !== "" && Number.isFinite(Number(n)) ? Number(n) : undefined);

// vdb の name は jp/en/cn/CN… とキーの大文字小文字が混在。表示名は jp > en > default
function pickName(n = {}) {
  const m = {};
  for (const [k, v] of Object.entries(n)) if (k !== "extra" && k !== "default" && typeof v === "string") m[k.toLowerCase()] = v;
  const def = typeof n.default === "string" ? n.default.toLowerCase() : Object.keys(m)[0];
  return { name: m.jp || m.en || m[def] || Object.values(m)[0], nameJp: m.jp, nameEn: m.en, lang: def };
}
// 名前全体が括弧で囲まれている(「【ななしいんく】」のように、事務所名などのタグだけ)
const BRACKETED = /^\s*[【\[［（(「『].*[】\]］）)」』]\s*$/;
const CJK = /[\u3040-\u30ff\u4e00-\u9fff]/;
const KANA = /[\u3040-\u30ff]/; // 名前にカナがあれば日本語圏と推定する用
const HANGUL = /[\uac00-\ud7af]/; // 名前にハングルがあれば韓国語圏と推定する用
// 繁体字だけに現れる字 / 簡体字だけに現れる字(中国語名の国推定に使う)
const TRAD_ONLY = new Set("們這裡麼為國學愛東車馬龍門鳥魚鳳雲風電話語書畫樂點錢銀鐵開關聲體還進遠運動場");
const SIMP_ONLY = new Set("们这里么为国学爱东车马龙门鸟鱼凤云风电话语书画乐点钱银铁开关声体还进远运动场");
// 名前の漢字が繁体字寄りならTW、簡体字寄りならCN。判定材料がなければ undefined(不明のまま)
const scriptCountry = (name = "") => {
  let t = 0, s = 0;
  for (const ch of name) { if (TRAD_ONLY.has(ch)) t++; else if (SIMP_ONLY.has(ch)) s++; }
  return t > s ? "TW" : s > t ? "CN" : undefined;
};
// Holodex の name は "Pekora Ch. 兎田ぺこら" や "ひなた Ch. 【ななしいんく】" のような形。名前らしい側を選ぶ
function cleanHolodexName(s) {
  const m = s.match(/^(.*?)\s+(?:Ch\.|Channel)\s*(.*)$/i);
  if (!m) return s;
  const [, a, b] = m;
  if (!b || BRACKETED.test(b)) return a || s; // 後ろが【事務所】だけなら、前の名前を採用
  if (CJK.test(b) && !CJK.test(a)) return b; // 前が英語名で、後ろが日本語名なら、後ろを採用
  return a || s;
}

async function loadVdb() {
  const r = await fetch("https://vdb.vtbs.moe/json/list.json");
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const { vtbs } = await r.json();
  const groups = new Map(vtbs.filter((v) => v.type === "group").map((g) => [g.uuid, pickName(g.name).name]));
  const out = [];
  let handleOnly = 0;
  for (const v of vtbs) {
    if (v.type !== "vtuber" || v.bot) continue; // 個人のVtuberのみ
    const yt = v.accounts?.find((a) => a.platform === "youtube" && a.type === "official"); // 中継(relay)は除外
    const tw = v.accounts?.find((a) => a.platform === "twitch" && a.type === "official");
    const n = pickName(v.name);
    const grp = v.group_name || groups.get(v.group);
    // Twitchは、YouTubeと両方ある人も「Twitchの人」として別に1件入れる(両方許容)
    if (tw) out.push({ id: `tw:${tw.id}`, platform: "twitch", name: n.name, nameJp: n.nameJp, nameEn: n.nameEn, group: grp, language: n.lang ? [n.lang] : undefined });
    if (!yt) {
      // bilibiliのみの人は INCLUDE_BILIBILI=1 のときだけ(数が多く、アプリの性格が変わるため)
      const bi = v.accounts?.find((a) => a.platform === "bilibili" && a.type === "official");
      if (bi && process.env.INCLUDE_BILIBILI === "1") out.push({ id: `bili:${bi.id}`, platform: "bilibili", name: n.name, nameJp: n.nameJp, nameEn: n.nameEn, group: grp, language: n.lang ? [n.lang] : undefined });
      else if (!tw && v.accounts?.some((a) => a.platform === "youtubeAt")) handleOnly++;
      continue;
    }
    out.push({ id: yt.id, name: n.name, nameJp: n.nameJp, nameEn: n.nameEn, group: grp, language: n.lang ? [n.lang] : undefined });
  }
  if (handleOnly) console.log(`  vdb: ハンドルのみでチャンネルIDが無い ${handleOnly}件は対象外`);
  return out;
}

async function loadHolodex() {
  if (!HOLODEX_KEY) throw new Error("HOLODEX_API_KEY が未設定");
  const PAGE = 50, all = [];
  for (let offset = 0; ; offset += PAGE) {
    const r = await fetch(`https://holodex.net/api/v2/channels?type=vtuber&limit=${PAGE}&offset=${offset}`, { headers: { "X-APIKEY": HOLODEX_KEY } });
    if (!r.ok) throw new Error(`HTTP ${r.status} ${(await r.text()).slice(0, 120)}`);
    const rows = await r.json();
    all.push(...rows);
    process.stdout.write(`\r  Holodex: 取得中 ${all.length}件`);
    if (rows.length < PAGE) break;
    await sleep(300); // レート制限への配慮
  }
  console.log();
  return all.map((c) => ({
    id: c.id, name: str(c.name) && cleanHolodexName(c.name), nameEn: str(c.english_name), group: str(c.org), thumbnail: str(c.photo),
    subscriberCount: num(c.subscriber_count), language: c.lang ? [LANG[c.lang] ?? c.lang] : undefined,
    isActive: typeof c.inactive === "boolean" ? !c.inactive : undefined,
  }));
}

function parseCsv(text) {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); f = ""; if (row.length > 1 || row[0] !== "") rows.push(row); row = []; }
    else f += c;
  }
  if (f !== "" || row.length) { row.push(f); rows.push(row); }
  return rows;
}
async function load1b() {
  if (!existsSync(CSV_PATH)) throw new Error(`channels.csv が見つかりません (${CSV_PATH})。Kaggle の VTuber 1B Elements からダウンロードして置いてください`);
  const [head, ...rows] = parseCsv(readFileSync(CSV_PATH, "utf-8"));
  const ix = Object.fromEntries(head.map((h, i) => [h.trim(), i]));
  return rows.map((r) => ({
    id: r[ix.channelId], name: str(r[ix.name]), nameEn: str(r[ix.englishName]), group: str(r[ix.affiliation]), thumbnail: str(r[ix.photo]),
    subscriberCount: num(r[ix.subscriptionCount]), isActive: r[ix.group] === "INACTIVE" ? false : undefined, // 古い可能性があるので、活動中とは断定しない
  }));
}

async function loadTaiwan() {
  const r = await fetch(TAIWAN_URL);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const j = await r.json();
  const list = Array.isArray(j) ? j : j.VTubers ?? j.vtubers ?? [];
  const nat = { TW: "cn", HK: "cn", JP: "jp" }; // 国籍からの推定
  const out = list.filter((v) => v?.YouTube?.id).map((v) => ({
    id: v.YouTube.id, name: str(v.name), thumbnail: str(v.imgUrl), group: str(v.group),
    subscriberCount: v.YouTube.subscriber?.tag === "has" ? num(v.YouTube.subscriber.count) : undefined,
    language: nat[v.nationality] ? [nat[v.nationality]] : undefined,
    country: /^[A-Z]{2}$/.test(v.nationality ?? "") ? v.nationality : undefined,
    isActive: v.activity === "graduate" ? false : v.activity === "active" ? true : undefined,
  }));
  if (!out.length) throw new Error("想定したJSON構造ではありませんでした(0件)");
  return out;
}

// discover-youtube.mjs が溜めた候補。最終投稿日と確認日時をそのまま渡し、活動中かどうかは resolveIsActive が決める
async function loadYoutube() {
  const f = new URL("./sources/discovered.json", import.meta.url);
  if (!existsSync(f)) throw new Error("未実行です(node scripts/discover-youtube.mjs で作成できます)");
  const { accepted = {} } = JSON.parse(readFileSync(f, "utf-8"));
  return Object.values(accepted).map((r) => ({
    id: r.id, name: r.name, thumbnail: r.thumbnail, subscriberCount: r.subscriberCount, language: r.language, country: r.country,
    lastUpload: r.lastUpload ?? null, checkedAt: r.checkedAt ?? null,
  }));
}

// サイトの /submit から投稿された分。検証済みのチャンネル情報がそのまま入っている
async function loadSubmissions() {
  const f = new URL("./sources/submissions.json", import.meta.url);
  if (!existsSync(f)) throw new Error("submissions.json がありません");
  const rows = JSON.parse(readFileSync(f, "utf-8"));
  if (!Array.isArray(rows)) throw new Error("submissions.json の形式が違います(配列ではありません)");
  return rows.map((r) => ({
    id: r.id, name: r.name, thumbnail: r.thumbnail, subscriberCount: r.subscriberCount,
    language: r.language, country: r.country, isActive: r.isActive ?? true,
    ...(r.platform ? { platform: r.platform } : {}), // Twitch投稿用
  }));
}

// Twitch探索(discover-twitch.mjs)が採用した、Twitchのみの人
function loadTwitch() {
  const p = new URL("./sources/discovered-twitch.json", import.meta.url);
  if (!existsSync(p)) return [];
  const { accepted = {} } = JSON.parse(readFileSync(p, "utf-8"));
  return Object.values(accepted).map((r) => ({
    id: `tw:${r.login}`, platform: "twitch", name: str(r.name), thumbnail: str(r.thumbnail),
    subscriberCount: num(r.followers), language: r.lang ? [LANG[r.lang] ?? r.lang] : undefined,
  }));
}

const SOURCES = [["vdb", loadVdb], ["holodex", loadHolodex], ["1b", load1b], ["taiwan", loadTaiwan], ["youtube", loadYoutube], ["submission", loadSubmissions], ["twitch", loadTwitch]];
const PRI = { // 項目ごとの優先順位
  name: ["youtube", "ytt", "submission", "twitch", "holodex", "vdb", "1b", "taiwan", "holodexfb"], nameJp: ["vdb", "holodex", "1b", "taiwan", "holodexfb"], nameEn: ["holodex", "vdb", "1b", "taiwan", "holodexfb"],
  group: ["holodex", "vdb", "1b", "taiwan", "holodexfb"], country: ["taiwan", "ytc", "ytv", "submission", "youtube", "holodexfb"], thumbnail: ["ytt", "twitch", "holodex", "1b", "taiwan", "submission", "youtube", "vdb", "holodexfb"],
  subscriberCount: ["holodex", "ytt", "twitch", "taiwan", "1b", "youtube", "submission", "holodexfb"], language: ["holodex", "vdb", "taiwan", "1b", "youtube", "twitch", "submission", "holodexfb"],
};

const merged = new Map(); // channelId -> { source: partial }
const stat = {}, failed = [];
let raw = 0;
for (const [src, fn] of SOURCES) {
  try {
    console.log(`[${src}] 取得中...`);
    const rows = (await fn()).filter((x) => ID_RE.test(x.id ?? "") || PLAT_RE.test(x.id ?? "")); // IDが無い・不正なものは除外
    stat[src] = rows.length; raw += rows.length;
    for (const x of rows) { if (!merged.has(x.id)) merged.set(x.id, {}); merged.get(x.id)[src] = x; }
    console.log(`[${src}] ${rows.length}件`);
  } catch (e) {
    failed.push(src);
    console.error(`[${src}] 失敗: ${e.message}`); // 失敗しても他のソースで続行
  }
}
if (!merged.size) throw new Error("どのソースからも取得できませんでした。既存の vtubers.json は変更していません");
// 主要ソース(vdb / Holodex)が落ちたまま公開すると、そのソースだけが供給元の人が丸ごと消える
// (2026-12-18 Holodex障害で1,758人が消失)。失敗したら書き出さず、既存データを残す。
// Taiwan / 1B / submission / twitch は補助・ローカルファイルのため必須にしない(止まりすぎる)。
// Holodex障害時の補助ソース(2026-12-18、最新化は2026-12-19)。
// Holodexだけが供給元の人を scripts/sources/holodex-fallback.json に保管し、
// Holodex取得成功時に保管を最新化する。取り込みは最低優先度で常時重ねる:
// 取得成功扱いでも返却に一部の人が含まれないことがあるため(2026-12-19朝に41人欠けた)。
// 歯止め: 各保管レコードに lastSeen(Holodexで最後に確認できた日時)を持ち、
// 30日以上Holodexで確認できない人は保管から落とす(卒業・削除で意図的に消えた人を残し続けない)。
// 旧形式(配列のみ、lastSeenなし)は初回だけ猶予として現在時刻扱いにする。
// マージはチャンネルID単位で、overrides exclude は従来通り効く。
const FALLBACK_PATH = new URL("./sources/holodex-fallback.json", import.meta.url);
const FALLBACK_TTL = 30 * 86400000; // Holodexで確認できないまま保管を残す上限
let fallbackPrev = null; // { savedAt, entries: Map<id, record> }
try {
  const j = JSON.parse(readFileSync(FALLBACK_PATH, "utf-8"));
  const rows = (Array.isArray(j) ? j : j.entries ?? []).filter((x) => ID_RE.test(x.id ?? ""));
  fallbackPrev = { savedAt: Array.isArray(j) ? null : j.savedAt ?? null, entries: new Map(rows.map((x) => [x.id, x])) };
} catch { /* 読めなければ下で判断する */ }
const holodexOk = !failed.includes("holodex") && !!stat.holodex;
if (!holodexOk && !process.env.FORCE && !fallbackPrev?.entries.size) {
  throw new Error("Holodexの取得に失敗し、補助ソース(scripts/sources/holodex-fallback.json)も読めなかったため、書き出しを中止しました。既存の vtubers.json は変更していません(FORCE=1 で強制できます)");
}
if (fallbackPrev?.entries.size) {
  const now = Date.now();
  const rows = [...fallbackPrev.entries.values()].filter((x) => !x.lastSeen || now - Date.parse(x.lastSeen) <= FALLBACK_TTL);
  stat.holodexfb = rows.length; raw += rows.length;
  for (const x of rows) { if (!merged.has(x.id)) merged.set(x.id, {}); merged.get(x.id).holodexfb = x; }
  console.log(`[holodexfb] 補助ソース ${rows.length}件を最低優先度で取り込みました${holodexOk ? "" : "(Holodex障害中)"}`);
}
const reqFailed = ["vdb"].filter((src) => failed.includes(src) || !stat[src]);
if (reqFailed.length && !process.env.FORCE) {
  throw new Error(`主要ソース(${reqFailed.join(", ")})の取得に失敗したため、書き出しを中止しました。既存の vtubers.json は変更していません(FORCE=1 で強制できます)`);
}

// YouTubeのチャンネル設定にある「国」と、動画の言語、動画の本数(discover-youtube.mjs が既知のVtuberにも集めたもの)
let videoCounts = {};
try {
  const d = JSON.parse(readFileSync(new URL("./sources/discovered.json", import.meta.url), "utf-8"));
  const { countries = {}, titles = {}, videoLangs = {}, photos = {}, subs = {}, lastUploads = {} } = d;
  videoCounts = d.videoCounts ?? {};
  for (const [id, c] of Object.entries(countries)) if (c && merged.has(id)) merged.get(id).ytc = { id, country: c };
  // YouTube上の現在の情報(正式なチャンネル名・アイコン画像・登録者数)を "ytt" として使う。名前と画像は鮮度優先
  const ytt = new Map();
  for (const [id, t] of Object.entries(titles)) if (t && merged.has(id)) ytt.set(id, { id, name: t });
  for (const [id, p] of Object.entries(photos)) if (p && merged.has(id)) { const o = ytt.get(id) ?? { id }; o.thumbnail = p; ytt.set(id, o); }
  for (const [id, s] of Object.entries(subs)) if (s !== "" && s != null && merged.has(id)) { const o = ytt.get(id) ?? { id }; o.subscriberCount = Number(s); ytt.set(id, o); }
  for (const [id, o] of ytt) merged.get(id).ytt = o;
  // 発見経路外の人の最終投稿日(discover-youtube.mjs が1日2,000ユニット上限で集めた保管)。
  // 活動中判定に使う。確認日時が無い記録(取得失敗の印だけ)は判定に使わない。
  for (const [id, r] of Object.entries(lastUploads)) if (r?.checkedAt && merged.has(id)) merged.get(id).ytlu = { id, lastUpload: r.lastUpload ?? null, checkedAt: r.checkedAt };
  // 動画の音声言語に地域が含まれていれば、それを国の推定に使う(zh-TW→TW など)
  for (const [id, l] of Object.entries(videoLangs)) { const cc = videoLangCountry(l); if (cc && merged.has(id)) merged.get(id).ytv = { id, country: cc }; }
} catch { /* 未実行なら、国は他のソースと言語からの推定のみ */ }

const pick = (parts, field) => {
  for (const s of PRI[field]) { const v = parts[s]?.[field]; if (v != null && v !== "" && !(Array.isArray(v) && !v.length)) return v; }
};
const ovr = existsSync(OVR) ? JSON.parse(readFileSync(OVR, "utf-8")) : {};
let multi = 0, nameless = 0, noVideo = 0;
const list = [];
for (const [id, parts] of merged) {
  // 上書きリストで exclude 指定された人は、どのソースに入っていても出さない(Vtuberではない人など)
  if (ovr[id]?.exclude) continue;
  const sources = Object.keys(parts);
  if (sources.length > 1) multi++;
  // 名前の候補を優先順に並べ、括弧だけのもの(事務所名などのタグ)は避ける
  const cands = [...PRI.name.map((s) => parts[s]?.name), ...PRI.nameEn.map((s) => parts[s]?.nameEn), ...PRI.nameJp.map((s) => parts[s]?.nameJp)].filter(Boolean);
  const name = cands.find((x) => !BRACKETED.test(x));
  if (!name) { nameless++; continue; }
  // YouTube側で確認できて「動画が1本もない(0)」または「チャンネルが消えている(-1)」人は除外する。未確認の人は残す
  if (!PLAT_RE.test(id) && (videoCounts[id] === 0 || videoCounts[id] === -1)) { noVideo++; continue; } // 動画数の確認はYouTubeの人だけ(Twitch/bilibiliのみの人は対象外)
  const g = pick(parts, "group");
  // 国の決め方(優先順位):
  //   1. 確定情報: Taiwanデータの国籍 > YouTubeのチャンネル設定の国(ytc) > 投稿・発見時に取得したチャンネル設定の国
  //   1b. 最新動画の音声言語に地域が入っている場合(ytv: zh-TW→TW、ja→JP など。en は国が決まらないので使わない)
  //   2. 言語からの推定(jp→JP など。cn と en は国が1つに決まらないので、ここでは決めない)
  //   3. 名前の文字からの推定: カナ→JP / ハングル→KR
  //   4. Taiwanソースに入っている人は TW と推定(一番弱い推定。日本のVtuberも多数収録されているため)
  //   5. 名前の漢字の寄りからの推定: 繁体字寄り→TW / 簡体字寄り→CN
  //   それでも決まらなければ不明のままにする(適当に埋めない)
  const lang0 = (pick(parts, "language") ?? [])[0];
  let country = pick(parts, "country");
  country ??= LANG_COUNTRY[lang0];
  if (!country && KANA.test(name)) country = "JP";
  if (!country && HANGUL.test(name)) country = "KR";
  // Taiwanソースに入っているだけの人は一番弱い推定にする(日本のVtuberも多数収録されているため、国籍などの確証が無い人をTWと決めつけると言語まで中国語に寄ってしまう)
  if (!country && sources.includes("taiwan")) country = "TW";
  if (!country) country = scriptCountry(name);
  const ov = { ...(ovr[id] ?? {}) };
  // 登録者数とアイコン画像は、上書きを「データが無い人の穴埋め」としてだけ効かせる。
  // 自動取得で値が取れている人はそちらを優先し、手で入れた値で固定化しない。
  if (pick(parts, "subscriberCount") != null) delete ov.subscriberCount;
  if (pick(parts, "thumbnail")) delete ov.thumbnail;
  // 言語の確定: ソースの言語 > 国からの変換 > 名前の文字からの推定(カナ→jp / ハングル→kr / 漢字→cn / それ以外→en。国はここでは決めない)
  let language = pick(parts, "language");
  if (!language?.length && country && COUNTRY_LANG[country]) language = [COUNTRY_LANG[country]];
  if (!language?.length) {
    if (KANA.test(name)) language = ["jp"];
    else if (HANGUL.test(name)) language = ["kr"];
    else if (/[\u4e00-\u9fff]/.test(name)) language = ["cn"];
    else language = ["en"];
  }
  // 名前にカナがあるのに言語が中国語だけの人は、誤判定がほとんど(漢字名の日本人など)。日本語に寄せる
  if (language?.length === 1 && language[0] === "cn" && KANA.test(name)) language = ["jp"];
  const platform = parts.vdb?.platform ?? parts.twitch?.platform ?? parts.submission?.platform; // Twitch / bilibili のみの人だけ付く
  if (platform === "bilibili") country = "CN"; // bilibiliは中国本土のプラットフォームなので、国はCNで確定させる
  list.push({
    id, name, nameJp: pick(parts, "nameJp"), nameEn: pick(parts, "nameEn"),
    channelUrl: platform === "twitch" ? `https://www.twitch.tv/${id.slice(3)}` : platform === "bilibili" ? `https://space.bilibili.com/${id.slice(5)}` : `https://www.youtube.com/channel/${id}`,
    ...(platform ? { platform } : {}),
    thumbnail: pick(parts, "thumbnail"), subscriberCount: pick(parts, "subscriberCount"),
    group: !g || /independent/i.test(g) ? "Independent" : g, // "Twitch Independents" のような表記も個人勢に統一する
    language, sources, isActive: resolveIsActive(parts), // 申告trueは最終投稿日を上書きしない(is-active.mjs)
    country,
    ...ov,
  });
}
list.sort((a, b) => (a.id < b.id ? -1 : 1));
// 一部のソースが落ちて、データが急に減ったまま公開されるのを防ぐ(意図的に減らすときは FORCE=1)
// 全体で1割以上の減少、または YouTube / Twitch のどちらかが半分以下になったら中止する。
// (Twitch 全滅は全体の約1割強の減少になるため、全体の判定だけではすり抜けることがある)
if (existsSync(OUT) && !process.env.FORCE) {
  let prev = 0;
  try { prev = JSON.parse(readFileSync(OUT, "utf-8")).length; } catch { /* 読めなければ比較しない */ }
  if (list.length < prev * 0.9) throw new Error(`件数が前回(${prev})より1割以上減ったため、書き出しを中止しました(FORCE=1 で強制できます)`);
  try {
    const prevMeta = JSON.parse(readFileSync(new URL("../public/data/meta.json", import.meta.url), "utf-8"));
    const yt = list.filter((v) => (v.platform ?? "youtube") === "youtube").length;
    const tw = list.filter((v) => v.platform === "twitch").length;
    if (prevMeta.yt > 1000 && yt <= prevMeta.yt * 0.5) throw new Error(`YouTube件数が前回(${prevMeta.yt})の半分以下(${yt})になったため、書き出しを中止しました(FORCE=1 で強制できます)`);
    if (prevMeta.tw > 1000 && tw <= prevMeta.tw * 0.5) throw new Error(`Twitch件数が前回(${prevMeta.tw})の半分以下(${tw})になったため、書き出しを中止しました(FORCE=1 で強制できます)`);
  } catch (e) {
    if (e instanceof Error && e.message.includes("書き出しを中止")) throw e;
    /* meta が読めなければプラットフォーム別判定はしない */
  }
}
// Holodexが取れた時は補助ソースの保管を最新化する(2026-12-19)。
// 保管対象は「Holodexだけが供給元の人」だけに絞る(全体を写すとファイルが肥大するため)。
// 今回Holodexで確認できた人は値を更新して lastSeen を進める。確認できなかった保管分は
// 前回の写しのまま残し、30日確認できなければ落とす(返却漏れと意図的な削除の切り分け)。
// 他ソースでも入るようになった人・除外された人・動画なし確認済みの人は保管から外す。
// 書き換えは、保管が24時間以上古いか顔ぶれが変わった時だけ(毎回書くとコミットが膨らむため)。
if (holodexOk) {
  const now = Date.now(), nowIso = new Date(now).toISOString();
  const ONLY = new Set(["holodex", "ytt", "ytc", "ytv", "ytlu", "holodexfb"]);
  const next = new Map();
  for (const [id, rec] of fallbackPrev?.entries ?? []) {
    const parts = merged.get(id);
    if (ovr[id]?.exclude || videoCounts[id] === 0 || videoCounts[id] === -1) continue;
    if (parts && Object.keys(parts).some((s) => !ONLY.has(s))) continue; // 他ソースでも入る人は保管不要
    const lastSeen = rec.lastSeen ?? nowIso; // 旧形式は初回だけ猶予
    if (now - Date.parse(lastSeen) > FALLBACK_TTL) continue;
    next.set(id, { ...rec, lastSeen });
  }
  for (const v of list) {
    if (!v.sources.includes("holodex") || v.sources.some((s) => !ONLY.has(s))) continue;
    const { sources, channelUrl, ...rest } = v;
    next.set(v.id, { ...rest, lastSeen: nowIso });
  }
  const prevIds = new Set(fallbackPrev?.entries.keys() ?? []);
  const changed = next.size !== prevIds.size || [...next.keys()].some((id) => !prevIds.has(id));
  const stale = !fallbackPrev?.savedAt || now - Date.parse(fallbackPrev.savedAt) > 86400000;
  if (changed || stale) {
    const entries = [...next.values()].sort((a, b) => (a.id < b.id ? -1 : 1));
    writeFileSync(FALLBACK_PATH, JSON.stringify({ savedAt: nowIso, entries }));
    console.log(`[holodexfb] 補助ソースの保管を最新化しました: ${entries.length}件`);
  }
}
// 書き出し用に軽くする(読み込み速度のため): channelUrl は id から復元できるので落とす / sources は画面表示に使わない / 空白を付けずに書く
const out = list.map(({ sources, channelUrl, ...rest }) => rest);
writeFileSync(OUT, JSON.stringify(out));
// meta.json: /about の「データ取得日」用 + トップの統計ラインを、本データを待たずに先に表示するための小さな要約
// (ピックアップ帯は動作の重さの原因になるため 2026-12-02 に撤去した)
writeFileSync(new URL("../public/data/meta.json", import.meta.url), JSON.stringify({
  generatedAt: new Date().toISOString(),
  count: list.length,
  yt: list.filter((v) => (v.platform ?? "youtube") === "youtube").length,
  tw: list.filter((v) => v.platform === "twitch").length,
}));

const n = (x) => x.toLocaleString("ja-JP");
console.log(`\nソース合計 ${n(raw)}件 → 重複除去後 ${n(list.length)}件 / ` + SOURCES.map(([s]) => `${s}: ${n(stat[s] ?? 0)}`).join(" / "));
console.log(`複数ソースで一致: ${n(multi)}件 / 名前なし・括弧だけで除外: ${nameless}件 / 動画なし・消えたチャンネルで除外: ${noVideo}件 / 登録者数あり: ${n(list.filter((v) => v.subscriberCount != null).length)}件 / 国あり: ${n(list.filter((v) => v.country).length)}件`);
if (failed.length) console.warn(`失敗したソース: ${failed.join(", ")}`);
if (Object.keys(stat).length < 2 || !stat.vdb || !stat.holodex) console.warn("⚠ vdb と Holodex の両方がマージされていません(完成条件を満たしていません)");
