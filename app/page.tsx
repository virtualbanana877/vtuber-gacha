import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Gacha from "@/components/Gacha";
import type { VTuber } from "@/lib/types";

type Props = { searchParams: { id?: string } };

// ?id=xxx のときだけ、そのVtuberの名前をOGPに載せる
export function generateMetadata({ searchParams }: Props): Metadata {
  if (!searchParams.id) return {};
  try {
    const file = path.join(process.cwd(), "public/data/vtubers.json");
    const list: VTuber[] = JSON.parse(fs.readFileSync(file, "utf-8"));
    const v = list.find((x) => x.id === searchParams.id);
    if (!v) return {};
    const title = `運命のVtuberは「${v.name}」`;
    const desc = [
      v.group && v.group !== "Independent" ? v.group : "個人勢",
      v.subscriberCount != null ? `登録者 ${v.subscriberCount.toLocaleString("ja-JP")}人` : undefined,
      "Vtuberガチャで出会いました",
    ].filter(Boolean).join(" / ");
    // シェア画像は大きめのサムネイルにする(YouTubeの画像URLは =s数字 でサイズ指定できる)
    const ogImg = v.thumbnail ? v.thumbnail.replace(/=s\d+-/, "=s800-") : "/og-default.png";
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
  return <Gacha initialId={searchParams.id} />;
}
