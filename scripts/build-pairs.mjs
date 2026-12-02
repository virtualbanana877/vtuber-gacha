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
  { key: "HOLO", url: "https://dic.pixiv.net/a/" + encodeURIComponent("ホロライブのコンビ・グループタグ一覧"), parser: parseHolo },
  // にじさんじ側(2026-12-01に取得確認済み。r.jina.ai経由で読めた。429は解消):
  // 表は「| コンビ名 | メンバー |」「| グループ名 | メンバー |」の2列と、
  // 同期ユニット系の「| 番号 | ユニット名 | メンバー |」(加入日を使う変形表もあり)の3〜4列。
  // メンバーはリンク付きで「, 」区切りが原則だが、全角カンマ・読点・＆・スペースなし等のばらつきがあるため、
  // 区切り文字ではなくリンク自体を抜き出す。卒業メンバーは ([名前]) のように丸括弧付きなので括弧ごと除く。
  // 「→」を含む行(代理・交代を示す)は解釈が曖昧なため除外し、リンクになっていない平文の名前が残る行も除外する。
  { key: "NIJI", url: "https://dic.pixiv.net/a/" + encodeURIComponent("にじさんじコンビ・グループタグ一覧"), parser: parseNiji },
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

function parseNiji(md) {
  const out = [];
  for (const line of md.split("\n")) {
    if (!line.startsWith("|") || !line.includes("](")) continue;
    const cells = line.split("|").map((c) => c.trim()).filter((c) => c !== "");
    if (cells.length < 2) continue;
    const memberCell = cells[cells.length - 1];
    const titleCell = cells[cells.length - 2];
    // タイトルはリンクで始まるものだけ(「未定(**[はるみや]**&紡)」のような行や見出しを弾く)
    const tm = titleCell.match(/^\**\[([^\]]+)\]\(https:\/\/dic\.pixiv\.net\/a\/[^)]+\)/);
    if (!tm) continue;
    const title = tm[1].trim();
    if (title === "コンビ名" || title === "グループ名" || title === "ユニット名") continue;
    if (memberCell.includes("→")) continue; // 代理・交代の行は除外
    // 卒業・脱退メンバーは ([名前](URL)) のように丸括弧付きなので、括弧ごと除く。
    // リンクの URL 部分 (https://...) も括弧なので、直前が ] の括弧は残し、それ以外の (注釈) だけ除く。
    let rest = memberCell
      .replace(/\(\[[^\]]+\]\([^)]+\)\)/g, "")
      .replace(/(?<!\])\([^()]*\)/g, "")
      .replace(/\s*※.*$/, "");
    const members = [...rest.matchAll(/\[([^\]]+)\]\(https:\/\/dic\.pixiv\.net\/a\/[^)]+\)/g)].map((m) => m[1].trim());
    if (members.length === 0) continue;
    // リンクを除いた後に文字が残っていれば、平文の名前が混ざっているので除外
    const leftover = rest.replace(/\[[^\]]+\]\(https:\/\/dic\.pixiv\.net\/a\/[^)]+\)/g, "").replace(/[\s,，、&・]/g, "");
    if (/[\p{L}\p{N}]/u.test(leftover)) continue;
    out.push({ title, members });
  }
  return out;
}

const seen = new Set();
const pairs = [];
let parsed = 0, unmatched = 0;
for (const src of SOURCES) {
  const md = await fetchMd(src);
  for (const row of src.parser(md)) {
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
// 出典: ピクシブ百科事典「ホロライブのコンビ・グループタグ一覧」「にじさんじコンビ・グループタグ一覧」(生成日 ${today}、解析 ${parsed} 件中メンバー全員が登録データにいた ${pairs.length} 件を採用)。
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
