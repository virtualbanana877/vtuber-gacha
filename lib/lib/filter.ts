import type { VTuber } from "./types";
import type { Dict } from "./i18n";

export type Filters = { group: string; lang: string; band: string; activeOnly: boolean; countries: string[]; platform: string };
// 活動中のみは最初からオン。countries が空なら「すべての国」。platform が空なら「すべてのプラットフォーム」
export const DEFAULT_FILTERS: Filters = { group: "", lang: "", band: "", activeOnly: true, countries: [], platform: "" };
export const INDIE = "Independent";
export const OTHER = "__other__"; // 人数の少ない事務所をまとめた選択肢
export const MIN_GROUP = 10;
export const BANDS: { v: string; key: keyof Dict }[] = [
  { v: "", key: "band0" },
  { v: "0-10000", key: "band1" },
  { v: "10000-100000", key: "band2" },
  { v: "100000-", key: "band3" },
];

export function groupStats(list: VTuber[]): [string, number][] {
  const c = new Map<string, number>();
  for (const v of list) if (v.group && v.group !== INDIE) c.set(v.group, (c.get(v.group) ?? 0) + 1);
  return Array.from(c).sort((a, b) => b[1] - a[1]);
}

// 個人勢も含めた事務所ごとの人数(検索・図鑑ページの絞り込み用)
export function allGroupStats(list: VTuber[]): [string, number][] {
  const c = new Map<string, number>();
  for (const v of list) if (v.group) c.set(v.group, (c.get(v.group) ?? 0) + 1);
  return Array.from(c).sort((a, b) => b[1] - a[1]);
}

// 国ごとの人数(活動中のみ)。国が不明なものは "" にまとめて最後に置く
export function countryStats(list: VTuber[]): [string, number][] {
  const c = new Map<string, number>();
  for (const v of list) {
    if (v.isActive === false) continue;
    const k = v.country ?? "";
    c.set(k, (c.get(k) ?? 0) + 1);
  }
  return Array.from(c).sort((a, b) => ((a[0] === "") !== (b[0] === "") ? (a[0] === "" ? 1 : -1) : b[1] - a[1]));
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
    if (f.platform && (v.platform ?? "youtube") !== f.platform) return false;
    if (f.countries.length && !f.countries.includes(v.country ?? "")) return false;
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
