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
  language?: string[];
  isActive?: boolean;
  tags?: string[];
  sources?: string[]; // どのソースから取れたか(デバッグ用)
};
