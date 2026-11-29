import fs from "node:fs";
import path from "node:path";
import Link from "next/link";

export const metadata = { title: "出典・免責・プライバシー | Vtuberガチャ" };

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
    <main className="mx-auto max-w-md px-6 py-12 text-sm leading-7">
      <h1 className="text-2xl font-black">出典・免責・プライバシー</h1>
      <p className="mt-4">このアプリは非公式のファンサイトです。Vtuber本人、所属事務所、YouTubeとは関係ありません。現在、広告や課金はありません。</p>

      <h2 className="mt-8 text-lg font-bold">データの出典</h2>
      <ul className="mt-2 list-disc pl-5">
        <li>vdb(vdb.vtbs.moe)</li>
        <li>Holodex(holodex.net)</li>
        <li>Taiwan VTuber Tracking Data(TaiwanVtuberData)</li>
        <li>YouTube Data API(YouTube API Services)</li>
      </ul>
      <p className="mt-3">名前、事務所、言語、登録者数、サムネイルなどは、これらの公開情報を自動で集めて統合したもので、項目によって取得元が異なります。リンク先は各Vtuberの公式YouTubeチャンネルです。</p>
      <p className="mt-3">{date ? `データの取得日は ${date} です(${m!.count.toLocaleString("ja-JP")}人)。登録者数などは、この日時点のものです。` : "登録者数などは、データを取得した時点のものです。"}</p>

      <h2 className="mt-8 text-lg font-bold">免責</h2>
      <p className="mt-2">自動で集めた情報のため、誤りや古い情報を含むことがあります。引退、活動休止、チャンネルの削除が反映されていない場合があります。</p>

      <h2 className="mt-8 text-lg font-bold">YouTubeの利用規約</h2>
      <p className="mt-2">
        このアプリはYouTube API Servicesを利用して取得した情報を含みます。このアプリを利用することで、
        <a href="https://www.youtube.com/t/terms" {...ext}>YouTube利用規約</a>に拘束されることに同意したものとみなします。YouTubeはGoogle LLCの商標です。
      </p>

      <h2 className="mt-8 text-lg font-bold">プライバシー</h2>
      <p className="mt-2">
        このアプリは、結果の履歴(最大20件)と絞り込みの条件を、あなたの端末のブラウザ(localStorage)に保存します。サーバーには送信しません。アカウント登録や、個人情報の入力はありません。YouTube API Servicesを利用していますので、
        <a href="https://policies.google.com/privacy" {...ext}>Googleのプライバシーポリシー</a>もご確認ください。
      </p>

      <h2 className="mt-8 text-lg font-bold">掲載の修正・削除について</h2>
      <p className="mt-2">掲載内容の修正や削除をご希望の方は、X(@VirtualBa7)までご連絡ください。</p>

      <p className="mt-8"><Link href="/" className="underline">ガチャに戻る</Link></p>
    </main>
  );
}
