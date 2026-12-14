import fs from "node:fs";
import path from "node:path";
import { preload } from "react-dom";
import type { Metadata } from "next";
import Gacha from "@/components/Gacha";
import type { VTuber } from "@/lib/types";
import { DATA_BASE } from "@/lib/data";

type Props = { searchParams: { id?: string } };

// ?id=xxx のときだけ、そのVtuberの名前をOGPに載せる
// データは画面と同じくGitHubの最新ファイルを読む(デプロイ同梱のコピーは古いままになるため)。
// 取れなかった時だけ同梱コピーに落とす。
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  if (!searchParams.id) return {};
  try {
    let list: VTuber[] | null = null;
    try {
      const res = await fetch(`${DATA_BASE}/vtubers.json`, { next: { revalidate: 3600 } });
      if (res.ok) list = await res.json();
    } catch { /* 同梱コピーへ */ }
    if (!list) {
      const file = path.join(process.cwd(), "public/data/vtubers.json");
      list = JSON.parse(fs.readFileSync(file, "utf-8"));
    }
    const v = list!.find((x) => x.id === searchParams.id);
    if (!v) return {};
    const title = `運命のVは「${v.name}」`;
    const desc = [
      v.group && v.group !== "Independent" ? v.group : "個人勢",
      v.subscriberCount != null ? `登録者 ${v.subscriberCount.toLocaleString("ja-JP")}人` : undefined,
      "運命のVガチャで出会いました",
    ].filter(Boolean).join(" / ");
    // シェア画像は大きめのサムネイルにする(YouTubeの画像URLは =s数字 でサイズ指定できる)
    const ogImg = v.thumbnail ? v.thumbnail.replace(/=s\d+-/, "=s800-") : "/og";
    return {
      title,
      description: desc,
      openGraph: {
        title, description: desc, type: "website",
        images: [{ url: ogImg, alt: v.name }],
      },
      twitter: { card: "summary_large_image", title, description: desc, images: [ogImg] },
    };
  } catch {
    return {};
  }
}

export default function Page({ searchParams }: Props) {
  // データのダウンロードを、画面の準備と並行して早く始める(ガチャが回せるようになるまでの短縮)
  preload(`${DATA_BASE}/meta.json`, { as: "fetch", crossOrigin: "anonymous" });
  preload(`${DATA_BASE}/vtubers.json`, { as: "fetch", crossOrigin: "anonymous" });
  return <Gacha initialId={searchParams.id} />;
}
