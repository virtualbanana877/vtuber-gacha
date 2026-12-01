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
    return {
      title,
      openGraph: { title, description: "Vtuberガチャで出会いました", images: v.thumbnail ? [v.thumbnail] : [] },
      twitter: { card: "summary_large_image", title },
    };
  } catch {
    return {};
  }
}

export default function Page({ searchParams }: Props) {
  return <Gacha initialId={searchParams.id} />;
}
