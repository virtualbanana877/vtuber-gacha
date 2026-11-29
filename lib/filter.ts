import type { VTuber } from "./types";

export type Filters = { group: string; lang: string; band: string; activeOnly: boolean };
export const DEFAULT_FILTERS: Filters = { group: "", lang: "", band: "", activeOnly: true }; // 引退済みが出ないよう、最初から「活動中のみ」
export const INDIE = "Independent";
export const OTHER = "__other__"; // 人数の少ない事務所をまとめた選択肢
export const MIN_GROUP = 10;
export const BANDS = [
  { v: "", label: "指定なし" },
  { v: "0-10000", label: "〜1万" },
  { v: "10000-100000", label: "1万〜10万" },
  { v: "100000-", label: "10万〜" },
];

export function groupStats(list: VTuber[]): [string, number][] {
  const c = new Map<string, number>();
  for (const v of list) if (v.group && v.group !== INDIE) c.set(v.group, (c.get(v.group) ?? 0) + 1);
  return Array.from(c).sort((a, b) => b[1] - a[1]);
}

const bigCache = new WeakMap<VTuber[], Set<string>>();
function bigGroups(list: VTuber[]): Set<string> {
  let s = bigCache.get(list);
  if (!s) {
    s = new Set(groupStats(list).filter(([, n]) => n >= MIN_GROUP).map(([g]) => g));
    bigCache.set(list, s);
  }
  return s;
}

export function filterList(list: VTuber[], f: Filters): VTuber[] {
  const [lo, hi] = f.band ? f.band.split("-") : ["", ""];
  const min = Number(lo || 0);
  const max = hi ? Number(hi) : Infinity;
  const big = f.group === OTHER ? bigGroups(list) : null;
  return list.filter((v) => {
    if (big) { if (!v.group || v.group === INDIE || big.has(v.group)) return false; }
    else if (f.group && v.group !== f.group) return false;
    if (f.lang && !v.language?.includes(f.lang)) return false;
    if (f.activeOnly && v.isActive === false) return false;
    if (f.band) {
      if (v.subscriberCount == null) return false;
      if (v.subscriberCount < min || v.subscriberCount >= max) return false;
    }
    return true;
  });
}
