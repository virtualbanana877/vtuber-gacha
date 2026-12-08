// デッキ編成: 図鑑(手持ち)から作った編成を端末に保存する
export const DECKS_KEY = "vg-decks";
export const DECK_MAX = 12;

export type Deck = {
  id: string; // 作成日時ベースのID
  name: string;
  members: string[]; // VTuberのID(選んだ順)
  createdAt: string;
};

export function loadDecks(): Deck[] {
  try {
    const s = localStorage.getItem(DECKS_KEY);
    const parsed = s ? JSON.parse(s) : null;
    if (Array.isArray(parsed)) return parsed.filter((d) => d && typeof d.name === "string" && Array.isArray(d.members)) as Deck[];
  } catch { /* 保存できない環境は無視 */ }
  return [];
}

export function storeDecks(decks: Deck[]): void {
  try { localStorage.setItem(DECKS_KEY, JSON.stringify(decks)); } catch { /* 無視 */ }
}
