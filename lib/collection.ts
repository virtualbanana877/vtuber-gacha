import type { VTuber } from "./types";

// 引いたVtuberの図鑑データ。履歴(最新20件)とは別に、端末へずっと保存する。
// 保存先は IndexedDB(容量が大きい)。以前は localStorage(上限 約5MB)に保存していたが、
// 16,000人規模まで集めると上限に当たり、保存が静かに失敗して「引いても増えない」状態になった
// (2026-12-10 prefabさんの報告で発覚)。初回アクセス時に localStorage から自動で引っ越す。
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

type CollectionMap = Record<string, Collected>;

let cache: CollectionMap | null = null;
let useIdb = false; // IndexedDB に移行済みかどうか
let initPromise: Promise<CollectionMap> | null = null;

// ---- IndexedDB の薄いラッパー ----
const DB_NAME = "vg-user-data";
const STORE = "kv";
const IDB_KEY = "collection";

function openDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => { req.result.createObjectStore(STORE); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}

async function idbRead(): Promise<CollectionMap | null> {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const req = db.transaction(STORE).objectStore(STORE).get(IDB_KEY);
      req.onsuccess = () => {
        const v = req.result as CollectionMap | undefined;
        resolve(v && typeof v === "object" && !Array.isArray(v) ? v : null);
      };
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}

async function idbWrite(data: CollectionMap): Promise<boolean> {
  const db = await openDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const req = db.transaction(STORE, "readwrite").objectStore(STORE).put(data, IDB_KEY);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    } catch { resolve(false); }
  });
}

// ---- localStorage(旧保存先) ----
function readLocal(): CollectionMap {
  try {
    const s = localStorage.getItem(COLLECTION_KEY);
    const parsed = s ? JSON.parse(s) : null;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed as CollectionMap;
  } catch { /* 保存できない環境は無視 */ }
  return {};
}

function persist() {
  if (!cache) return;
  if (useIdb) { void idbWrite(cache); }
  else { try { localStorage.setItem(COLLECTION_KEY, JSON.stringify(cache)); } catch { /* 無視 */ } }
}

export function loadCollection(): CollectionMap {
  if (!cache) cache = readLocal();
  return cache;
}

// ページ表示時に1回呼ぶ。IndexedDB の読み込みと、旧保存先からの引っ越しを行う。
export function initCollection(): Promise<CollectionMap> {
  if (!initPromise) {
    initPromise = (async () => {
      const fromIdb = await idbRead();
      if (fromIdb) {
        // 移行済み。初期化前にメモリ側で増えた分があれば、そちらを新しい正とする
        if (!cache) cache = fromIdb;
        useIdb = true;
        persist();
        return loadCollection();
      }
      // 未移行: localStorage の内容を IndexedDB へ移す。成功したら旧保存先は空ける
      const local = loadCollection();
      if (await idbWrite(local)) {
        useIdb = true;
        try { localStorage.removeItem(COLLECTION_KEY); } catch { /* 無視 */ }
        persist(); // 移行処理中に増えた分を取りこぼさないよう、現在のメモリ内容で上書きする
      }
      return loadCollection();
    })();
  }
  return initPromise;
}

export function addToCollection(v: VTuber): CollectionMap {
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
  persist();
  return all;
}

// 複数人をまとめて追加する(10連用。1人ずつだと保存データ全体の読み書きが人数ぶん繰り返されるため)
export function addManyToCollection(vs: VTuber[]): CollectionMap {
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
  persist();
  return all;
}
