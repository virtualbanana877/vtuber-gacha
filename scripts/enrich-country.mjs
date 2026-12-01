// 既存の public/data/vtubers.json に country を補うスクリプト (Node 18+)
//   node scripts/enrich-country.mjs            … 手元の情報だけで補う(オフライン)
//   node scripts/enrich-country.mjs --online   … Taiwan VTuber Tracking Data の国籍も使う(正確な国が分かる)
//
// 補い方の優先順位:
//   1. すでに入っている country はそのまま
//   2. (--online時) Taiwanデータの nationality(本人の国籍なので一番正確)
//   3. ソースに taiwan があり言語が cn のものは TW と推定(台湾のトラッキングが主対象のため。HKの可能性もある)
//   4. 言語からの推定: jp→JP / id→ID / kr→KR / th→TH / vi→VN
//   5. 名前にひらがな・カタカナが含まれるものは JP と推定(中国語名にはカナは入らないため)
// それでも分からないものは空のままにする(国フィルターでは「不明」になる)。
// cn(台湾ソース以外)や en は国が1つに決まらないので推定しない。
import { readFileSync, writeFileSync } from "node:fs";

const FILE = new URL("../public/data/vtubers.json", import.meta.url);
const TAIWAN_URL = "https://raw.githubusercontent.com/TaiwanVtuberData/TaiwanVTuberTrackingDataJson/master/api/v2/all/vtubers/all.json";
const LANG_COUNTRY = { jp: "JP", id: "ID", kr: "KR", th: "TH", vi: "VN" };
const KANA = /[\u3040-\u30ff]/;

const list = JSON.parse(readFileSync(FILE, "utf-8"));
const stat = { keep: 0, taiwanApi: 0, taiwanCn: 0, lang: 0, kana: 0, unknown: 0 };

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
  if (v.country) { stat.keep++; continue; }
  const fromApi = nationality.get(v.id);
  if (fromApi) { v.country = fromApi; stat.taiwanApi++; continue; }
  const lang = (v.language ?? [])[0];
  if ((v.sources ?? []).includes("taiwan") && lang === "cn") { v.country = "TW"; stat.taiwanCn++; continue; }
  if (lang && LANG_COUNTRY[lang]) { v.country = LANG_COUNTRY[lang]; stat.lang++; continue; }
  if (KANA.test(v.name ?? "")) { v.country = "JP"; stat.kana++; continue; }
  stat.unknown++;
}

writeFileSync(FILE, JSON.stringify(list, null, 1));
const filled = list.length - stat.unknown;
console.log(`全 ${list.length}件 → 国あり ${filled}件 / 不明 ${stat.unknown}件`);
console.log(`内訳: 既存 ${stat.keep} / Taiwan国籍 ${stat.taiwanApi} / 台湾ソース+cn推定 ${stat.taiwanCn} / 言語推定 ${stat.lang} / カナ推定 ${stat.kana}`);
