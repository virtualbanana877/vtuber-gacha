import Link from "next/link";

export const metadata = { title: "出典・免責 | Vtuberガチャ" };

export default function About() {
  return (
    <main className="mx-auto max-w-md px-6 py-12 text-sm leading-7">
      <h1 className="text-2xl font-black">出典・免責</h1>
      <p className="mt-4">このアプリは非公式です。Vtuber本人、所属事務所、YouTubeとは関係ありません。</p>
      <p className="mt-3">いま表示しているデータはダミーです。公開時は、データの出典(vdb.vtbs.moe など)をここに明記します。</p>
      <p className="mt-3">リンク先は各Vtuberの公式YouTubeチャンネルのみを扱います。掲載の修正や削除の依頼は、公開時に連絡先をここに載せます。</p>
      <p className="mt-6"><Link href="/" className="underline">ガチャに戻る</Link></p>
    </main>
  );
}
