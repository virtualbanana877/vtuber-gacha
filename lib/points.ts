import type { VTuber } from "./types";
import { countryLabel, fmt, groupLabel, type Dict, type Lang } from "./i18n";
import type { Collected } from "./collection";

// ポイントと「図鑑の小さいゴール」の仕組み。
// ゴールは図鑑(コレクション)の状態から計算でき、達成したら自動でポイントが貯まる(受け取り操作はなし)。
// ポイントは、まだ持っていない人だけが出るガチャを引くのに使う。
const KEY = "vg-points";

export type PointState = { balance: number; claimed: string[] };
export type Goal = {
  id: string;
  kind: "total" | "groupHalf" | "groupAll" | "country" | "dup";
  label: { group?: string; country?: string; n?: number };
  now: number;
  target: number;
  points: number;
  done: boolean;
};

export const COST_NEW_ONE = 30; // まだ持っていない人だけを1回引く
export const COST_NEW_TEN = 250; // まだ持っていない人だけを10連で引く

export function loadPoints(): PointState {
  try {
    const j = JSON.parse(localStorage.getItem(KEY) ?? "{}");
    return { balance: Number(j.balance ?? 0), claimed: Array.isArray(j.claimed) ? j.claimed : [] };
  } catch {
    return { balance: 0, claimed: [] };
  }
}

function save(s: PointState) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* 保存できない環境は無視 */ }
  return s;
}

export function computeGoals(list: VTuber[], col: Record<string, Collected>): Goal[] {
  const goals: Goal[] = [];
  const got = Object.keys(col).length;
  const push = (g: Omit<Goal, "done">) => goals.push({ ...g, done: g.now >= g.target });

  // 集めた人数のマイルストーン
  for (const [n, pts] of [[1, 5], [10, 10], [50, 30], [100, 50], [300, 100], [1000, 200]] as const) {
    push({ id: `total-${n}`, kind: "total", label: { n }, now: Math.min(got, n), target: n, points: pts });
  }
  // 同じ人を何回も引く
  const maxCount = Math.max(0, ...Object.values(col).map((c) => c.count));
  for (const [n, pts] of [[5, 20], [20, 50]] as const) {
    push({ id: `dup-${n}`, kind: "dup", label: { n }, now: Math.min(maxCount, n), target: n, points: pts });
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
    if (total >= 20) push({ id: `gh-${g}`, kind: "groupHalf", label: { group: g }, now: Math.min(mine, Math.ceil(total / 2)), target: Math.ceil(total / 2), points: 20 });
    if (total >= 10 && total <= 150) push({ id: `ga-${g}`, kind: "groupAll", label: { group: g }, now: mine, target: total, points: 60 });
  }
  // 国ごと(その国の人を何人集めたか)
  const cTotal = new Map<string, number>(), cGot = new Map<string, number>();
  for (const v of list) {
    if (!v.country) continue;
    cTotal.set(v.country, (cTotal.get(v.country) ?? 0) + 1);
    if (col[v.id]) cGot.set(v.country, (cGot.get(v.country) ?? 0) + 1);
  }
  for (const [c, total] of [...cTotal.entries()].sort((a, b) => b[1] - a[1])) {
    if (total < 50) continue;
    const mine = cGot.get(c) ?? 0;
    for (const [n, pts] of [[10, 15], [50, 40]] as const) {
      push({ id: `c-${c}-${n}`, kind: "country", label: { country: c, n }, now: Math.min(mine, n), target: n, points: pts });
    }
  }
  return goals;
}

// 達成したのにまだ受け取っていないゴールがあれば、ポイントを加算して返す
export function checkAndGrant(list: VTuber[], col: Record<string, Collected>): { state: PointState; granted: Goal[]; goals: Goal[] } {
  const goals = computeGoals(list, col);
  const state = loadPoints();
  const granted = goals.filter((g) => g.done && !state.claimed.includes(g.id));
  if (granted.length) {
    state.balance += granted.reduce((s, g) => s + g.points, 0);
    state.claimed = [...state.claimed, ...granted.map((g) => g.id)];
    save(state);
  }
  return { state, granted, goals };
}

export function spend(points: number): PointState | null {
  const state = loadPoints();
  if (state.balance < points) return null;
  state.balance -= points;
  return save(state);
}

// ゴールの表示名(実績ページと、達成時のお知らせで共用)
export function goalText(g: Goal, t: Dict, lang: Lang): string {
  return g.kind === "total" ? fmt(t.goalTotal, { n: g.target })
    : g.kind === "dup" ? fmt(t.goalDup, { n: g.target })
    : g.kind === "groupHalf" ? fmt(t.goalGroupHalf, { group: groupLabel(g.label.group, lang) })
    : g.kind === "groupAll" ? fmt(t.goalGroupAll, { group: groupLabel(g.label.group, lang) })
    : fmt(t.goalCountry, { country: countryLabel(g.label.country ?? "", lang, t.countryUnknown), n: g.target });
}
