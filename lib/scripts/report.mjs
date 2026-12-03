// 集めたデータの中身を、数字で確認する
//   node scripts/report.mjs
import { readFileSync } from "node:fs";

const list = JSON.parse(readFileSync(new URL("../public/data/vtubers.json", import.meta.url), "utf-8"));
const n = (x) => x.toLocaleString("ja-JP");
const pct = (a) => `${((a / list.length) * 100).toFixed(1)}%`;
const count = (f) => {
  const m = new Map();
  for (const v of list) for (const k of [].concat(f(v) ?? "(なし)")) m.set(k, (m.get(k) ?? 0) + 1);
  return [...m].sort((a, b) => b[1] - a[1]);
};
const top = (title, rows, k = 12) => {
  console.log(`\n■ ${title}`);
  for (const [key, c] of rows.slice(0, k)) console.log(`  ${String(c).padStart(6)}  ${pct(c).padStart(6)}  ${key}`);
  if (rows.length > k) console.log(`  …ほか ${rows.length - k}種類`);
};
const band = (s) => (s == null ? "登録者数なし" : s < 1000 ? "1,000未満" : s < 10000 ? "1,000〜1万" : s < 100000 ? "1万〜10万" : "10万以上");
const BAD = /切り抜き|まとめ|ファン|非公式|紹介|解説|ニュース|clip|fan\s?ch|reaction/i;

console.log(`合計 ${n(list.length)}人 / 活動中 ${n(list.filter((v) => v.isActive !== false).length)}人`);
top("国", count((v) => v.country || "(不明)"), 15);
top("言語", count((v) => v.language?.length ? v.language : "(不明)"));
top("事務所", count((v) => v.group || "(なし)"), 15);
top("登録者数", count((v) => band(v.subscriberCount)).sort((a, b) => b[1] - a[1]));
top("取得元の組み合わせ", count((v) => (v.sources ?? []).join("+") || "(不明)"));

console.log("\n■ 足りない項目");
for (const [label, f] of [["サムネ", (v) => !v.thumbnail], ["登録者数", (v) => v.subscriberCount == null], ["国", (v) => !v.country], ["言語", (v) => !v.language?.length]]) {
  const c = list.filter(f).length;
  console.log(`  ${label}なし: ${n(c)}人 (${pct(c)})`);
}

const sus = list.filter((v) => BAD.test(v.name));
console.log(`\n■ 名前が怪しい(切り抜き・まとめ等の語を含む): ${n(sus.length)}件`);
for (const v of sus.slice(0, 15)) console.log(`  ${v.name}  ${v.id}`);

const byName = new Map();
for (const v of list) { const k = v.name.trim().toLowerCase(); byName.set(k, [...(byName.get(k) ?? []), v]); }
const dups = [...byName.values()].filter((x) => x.length > 1);
console.log(`\n■ 同じ名前が複数ある: ${n(dups.length)}組(別人の同名か、同一人物の別チャンネル)`);
for (const d of dups.slice(0, 10)) console.log(`  ${d[0].name}: ${d.map((v) => v.id.slice(-6)).join(", ")}`);
