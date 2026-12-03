// 既存の public/data/vtubers.json の country を、決めた分け方で付け直すスクリプト (Node 18+)
//   node scripts/enrich-country.mjs            … 手元の情報だけで付け直す(オフライン)
//   node scripts/enrich-country.mjs --online   … Taiwan VTuber Tracking Data の国籍(確定情報)も使う
//
// 国の決め方(優先順位。build-vtubers.mjs と同じ):
//   1. 確定情報: Taiwanデータの国籍(--online時)
//   2. Taiwanソースに入っている人は TW と推定(国籍が分かる人は1で確定済み。それ以外は台湾のトラッキング対象なので)
//   3. 言語からの推定: jp→JP / id→ID / kr→KR / th→TH / vi→VN(cn と en は国が1つに決まらないので決めない)
//   4. 名前の文字からの推定: カナ→JP / ハングル→KR / 繁体字寄りの漢字→TW / 簡体字寄りの漢字→CN
//   それでも決まらなければ空(不明)のままにする(適当に埋めない)。
// 注意: 今のデータに入っている country はすべて推定由来なので、このスクリプトは全件を付け直す。
import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../public/data/vtubers.json", import.meta.url);
const TAIWAN_URL = "https://raw.githubusercontent.com/TaiwanVtuberData/TaiwanVTuberTrackingDataJson/master/api/v2/all/vtubers/all.json";
const LANG_COUNTRY = { jp: "JP", id: "ID", kr: "KR", th: "TH", vi: "VN" };
const KANA = /[\u3040-\u30ff]/;
const HANGUL = /[\uac00-\ud7af]/;
const TRAD_ONLY = new Set("們這裡麼為國學愛東車馬龍門鳥魚鳳雲風電話語書畫樂點錢銀鐵開關聲體還進遠運動場");
const SIMP_ONLY = new Set("们这里么为国学爱东车马龙门鸟鱼凤云风电话语书画乐点钱银铁开关声体还进远运动场");
const scriptCountry = (name = "") => {
  let t = 0, s = 0;
  for (const ch of name) { if (TRAD_ONLY.has(ch)) t++; else if (SIMP_ONLY.has(ch)) s++; }
  return t > s ? "TW" : s > t ? "CN" : undefined;
};

const list = JSON.parse(readFileSync(FILE, "utf-8"));
const stat = { nationality: 0, taiwanSource: 0, lang: 0, kana: 0, hangul: 0, scriptTW: 0, scriptCN: 0, unknown: 0, changed: 0 };

let nationality = new Map();
if (process.argv.includes("--online")) {
  try {
    const r = await fetch(TAIWAN_URL);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    const rows = Array.isArray(j) ? j : j.VTubers ?? j.vtubers ?? [];
    for (const v of rows) {
      if (v?.YouTube?.id && /^[A-Z]{2}$/.test(v.nationality ?? "")) nationality.set(v.YouTube.id, v.nationality);
    }
    console.log(`Taiwanデータ: 国籍あり ${nationality.size}件`);
  } catch (e) {
    console.warn(`Taiwanデータを取得できませんでした(${e.message})。オフラインの推定だけで続けます`);
  }
}

for (const v of list) {
  const before = v.country;
  const lang = (v.language ?? [])[0];
  const name = v.name ?? "";
  let country;
  if (nationality.has(v.id)) { country = nationality.get(v.id); stat.nationality++; }
  else if ((v.sources ?? []).includes("taiwan")) { country = "TW"; stat.taiwanSource++; }
  else if (lang && LANG_COUNTRY[lang]) { country = LANG_COUNTRY[lang]; stat.lang++; }
  else if (KANA.test(name)) { country = "JP"; stat.kana++; }
  else if (HANGUL.test(name)) { country = "KR"; stat.hangul++; }
  else {
    const sc = scriptCountry(name);
    if (sc === "TW") { country = "TW"; stat.scriptTW++; }
    else if (sc === "CN") { country = "CN"; stat.scriptCN++; }
  }
  if (country) v.country = country; else delete v.country;
  if ((before ?? undefined) !== (country ?? undefined)) stat.changed++;
  if (!country) stat.unknown++;
}

writeFileSync(FILE, JSON.stringify(list, null, 1));
const filled = list.length - stat.unknown;
console.log(`全 ${list.length}件 → 国あり ${filled}件 / 不明 ${stat.unknown}件 / 以前から変わった ${stat.changed}件`);
console.log(`内訳: 国籍(確定) ${stat.nationality} / 台湾ソース推定 ${stat.taiwanSource} / 言語推定 ${stat.lang} / カナ推定 ${stat.kana} / ハングル推定 ${stat.hangul} / 繁体字推定TW ${stat.scriptTW} / 簡体字推定CN ${stat.scriptCN}`);
import("node:fs").then(() => {
  const dist = {};
  for (const v of list) if (v.country) dist[v.country] = (dist[v.country] ?? 0) + 1;
  console.log("国別:", Object.entries(dist).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(" / "));
});
