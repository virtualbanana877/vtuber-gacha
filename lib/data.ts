// 2026-12-10: Pro化で復旧。溜まっていたコード変更を本番に出すための再デプロイトリガー。
// 本データの読み込み先。
// サイトの表示データは、デプロイに同梱されたコピーではなく GitHub 上の最新ファイルを直接読む。
// こうすると、データ更新のたびにデプロイが走らなくて済む(Vercelの無料枠・1日100デプロイに当たらない)。
// GitHub側が取れなかったときだけ、同梱コピーにフォールバックする。
export const DATA_BASE = "https://raw.githubusercontent.com/virtualbanana877/vtuber-gacha/main/public/data";

// fromGitHub が false の時は、同梱コピー(古い可能性がある)を読んだという意味
async function fetchJson<T = unknown>(name: "vtubers.json" | "meta.json", version?: string | null): Promise<{ data: T; fromGitHub: boolean }> {
  try {
    // meta.json は版の確認用なので、ブラウザのキャッシュに古い版を掴ませない。
    // vtubers.json は版を付けて取り、古い本体がキャッシュから返るのを防ぐ
    const url = version ? `${DATA_BASE}/${name}?v=${encodeURIComponent(version)}` : `${DATA_BASE}/${name}`;
    const r = await fetch(url, name === "meta.json" ? { cache: "no-store" } : undefined);
    if (!r.ok) throw new Error(`data fetch ${r.status}`);
    return { data: (await r.json()) as T, fromGitHub: true };
  } catch {
    const r = await fetch(`/data/${name}`);
    return { data: (await r.json()) as T, fromGitHub: false };
  }
}

// --- 端末内キャッシュ(IndexedDB) ---
// vtubers.json は数MBあるので、版(meta.json の generatedAt)が同じ間は端末に保存したコピーを使い、
// 訪問のたびのダウンロード自体を無くす。来た人の通信量と待ち時間を減らすための仕組みで、
// 保存に失敗する環境では従来どおり毎回取りに行く。
type SavedData = { generatedAt: string; data: unknown };
const DB_NAME = "vg-data-cache";

function openDb(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => { req.result.createObjectStore("files"); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}

async function idbGet(): Promise<SavedData | null> {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const req = db.transaction("files").objectStore("files").get("vtubers");
      req.onsuccess = () => resolve((req.result as SavedData) ?? null);
      req.onerror = () => resolve(null);
    } catch { resolve(null); }
  });
}

async function idbSet(v: SavedData): Promise<void> {
  const db = await openDb();
  if (!db) return;
  return new Promise((resolve) => {
    try {
      const req = db.transaction("files", "readwrite").objectStore("files").put(v, "vtubers");
      req.onsuccess = () => resolve();
      req.onerror = () => resolve();
    } catch { resolve(); }
  });
}

export async function fetchData<T = unknown>(name: "vtubers.json" | "meta.json"): Promise<T> {
  if (name !== "vtubers.json") return (await fetchJson<T>(name)).data;
  // まず小さな meta.json で現在の版を確認し、端末の保存と同じ版なら保存コピーを使う
  let generatedAt: string | null = null;
  let count: number | null = null;
  try {
    const meta = (await fetchJson<{ generatedAt?: string; count?: number }>("meta.json")).data;
    generatedAt = meta?.generatedAt ?? null;
    count = meta?.count ?? null;
  } catch { /* 版が分からなければ通常の取得に進む */ }
  const saved = await idbGet();
  // 版が同じでも人数が食い違う保存コピーは、古い本体に新しい版の印が付いたものなので使わない
  if (saved && generatedAt && saved.generatedAt === generatedAt
    && (count === null || (Array.isArray(saved.data) && saved.data.length === count))) return saved.data as T;
  try {
    const { data, fromGitHub } = await fetchJson<T>(name, generatedAt);
    // 同梱コピー(古い可能性あり)に新しい版の印を付けて保存すると、古いデータが居座ってしまう。
    // 端末キャッシュへ保存するのは GitHub から取れた時だけにする。
    if (generatedAt && fromGitHub) void idbSet({ generatedAt, data });
    return data;
  } catch (e) {
    if (saved) return saved.data as T; // 取得に失敗したら、少し古くても保存コピーで表示する
    throw e;
  }
}
