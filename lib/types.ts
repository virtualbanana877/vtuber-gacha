export type VTuber = {
  id: string;
  name: string;
  nameEn?: string;
  nameJp?: string;
  channelId?: string; // 旧データ用。現在は id がチャンネルID
  channelUrl: string;
  thumbnail: string; // 空文字ならシルエット表示
  subscriberCount?: number;
  videoCount?: number;
  group?: string;
  country?: string; // ISO 3166-1 alpha-2 (JP, TW, US…)。不明なら無し
  language?: string[];
  isActive?: boolean;
  platform?: "twitch" | "bilibili"; // 無ければ YouTube。Twitch / bilibili のみで活動する人用
  tags?: string[];
  sources?: string[]; // どのソースから取れたか(デバッグ用)
};
