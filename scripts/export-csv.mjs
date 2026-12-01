// vtubers.json を、Excel / Googleスプレッドシートで開けるCSVに書き出す
//   node scripts/export-csv.mjs [--filter=unknown-country|inactive|suspicious] [--out=vtubers.csv]
import { readFileSync, writeFileSync } from "node:fs";

const arg = (k) => (process.argv.find((a) => a.startsWith(`--${k}=`)) ?? "").split("=")[1];
const filter = arg("filter");
const out = arg("out") ?? "vtubers.csv";
const BAD = /切り抜き|まとめ|ファン|非公式|紹介|解説|ニュース|clip|fan\s?ch|reaction/i;
const FILTERS = { "unknown-country": (v) => !v.country, inactive: (v) => v.isActive === false, suspicious: (v) => BAD.test(v.name) };

let list = JSON.parse(readFileSync(new URL("../public/data/vtubers.json", import.meta.url), "utf-8"));
if (filter) {
  if (!FILTERS[filter]) throw new Error(`--filter は ${Object.keys(FILTERS).join(" / ")} のどれかです`);
  list = list.filter(FILTERS[filter]);
}
const cols = ["id", "name", "country", "group", "language", "subscriberCount", "isActive", "sources", "channelUrl"];
const cell = (x) => { const s = String(x ?? ""); return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s; };
const rows = list.map((v) => cols.map((c) => cell(c === "language" ? v.language?.join("/") : c === "sources" ? v.sources?.join("|") : c === "isActive" ? v.isActive !== false : v[c])).join(","));
writeFileSync(out, "\uFEFF" + [cols.join(","), ...rows].join("\r\n")); // BOM付きUTF-8(Excelで文字化けしない)
console.log(`${list.length}件を ${out} に書き出しました`);
