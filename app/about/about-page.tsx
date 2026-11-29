import Link from "next/link";

export const metadata = { title: "出典・免責 | Vtuberガチャ" };

export default function About() {
  return (
    <main className="mx-auto max-w-md px-6 py-12 text-sm leading-7">
      <h1 className="text-2xl font-black">出典・免責</h1>
      <p className="mt-4">このアプリは非公式です。Vtuber本人、所属事務所、YouTubeとは関係ありません。</p>

      <h2 className="mt-8 text-lg font-bold">データの出典</h2>
      <ul className="mt-2 list-disc pl-5">
        <li>vdb(vdb.vtbs.moe)</li>
        <li>Holodex(holodex.net)</li>
        <li>Taiwan VTuber Tracking Data(TaiwanVtuberData)</li>
      </ul>
      <p className="mt-3">登録者数やサムネイルなどは取得した時点のもので、現在の情報と異なる場合があります。リンク先は各Vtuberの公式YouTubeチャンネルのみです。</p>

      <h2 className="mt-8 text-lg font-bold">掲載の修正・削除について</h2>
      <p className="mt-2">掲載内容の修正や削除をご希望の方は、X(@VirtualBa7)までご連絡ください。</p>

      <p className="mt-8"><Link href="/" className="underline">ガチャに戻る</Link></p>
    </main>
  );
}
