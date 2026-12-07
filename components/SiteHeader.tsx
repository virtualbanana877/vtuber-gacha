"use client";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { fmt } from "@/lib/i18n";
import { loadPoints } from "@/lib/points";
import { LangSwitch, useLang } from "./LangProvider";

// 全ページ共通ヘッダー: ロゴ、常駐ナビ(ガチャ/調べる/図鑑/実績)、ポイント残高、言語切替。
// 右端には children でページ固有のボタン(トップの音量ボタンなど)を差し込める。
export default function SiteHeader({ children }: { children?: ReactNode }) {
  const { t } = useLang();
  const pathname = usePathname();
  const [pts, setPts] = useState<number | null>(null);

  useEffect(() => {
    const read = () => setPts(loadPoints().balance);
    read();
    // ポイントが増減したら(lib/points.ts の保存時に飛ぶ通知)、ページ遷移・タブ復帰時にも読み直す
    window.addEventListener("vg-points", read);
    window.addEventListener("focus", read);
    return () => {
      window.removeEventListener("vg-points", read);
      window.removeEventListener("focus", read);
    };
  }, [pathname]);

  const links = [
    { href: "/", label: t.navGacha },
    { href: "/vtubers", label: t.navSearch },
    { href: "/collection", label: t.zukan },
    { href: "/goals", label: t.navGoals },
  ];

  return (
    <header className="w-full">
      <div className="flex w-full items-center justify-between gap-2">
        <Link href="/" className="logo-grad shrink-0 text-xs font-bold tracking-[.3em]" style={{ fontFamily: "var(--font-grotesk)" }}>
          V GACHA
        </Link>
        <div className="flex items-center gap-2">
          {pts !== null && (
            <Link href="/goals" className="whitespace-nowrap text-xs text-[#9a9aae]" aria-label={t.ptsLabel}>
              <span className="hidden min-[420px]:inline">{t.ptsLabel}: </span>
              <span className="font-black text-white">{fmt(t.pts, { n: pts })}</span>
            </Link>
          )}
          {children}
          <LangSwitch />
        </div>
      </div>
      <nav className="mt-3 flex gap-1" aria-label="V GACHA">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[36px] items-center rounded-full px-2.5 text-xs min-[420px]:px-3.5 min-[420px]:text-sm ${
                active ? "bg-white/10 font-bold text-white" : "text-[#9a9aae]"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
