// 全員UR。ランキングはつけない方針
export const RARITY = "UR";

export function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// 日付をシードにした固定ランダム(同じ日なら同じ結果)
export function dailyPick<T>(list: T[]): T | undefined {
  if (!list.length) return undefined;
  const d = new Date();
  return list[hashStr(`${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`) % list.length];
}
