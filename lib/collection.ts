import type { VTuber } from "./types";

// 引いたVtuberの図鑑データ。履歴(最新20件)とは別に、端末へずっと保存する。
// 保存先は IndexedDB(容量が大きい)。以前は localStorage(上限 約5MB)に保存していたが、
// 16,000人規模まで集めると上限に当たり、保存が静かに失敗して「引いても増えない」状態になった
// (2026-12-10 prefabさんの報告で発覚)。初回アクセス時に localStorage から自動で引っ越す。
//
// 2026-12-10 夜 追記(重大な教訓): 移行後の訪問で、IndexedDB の読み込みが終わる前にガチャを引くと、
// メモリ上の図鑑が「空の localStorage から作った小さい図鑑」になり、それが IndexedDB の
// 本体を上書きして図鑑が消える事故が起きた(prefabさんの16,189人が消えた)。
// 対策として (1) 読み込み完了前の追加は本体へ「合流」させ、置き換えは絶対にしない
// (2) 保存時に「大きく減った図鑑」で上書きしようとしたら止めて合流し直す
// (3) 移行時に控え(バックアップ)を別キーに残す、の3重の守りを入れた。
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
let initialized = false; // initCollection が終わったか(終わるまでは保存しない)
let idbSize = 0; // IndexedDB に保存されている人数(縮小上書きの検知用)
let initPromise: Promise<CollectionMap> | null = null;

// ---- IndexedDB の薄いラッパー ----
const DB_NAME = "vg-user-data";
const STORE = "kv";
const IDB_KEY = "collection";
const IDB_BACKUP_KEY = "collection-backup";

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

async function idbReadKey(key: string): Promise<CollectionMap | null> {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const req = db.transaction(STORE).objectStore(STORE).get(key);
      req.onsuccess = () => {
        const v = req.result as CollectionMap | undefined;
        resolve(v && typeof v === "object" && !Array.isArray(v) ? v : null);
      };
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}

async function idbWriteKey(key: string, data: CollectionMap): Promise<boolean> {
  const db = await openDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const req = db.transaction(STORE, "readwrite").objectStore(STORE).put(data, key);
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
  if (!cache || !initialized) return; // 初期化が終わるまでは保存しない(終わった時点でまとめて保存される)
  if (!useIdb) {
    try { localStorage.setItem(COLLECTION_KEY, JSON.stringify(cache)); } catch { /* 無視 */ }
    return;
  }
  const size = Object.keys(cache).length;
  if (idbSize > 100 && size < idbSize * 0.5) {
    // 本体より大幅に小さい図鑑で上書きしようとしている = 何かがおかしい。
    // 上書きを止め、IndexedDB の本体を読み直して合流させる。
    void idbReadKey(IDB_KEY).then((fromIdb) => {
      if (fromIdb) {
        cache = { ...fromIdb, ...(cache ?? {}) };
        idbSize = Object.keys(cache).length;
        void idbWriteKey(IDB_KEY, cache);
      }
    });
    return;
  }
  idbSize = Math.max(idbSize, size);
  void idbWriteKey(IDB_KEY, cache);
}

export function loadCollection(): CollectionMap {
  if (!cache) cache = readLocal();
  return cache;
}

// ページ表示時に1回呼ぶ。IndexedDB の読み込みと、旧保存先からの引っ越しを行う。
export function initCollection(): Promise<CollectionMap> {
  if (!initPromise) {
    initPromise = (async () => {
      const fromIdb = await idbReadKey(IDB_KEY);
      if (fromIdb) {
        // 移行済み。初期化前に引いた分がメモリにあっても、本体へ「合流」させるだけ。
        // 置き換えは絶対にしない(空から作った小さい図鑑で本体を消した事故の再発防止)。
        cache = { ...fromIdb, ...(cache ?? {}) };
        idbSize = Object.keys(fromIdb).length;
        useIdb = true;
        initialized = true;
        persist();
        return loadCollection();
      }
      // 未移行: localStorage の内容を IndexedDB へ移す。控えも残し、成功したら旧保存先は空ける
      const local = loadCollection();
      await idbWriteKey(IDB_BACKUP_KEY, local);
      if (await idbWriteKey(IDB_KEY, local)) {
        useIdb = true;
        idbSize = Object.keys(local).length;
        try { localStorage.removeItem(COLLECTION_KEY); } catch { /* 無視 */ }
      }
      initialized = true;
      persist(); // 移行処理中に増えた分を取りこぼさないよう、現在のメモリ内容で保存する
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
