import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { loadLatestMeta } from "@/lib/serverData";

export const metadata = { title: "出典・免責・プライバシー | 運命のVガチャ" };



const ext = { target: "_blank", rel: "noopener noreferrer", className: "underline" };

export default async function About() {
  const m = await loadLatestMeta();
  const date = m ? new Date(m.generatedAt).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" }) : null;
  return (
    <main className="mx-auto w-full max-w-[560px] px-6 py-12 text-sm leading-7">
      <SiteHeader hideNav />
      <h1 className="mt-8 text-2xl font-black">出典・免責・プライバシー</h1>
      <p className="mt-3"><Link prefetch={false} href="/" className="underline">← ガチャに戻る</Link></p>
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
      <p className="mt-3">名前、事務所、言語、登録者数、サムネイルなどは、これらの公開情報を自動で集めて統合したもので、項目によって取得元が異なります。リンク先は各Vの公式チャンネル(YouTube / Twitch)です。サムネイル画像の権利は、配信者ご本人、絵師の方など、それぞれの権利者に帰属します。</p>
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

      <h2 className="mt-8 text-lg font-bold">掲載方針</h2>
      <p className="mt-2">このサイトは、知らないVに出会うためのサイトです。データは、YouTube・Twitchの公式で用意されたAPIを用いた、正規の方法で取得し、公開情報を表示しています。これらは、公開されている情報を他のサービスからも利用できるように提供されているものです。画像やモデルの権利は、配信者ご本人、絵師(イラストレーター)の方、所属事務所など、それぞれの権利者に帰属します。</p>
      <p className="mt-2">掲載を希望されない場合や、内容の修正をご希望の場合は、配信者ご本人に限らず、絵師の方、所属事務所など関係者の方からのご依頼も受け付けています。下記の削除依頼フォーム、または修正依頼フォームからご連絡ください。運営が確認のうえ、掲載を取り下げたり、内容を修正したりします。</p>

      <h2 className="mt-8 text-lg font-bold">掲載の修正・削除について</h2>
      <p className="mt-2">掲載内容の削除をご希望の方は、<Link prefetch={false} href="/remove" className="underline">削除依頼フォーム</Link>からご依頼ください。ご本人、絵師の方、所属事務所など関係者の方からのご依頼を受け付けています。運営が内容を確認してから削除します。</p>
      <p className="mt-2">事務所名や名前の表記の修正をご希望の方は、<Link prefetch={false} href="/correct" className="underline">修正依頼フォーム</Link>からご依頼ください。ご本人、所属事務所など関係者の方からのご依頼を受け付けています。運営が内容を確認してから反映します。</p>

      <p className="mt-8"><Link prefetch={false} href="/" className="underline">ガチャに戻る</Link></p>
    </main>
  );
}
