import type { VTuber } from "./types";
import { fmt, groupLabel, langName, type Dict, type Lang } from "./i18n";
import type { Collected } from "./collection";
import { PAIRS } from "./pairs";

// 図鑑の実績の仕組み。実績は図鑑(コレクション)の状態から計算でき、達成したら自動で記録される(受け取り操作はなし)。
// ポイント制度は廃止した(ガチャは常に「まだ持っていない人だけ」が出るため、ポイントで買う必要がなくなった)。
// 達成記録は、以前のポイント保存と同じ場所(localStorage の vg-points)に claimed だけを残す形で引き継ぐ。
const KEY = "vg-points";
const BACKUP_KEY = "vg-points-backup"; // 本体が読めない時の控え

export type Goal = {
  id: string;
  kind: "total" | "groupHalf" | "groupAll" | "lang" | "dual" | "groupLang" | "langSet" | "pair";
  label: { group?: string; lang?: string; n?: number; title?: string; members?: string };
  now: number;
  target: number;
  done: boolean;
};

export function loadClaimed(): string[] {
  for (const k of [KEY, BACKUP_KEY]) {
    try {
      const j = JSON.parse(localStorage.getItem(k) ?? "{}");
      if (Array.isArray(j.claimed)) return j.claimed;
    } catch { /* 次の保存先を試す */ }
  }
  return [];
}

function saveClaimed(claimed: string[]) {
  const s = JSON.stringify({ claimed });
  try { localStorage.setItem(KEY, s); } catch { /* 保存できない環境は無視 */ }
  try { localStorage.setItem(BACKUP_KEY, s); } catch { /* 保存できない環境は無視 */ }
}

export function computeGoals(list: VTuber[], col: Record<string, Collected>): Goal[] {
  const goals: Goal[] = [];
  const got = Object.keys(col).length;
  const push = (g: Omit<Goal, "done">) => goals.push({ ...g, done: g.now >= g.target });

  // 集めた人数のマイルストーン
  for (const n of [1, 10, 50, 100, 300, 1000]) {
    push({ id: `total-${n}`, kind: "total", label: { n }, now: Math.min(got, n), target: n });
  }
  // 事務所ごと(個人勢は除く)。半分とコンプリート
  const gTotal = new Map<string, number>(), gGot = new Map<string, number>();
  for (const v of list) {
    if (!v.group || v.group === "Independent") continue;
    gTotal.set(v.group, (gTotal.get(v.group) ?? 0) + 1);
    if (col[v.id]) gGot.set(v.group, (gGot.get(v.group) ?? 0) + 1);
  }
  for (const [g, total] of [...gTotal.entries()].sort((a, b) => b[1] - a[1])) {
    const mine = gGot.get(g) ?? 0;
    if (total >= 20) push({ id: `gh-${g}`, kind: "groupHalf", label: { group: g }, now: Math.min(mine, Math.ceil(total / 2)), target: Math.ceil(total / 2) });
    if (total >= 10 && total <= 150) push({ id: `ga-${g}`, kind: "groupAll", label: { group: g }, now: mine, target: total });
  }
  // 言語ごと(その言語の人を何人集めたか。複数言語の人はそれぞれに数える)
  const lTotal = new Map<string, number>(), lGot = new Map<string, number>();
  for (const v of list) {
    for (const l of v.language ?? []) {
      lTotal.set(l, (lTotal.get(l) ?? 0) + 1);
      if (col[v.id]) lGot.set(l, (lGot.get(l) ?? 0) + 1);
    }
  }
  for (const [l, total] of [...lTotal.entries()].sort((a, b) => b[1] - a[1])) {
    if (total < 50) continue;
    const mine = lGot.get(l) ?? 0;
    for (const n of [10, 50]) {
      push({ id: `l-${l}-${n}`, kind: "lang", label: { lang: l, n }, now: Math.min(mine, n), target: n });
    }
  }
  // 括り: 事務所×言語(主な言語で数える。その組み合わせが20人以上いる場合に、そのうち10人)
  const glTotal = new Map<string, number>(), glGot = new Map<string, number>();
  for (const v of list) {
    if (!v.group || v.group === "Independent" || !v.language?.[0]) continue;
    const k = `${v.group}|${v.language[0]}`;
    glTotal.set(k, (glTotal.get(k) ?? 0) + 1);
    if (col[v.id]) glGot.set(k, (glGot.get(k) ?? 0) + 1);
  }
  for (const [k, total] of [...glTotal.entries()].sort((a, b) => b[1] - a[1])) {
    if (total < 20) continue;
    const [g, l] = k.split("|");
    const mine = glGot.get(k) ?? 0;
    push({ id: `gl-${g}-${l}`, kind: "groupLang", label: { group: g, lang: l, n: 10 }, now: Math.min(mine, 10), target: 10 });
  }
  // 括り: 同じ人をYouTube版とTwitch版の両方で引く。
  // 同一人物の判定は名前(名前/英語名/日本語名を正規化したもの)の一致による。同名の別人では誤判定がありうる。
  const norm = (s?: string) => (s ?? "").toLowerCase().replace(/\s+/g, "");
  const byName = new Map<string, { yt?: string; tw?: string }>();
  for (const v of list) {
    const plat = v.platform ?? "youtube";
    for (const nm of [v.name, v.nameJp, v.nameEn]) {
      const k = norm(nm);
      if (!k) continue;
      const e = byName.get(k) ?? {};
      if (plat === "twitch") e.tw ??= v.id; else e.yt ??= v.id;
      byName.set(k, e);
    }
  }
  const pairByYt = new Map<string, string>();
  for (const e of byName.values()) if (e.yt && e.tw) pairByYt.set(e.yt, e.tw);
  const dualGot = [...pairByYt.entries()].filter(([yt, tw]) => col[yt] && col[tw]).length;
  for (const n of [1, 5, 15]) {
    push({ id: `dual-${n}`, kind: "dual", label: { n }, now: Math.min(dualGot, n), target: n });
  }
  // 括り: 言語セット(登録数が多い日本語・英語・中国語を各10人)
  const byId = new Map(list.map((v) => [v.id, v]));
  const langCounts = ["jp", "en", "cn"].map((l) =>
    Object.keys(col).filter((id) => byId.get(id)?.language?.includes(l)).length
  );
  const langNow = Math.min(...langCounts.map((c) => Math.min(c, 10)));
  push({ id: "langset-10", kind: "langSet", label: { n: 10 }, now: langNow, target: 10 });
  // カップリング: lib/pairs.ts の定義リスト。全員集めると解除。
  // 登録名はチャンネル名由来で「鷹嶺ルイ - holoX -」のような飾りが付くことがあるため、飾りを落とした形でも照合する
  const base = (s?: string) => (s ?? "").split(/\s*[-‐–—]\s+/)[0].split(/\s*[/／]\s*/)[0].split("【")[0].split(/\s+@/)[0].trim();
  // 名前→本人の索引を先に1回だけ作る(以前はペアの人数ぶん全リストを毎回探し直していて、結果表示が遅れる原因になっていた)
  const nameIndex = new Map<string, VTuber>();
  for (const v of list) {
    for (const nm of [v.name, v.nameJp, v.nameEn]) {
      for (const k of [norm(nm), norm(base(nm))]) {
        if (k && !nameIndex.has(k)) nameIndex.set(k, v);
      }
    }
  }
  for (const p of PAIRS) {
    const memberGot = p.members.map((m) => {
      const hit = nameIndex.get(norm(m));
      return hit ? !!col[hit.id] : false;
    });
    push({ id: `pair-${p.id}`, kind: "pair", label: { title: p.title, members: p.members.length <= 4 ? p.members.join(" × ") : `${p.members.length}人` }, now: memberGot.filter(Boolean).length, target: p.members.length });
  }
  return goals;
}

// 達成したのにまだ記録されていない実績があれば記録し、新しく達成したものを返す
export function checkAchievements(list: VTuber[], col: Record<string, Collected>): { newly: Goal[]; goals: Goal[] } {
  const goals = computeGoals(list, col);
  const claimed = loadClaimed();
  const newly = goals.filter((g) => g.done && !claimed.includes(g.id));
  if (newly.length) saveClaimed([...claimed, ...newly.map((g) => g.id)]);
  return { newly, goals };
}

// 実績の表示名(実績ページと、達成時のお知らせで共用)
export function goalText(g: Goal, t: Dict, lang: Lang): string {
  return g.kind === "total" ? fmt(t.goalTotal, { n: g.target })
    : g.kind === "groupHalf" ? fmt(t.goalGroupHalf, { group: groupLabel(g.label.group, lang) })
    : g.kind === "groupAll" ? fmt(t.goalGroupAll, { group: groupLabel(g.label.group, lang) })
    : g.kind === "dual" ? fmt(t.goalDual, { n: g.target })
    : g.kind === "groupLang" ? fmt(t.goalGroupLang, { group: groupLabel(g.label.group, lang), lang: langName(g.label.lang ?? "", lang), n: g.target })
    : g.kind === "langSet" ? fmt(t.goalLangSet, { n: g.target })
    : g.kind === "pair" ? `${g.label.title ?? ""}（${g.label.members ?? ""}）`
    : fmt(t.goalLang, { lang: langName(g.label.lang ?? "", lang), n: g.target });
}

// バックアップファイルの読み込み用。達成記録を合流させる。
export function importClaimed(ids: string[]): void {
  const merged = [...new Set([...loadClaimed(), ...ids.filter((x) => typeof x === "string")])];
  saveClaimed(merged);
}
