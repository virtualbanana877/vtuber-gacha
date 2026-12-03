import type { VTuber } from "./types";

// 引いたVtuberの図鑑データ。履歴(最新20件)とは別に、端末へずっと保存する
export const COLLECTION_KEY = "vg-collection";

export type Collected = {
  id: string;
  name: string;
  thumbnail?: string;
  group?: string;
  count: number; // 引いた回数
  firstAt: string; // 初めて引いた日時(ISO)
  lastAt: string; // 最後に引いた日時(ISO)
};

export function loadCollection(): Record<string, Collected> {
  try {
    const s = localStorage.getItem(COLLECTION_KEY);
    const parsed = s ? JSON.parse(s) : null;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed as Record<string, Collected>;
  } catch { /* 保存できない環境は無視 */ }
  return {};
}

export function addToCollection(v: VTuber): Record<string, Collected> {
  const all = loadCollection();
  const now = new Date().toISOString();
  const prev = all[v.id];
  all[v.id] = {
    id: v.id,
    name: v.name,
    thumbnail: v.thumbnail || undefined,
    group: v.group,
    count: (prev?.count ?? 0) + 1,
    firstAt: prev?.firstAt ?? now,
    lastAt: now,
  };
  try { localStorage.setItem(COLLECTION_KEY, JSON.stringify(all)); } catch { /* 無視 */ }
  return all;
}

// 複数人をまとめて追加する(10連用。1人ずつだと保存データ全体の読み書きが人数ぶん繰り返されるため)
export function addManyToCollection(vs: VTuber[]): Record<string, Collected> {
  const all = loadCollection();
  const now = new Date().toISOString();
  for (const v of vs) {
    const prev = all[v.id];
    all[v.id] = {
      id: v.id,
      name: v.name,
      thumbnail: v.thumbnail || undefined,
      group: v.group,
      count: (prev?.count ?? 0) + 1,
      firstAt: prev?.firstAt ?? now,
      lastAt: now,
    };
  }
  try { localStorage.setItem(COLLECTION_KEY, JSON.stringify(all)); } catch { /* 無視 */ }
  return all;
}
