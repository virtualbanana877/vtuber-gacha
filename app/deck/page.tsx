import fs from "node:fs";
import path from "node:path";
import type { Metadata} from "next";
import Link from "next/link";
import type { VTuber} from "@/lib/types";
import { channelUrlOf} from "@/lib/types";
import SiteHeader from "@/components/SiteHeader";

// デッキ共有の受け皿ページ。Xに貼られたURLを開くと、デッキの中身が見える。
// og:image は /og/deck の生成画像(メンバーを並べたカード画像)を指す。
type SP = { m?: string; n?: string};

function loadList(): VTuber[] {
try {
return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data/vtubers.json"), "utf-8")) as VTuber[];
} catch {
return [];
}
}

function membersOf(sp: SP): { name: string; members: VTuber[]} {
const ids = (sp.m?? "").split(",").filter(Boolean).slice(0, 12);
const byId = new Map(loadList().map((v) => [v.id, v]));
return {
name: (sp.n?? "デッキ").slice(0, 40),
members: ids.map((id) => byId.get(id)).filter(Boolean) as VTuber[],
};
}

export async function generateMetadata({ searchParams}: { searchParams: Promise<SP>}): Promise<Metadata> {
const sp = await searchParams;
const { name, members} = membersOf(sp);
const q = new URLSearchParams({ m: (sp.m?? "").slice(0, 400), n: name});
const title = `デッキ編成 | 運命のVガチャ`;
const description = members.length
? `メンバー: ${members.map((v) => v.name).join(" / ")}`
: "回すたび、知らないVに出会える。運命のVガチャのデッキ編成です。";
return {
title,
description,
openGraph: { title, description, images: [{ url: `/og/deck?${q.toString()}`, width: 1200, height: 630}]},
twitter: { card: "summary_large_image", title, description, images: [`/og/deck?${q.toString()}`]},
};
}

export default async function DeckPage({ searchParams}: { searchParams: Promise<SP>}) {
const sp = await searchParams;
const { name, members} = membersOf(sp);
return (
<main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-12 md:max-w-3xl">
<SiteHeader />
<p className="mt-8 text-center text-xs tracking-[0.3em] text-cyan-glow">運命のVガチャ ・ デッキ</p>
<h1 className="mt-2 text-center text-2xl font-black">{name}</h1>

{members.length? (
<div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
{members.map((v) => (
<a key={v.id} href={channelUrlOf(v)} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#10101a]">
<div className="flex aspect-square items-center justify-center overflow-hidden bg-[#1b1b28]">
{v.thumbnail? (
// eslint-disable-next-line @next/next/no-img-element
<img src={v.thumbnail} alt={v.name} referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-cover" />
): (
<span className="px-2 text-center text-[10px] text-[#5a5a6e]">{v.name}</span>
)}
</div>
<div className="p-2">
<p className="line-clamp-2 break-words text-xs font-bold leading-tight">{v.name}</p>
<p className="mt-1 truncate text-[10px] text-[#9a9aae]">{v.group && v.group!== "Independent"? v.group: "個人勢"}</p>
</div>
</a>
))}
</div>
): (
<p className="mt-6 text-center text-sm text-[#b4b4c6]">このデッキのメンバーは見つかりませんでした。</p>
)}

<Link prefetch={false} href="/" className="mt-8 flex min-h-[54px] items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-glow to-pink-glow text-base font-black text-ink">
自分もガチャを回す
</Link>
<Link prefetch={false} href="/collection" className="mt-3 flex min-h-[44px] items-center justify-center text-sm text-[#9a9aae] underline">
図鑑でデッキを作る
</Link>
</main>
);
}
