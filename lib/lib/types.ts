export type VTuber = {
  id: string;
  name: string;
  nameEn?: string;
  nameJp?: string;
  channelId?: string; // 旧データ用。現在は id がチャンネルID
  channelUrl?: string; // 現在のデータには含まれない(IDから channelUrlOf で復元する)。旧データ互換用
  thumbnail: string; // 空文字ならシルエット表示
  subscriberCount?: number;
  videoCount?: number;
  group?: string;
  country?: string; // ISO 3166-1 alpha-2 (JP, TW, US…)。不明なら無し
  language?: string[];
  isActive?: boolean;
  platform?: "twitch" | "bilibili"; // 無ければ YouTube。Twitch / bilibili のみで活動する人用
  tags?: string[];
  sources?: string[]; // どのソースから取れたか(デバッグ用、現在のデータには含まれない)
};

// 小さく表示する場所用に、YouTubeのアイコン画像を小さいサイズで取り直す(URLの =s数字 を差し替えるだけ)。
// データに入っているのは 800px で、小さな表示でも大きな画像を落としてしまうため。
export function thumbSm(url: string, size = 96): string {
  return url.replace(/=s\d+/, `=s${size}`);
}

// チャンネルのURLは id から決まるので、データには持たせずここで組み立てる
export function channelUrlOf(v: { id: string; platform?: string; channelUrl?: string }): string {
  if (v.channelUrl) return v.channelUrl;
  if (v.platform === "twitch") return `https://www.twitch.tv/${v.id.replace(/^tw:/, "")}`;
  if (v.platform === "bilibili") return `https://space.bilibili.com/${v.id.replace(/^bili:/, "")}`;
  return `https://www.youtube.com/channel/${v.id}`;
}
