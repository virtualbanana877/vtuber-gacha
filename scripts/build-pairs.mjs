// ピクシブ百科事典の「コンビ・グループタグ一覧」から、カップリング/グループ実績の定義(lib/pairs.ts)を生成する。
// 使い方: node scripts/build-pairs.mjs
//   - ピクシブ百科事典は直接取得するとbot判定されることがあるため、読み取り用プロキシ(r.jina.ai)経由でMarkdownを取得する。
//   - 取得済みファイルを使いたい場合は PAIRS_SRC_HOLO=/path/to.md のように環境変数で指定する。
// ルール:
//   - メンバー全員が登録データ(public/data/vtubers.json)に名前で一致する組み合わせだけを採用する。
//   - メンバー数は2〜8人。同じメンバー構成の重複(別名タグ)は最初の1件だけ残す。
//   - ポイントは人数で決める(2人40 / 3人60 / 4人80 / 5人以上100)。idはタイトル+メンバーから作るので、定義が変わらない限り安定する。
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const ROOT = new URL("..", import.meta.url).pathname;
const SOURCES = [
  { key: "HOLO", url: "https://dic.pixiv.net/a/" + encodeURIComponent("ホロライブのコンビ・グループタグ一覧") },
  // にじさんじ側は形式が違う(番号付き表・メンバーは平文)ため、対応したらここに追加する
];

const norm = (s) => (s ?? "").toLowerCase().replace(/\s+/g, "");
// 登録データの名前はチャンネル名由来で「鷹嶺ルイ - holoX -」のような飾りが付くことがあるため、飾りを落とした形でも引けるようにする
const base = (s) => (s ?? "").split(/\s*[-‐–—]\s+/)[0].split(/\s*[/／]\s*/)[0].split("【")[0].split(/\s+@/)[0].trim();
const data = JSON.parse(readFileSync(ROOT + "public/data/vtubers.json", "utf8"));
const byName = new Map();
for (const v of data) for (const nm of [v.name, v.nameJp, v.nameEn]) {
  if (!nm) continue;
  if (!byName.has(norm(nm))) byName.set(norm(nm), v.id);
  const b = base(nm);
  if (b && !byName.has(norm(b))) byName.set(norm(b), v.id);
}

async function fetchMd(src) {
  const local = process.env[`PAIRS_SRC_${src.key}`];
  if (local) return readFileSync(local, "utf8");
  const res = await fetch("https://r.jina.ai/" + src.url);
  if (!res.ok) throw new Error(`fetch failed ${res.status} (${src.key})`);
  return res.text();
}

function parseHolo(md) {
  const out = [];
  for (const line of md.split("\n")) {
    if (!line.startsWith("|") || !line.includes("](")) continue;
    const cells = line.split("|");
    if (cells.length < 4) continue;
    const titleCell = cells[1], memberCell = cells[2];
    if (titleCell.includes("名称")) continue;
    const tm = titleCell.match(/\[([^\]]+)\]\(https:\/\/dic\.pixiv\.net\/a\/[^)]+\)/);
    if (!tm) continue;
    let title = tm[1].trim();
    const suffix = titleCell.replace(tm[0], "").match(/\((A|B)\)/);
    if (suffix) title += `(${suffix[1]})`;
    const members = [...memberCell.matchAll(/\[([^\]]+)\]\(https:\/\/dic\.pixiv\.net\/a\/[^)]+\)/g)].map((m) => m[1].trim());
    out.push({ title, members });
  }
  return out;
}

const seen = new Set();
const pairs = [];
let parsed = 0, unmatched = 0;
for (const src of SOURCES) {
  const md = await fetchMd(src);
  for (const row of parseHolo(md)) {
    parsed++;
    const uniq = [...new Set(row.members)];
    if (uniq.length < 2 || uniq.length > 8) continue;
    const ids = uniq.map((m) => byName.get(norm(m)));
    if (ids.some((x) => !x)) { unmatched++; continue; }
    const key = [...ids].sort().join(",");
    if (seen.has(key)) continue;
    seen.add(key);
    const id = "px-" + createHash("sha1").update(row.title + "|" + key).digest("hex").slice(0, 10);
    const points = uniq.length === 2 ? 40 : uniq.length === 3 ? 60 : uniq.length === 4 ? 80 : 100;
    pairs.push({ id, title: row.title, members: uniq, points });
  }
}
pairs.sort((a, b) => a.title.localeCompare(b.title, "ja"));

const today = new Date().toISOString().slice(0, 10);
const body = `// カップリング/グループ実績の定義リスト。scripts/build-pairs.mjs で生成した(手で直す場合は再生成で消える点に注意)。
// 出典: ピクシブ百科事典「ホロライブのコンビ・グループタグ一覧」(生成日 ${today}、解析 ${parsed} 件中メンバー全員が登録データにいた ${pairs.length} 件を採用)。
// メンバー全員を集めると実績解除になる。手動で足す場合は PAIRS の後ろに同じ形式で追加する。
export type PairDef = {
  id: string;
  title: string; // 実績名(そのまま表示される)
  members: string[];
  points?: number; // 省略時は 40 pt
};

export const PAIRS: PairDef[] = ${JSON.stringify(pairs, null, 2)};
`;
writeFileSync(ROOT + "lib/pairs.ts", body);
console.log(`解析: ${parsed}件 / 名前が合わず除外: ${unmatched}件 / 採用: ${pairs.length}件`);
