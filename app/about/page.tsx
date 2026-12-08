import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";

export const metadata = { title: "出典・免責・プライバシー | 運命のVガチャ" };

function readMeta(): { generatedAt: string; count: number } | null {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data/meta.json"), "utf-8"));
  } catch {
    return null;
  }
}

const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" };

export default function About() {
  const m = readMeta();
  const date = m ? new Date(m.generatedAt).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" }) : null;
  return (
    <main className="mx-auto w-full max-w-[560px] px-6 py-12 text-sm leading-7">
      <SiteHeader hideNav />
      <h1 className="mt-8 text-2xl font-black">出典・免責・プライバシー</h1>
      <p className="mt-3"><Link href="/" className="underline">← ガチャに戻る</Link></p>
      <p className="mt-4">このアプリは、インターネットで公開されている情報を、YouTubeやTwitchの公式APIなどの正規の方法で集めて作った、個人運営のサイトです。現在、広告や課金はありません。</p>

      <h2 className="mt-8 text-lg font-bold">データの出典</h2>
      <ul className="mt-2 list-disc pl-5">
        <li>vdb(vdb.vtbs.moe)</li>
        <li>Holodex(holodex.net)</li>
        <li>Taiwan VTuber Tracking Data(TaiwanVtuberData)</li>
        <li>YouTube Data API(YouTube API Services)</li>
        <li>Twitch API(探索で見つけたTwitchのVの、アイコン画像とフォロワー数)</li>
        <li>VTuber 1B Elements: Live Chat Statistics(Kaggle で公開されているデータセット、作成者: uetchy)</li>
        <li>利用者からの投稿(「いないVを教える」から寄せられたチャンネル情報)</li>
        <li>ピクシブ百科事典(実績のカップリング/グループの組み合わせ定義)</li>
      </ul>
      <p className="mt-3">名前、事務所、言語、登録者数、サムネイルなどは、これらの公開情報を自動で集めて統合したもので、項目によって取得元が異なります。リンク先は各Vの公式チャンネル(YouTube / Twitch)です。サムネイル画像の権利は、各チャンネルの運営者に帰属します。</p>
      <p className="mt-3">{date ? `データの取得日は ${date} です(${m!.count.toLocaleString("ja-JP")}人)。登録者数などは、この日時点のものです。` : "登録者数などは、データを取得した時点のものです。"}</p>

      <h2 className="mt-8 text-lg font-bold">免責</h2>
      <p className="mt-2">このアプリは、配信者本人、所属事務所、YouTube、Twitchとは関係のないファンサイトです。自動で集めた情報のため、誤りや古い情報を含むことがあります。引退、活動休止、チャンネルの削除が反映されていない場合があります。国の情報には、言語や名前などからの推定も含まれます。利用者からの投稿は自動判定のみで確認しているため、誤って掲載されることもあります。</p>

      <h2 className="mt-8 text-lg font-bold">YouTubeの利用規約</h2>
      <p className="mt-2">
        このアプリはYouTube API Servicesを利用して取得した情報を含みます。このアプリを利用することで、
        <a href="https://www.youtube.com/t/terms" {...ext}>YouTube利用規約</a>に拘束されることに同意したものとみなします。YouTubeはGoogle LLCの商標です。
      </p>

      <h2 className="mt-8 text-lg font-bold">プライバシー</h2>
      <p className="mt-2">
        このアプリは、図鑑(引いたVの記録)、実績の達成状況、絞り込みの条件、言語と国の選択を、あなたの端末のブラウザ(localStorage)に保存します。サーバーには送信しません。アカウント登録や、個人情報の入力はありません。
      </p>
      <p className="mt-2">
        「いないVを教える」から投稿された場合は、対象チャンネルの公開情報(チャンネル名、アイコン、登録者数など)が、このアプリのデータとしてGitHubリポジトリに公開の形で保存されます。投稿時に入力するのはチャンネルのURLだけで、メールアドレスなどの個人情報は集めていません。YouTube API Servicesを利用していますので、
        <a href="https://policies.google.com/privacy" {...ext}>Googleのプライバシーポリシー</a>もご確認ください。
      </p>

      <h2 className="mt-8 text-lg font-bold">掲載の修正・削除について</h2>
      <p className="mt-2">掲載内容の削除をご希望の方は、<Link href="/remove" className="underline">削除依頼フォーム</Link>からご依頼ください。運営が内容を確認してから削除します。</p>

      <p className="mt-8"><Link href="/" className="underline">ガチャに戻る</Link></p>
    </main>
  );
}
