// CSVで直した内容(name / country / group / isActive)を、scripts/overrides.json に反映する
//   node scripts/import-overrides.mjs [vtubers.csv]
// 反映したあと `npm run data` を実行すると、vtubers.json に取り込まれます。空のセルは「変更なし」として無視します。
import { readFileSync, writeFileSync, existsSync } from "node:fs";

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
const OVR = new URL("./overrides.json", import.meta.url);
const [head, ...rows] = parseCsv(readFileSync(process.argv[2] ?? "vtubers.csv", "utf-8").replace(/^\uFEFF/, ""));
const ix = Object.fromEntries(head.map((h, i) => [h.trim(), i]));
if (ix.id === undefined) throw new Error("id 列がありません");
const cur = new Map(JSON.parse(readFileSync(new URL("../public/data/vtubers.json", import.meta.url), "utf-8")).map((v) => [v.id, v]));
const ovr = existsSync(OVR) ? JSON.parse(readFileSync(OVR, "utf-8")) : {};
let changed = 0, unknownId = 0;
for (const r of rows) {
  const id = r[ix.id]?.trim(), v = cur.get(id);
  if (!id) continue;
  if (!v) { unknownId++; continue; }
  const next = {};
  for (const k of ["name", "country", "group"]) {
    const x = ix[k] === undefined ? "" : (r[ix[k]] ?? "").trim();
    if (x && x !== (v[k] ?? "")) next[k] = k === "country" ? x.toUpperCase() : x;
  }
  if (ix.isActive !== undefined) {
    const t = (r[ix.isActive] ?? "").trim().toLowerCase();
    const b = ["true", "1", "yes", "はい"].includes(t) ? true : ["false", "0", "no", "いいえ"].includes(t) ? false : undefined;
    if (b !== undefined && b !== (v.isActive !== false)) next.isActive = b;
  }
  if (Object.keys(next).length) { ovr[id] = { ...ovr[id], ...next }; changed++; }
}
writeFileSync(OVR, JSON.stringify(ovr, null, 1));
console.log(`${changed}件の修正を overrides.json に反映しました${unknownId ? `(vtubers.json に無いID ${unknownId}件は無視)` : ""}`);
