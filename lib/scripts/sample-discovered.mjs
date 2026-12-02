// discovered.json からランダムに40件を表示して、判定の精度を目で確認する
//   node scripts/sample-discovered.mjs
import { readFileSync } from "node:fs";
const { accepted } = JSON.parse(readFileSync(new URL("./sources/discovered.json", import.meta.url), "utf-8"));
const all = Object.values(accepted);
console.log(`採用済み ${all.length}件 / 最後の投稿が180日以内: ${all.filter((r) => r.lastUpload && Date.now() - Date.parse(r.lastUpload) < 180 * 864e5).length}件 / 日本語: ${all.filter((r) => r.language?.includes("jp")).length}件`);
for (const r of all.sort(() => Math.random() - 0.5).slice(0, 40)) {
  console.log(`${String(r.subscriberCount ?? "-").padStart(8)}人  ${(r.lastUpload ?? "投稿なし/未確認").slice(0, 10)}  ${r.name}  ${r.id}`);
}
