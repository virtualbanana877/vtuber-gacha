// デッキ編成: 図鑑(手持ち)から作った編成を端末に保存する
// 本体と控えの2箇所に同じ内容を書き、本体が読めない時は控えから読む(無言の消失を防ぐ)。
export const DECKS_KEY = "vg-decks";
const DECKS_BACKUP_KEY = "vg-decks-backup";
export const DECK_MAX = 12;

export type Deck = {
  id: string; // 作成日時ベースのID
  name: string;
  members: string[]; // VTuberのID(選んだ順)
  createdAt: string;
};

function parseDecks(raw: string | null): Deck[] | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.filter((d) => d && typeof d.name === "string" && Array.isArray(d.members)) as Deck[];
  } catch { /* 壊れていたら null */ }
  return null;
}

export function loadDecks(): Deck[] {
  try {
    const main = parseDecks(localStorage.getItem(DECKS_KEY));
    if (main) return main;
    const backup = parseDecks(localStorage.getItem(DECKS_BACKUP_KEY));
    if (backup) return backup;
  } catch { /* 保存できない環境は無視 */ }
  return [];
}

export function storeDecks(decks: Deck[]): void {
  const s = JSON.stringify(decks);
  try { localStorage.setItem(DECKS_KEY, s); } catch { /* 無視 */ }
  try { localStorage.setItem(DECKS_BACKUP_KEY, s); } catch { /* 無視 */ }
}
