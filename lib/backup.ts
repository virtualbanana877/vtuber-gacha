// 図鑑・デッキ・実績をファイルに書き出し / 読み込むためのバックアップ機能。
// データは端末の中にしか無いため、機種変更や消失に備えて利用者自身が控えを持てるようにする。
// 読み込みは常に「合流」で、今あるデータが消えることはない。
import { initCollection, importCollection, type CollectionMap } from "./collection";
import { loadDecks, storeDecks, type Deck } from "./decks";
import { loadClaimed, importClaimed } from "./points";

type BackupFile = {
  app: "unmei-v-gacha";
  version: 1;
  exportedAt: string;
  collection: CollectionMap;
  decks: Deck[];
  claimed: string[];
};

export async function exportBackup(): Promise<void> {
  const data: BackupFile = {
    app: "unmei-v-gacha",
    version: 1,
    exportedAt: new Date().toISOString(),
    collection: await initCollection(),
    decks: loadDecks(),
    claimed: loadClaimed(),
  };
  const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const day = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  a.href = url;
  a.download = `unmei-v-gacha-backup-${day}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export async function importBackup(file: File): Promise<{ added: number; total: number }> {
  const parsed = JSON.parse(await file.text()) as Partial<BackupFile>;
  if (parsed.app !== "unmei-v-gacha" || !parsed.collection || typeof parsed.collection !== "object") {
    throw new Error("not a backup file");
  }
  // 図鑑: 形の合う項目だけを取り込む
  const incoming: CollectionMap = {};
  for (const [id, c] of Object.entries(parsed.collection)) {
    if (c && typeof c === "object" && typeof (c as { name?: unknown }).name === "string") {
      incoming[id] = { ...(c as CollectionMap[string]), id };
    }
  }
  const result = await importCollection(incoming);
  // デッキ: 同じ名前・同じ顔ぶれが既にあれば足さない
  if (Array.isArray(parsed.decks)) {
    const current = loadDecks();
    const key = (d: Deck) => `${d.name}|${d.members.join(",")}`;
    const have = new Set(current.map(key));
    const add = parsed.decks.filter(
      (d): d is Deck => !!d && typeof d.name === "string" && Array.isArray(d.members) && !have.has(key(d))
    );
    if (add.length) storeDecks([...current, ...add]);
  }
  if (Array.isArray(parsed.claimed)) importClaimed(parsed.claimed);
  return result;
}
