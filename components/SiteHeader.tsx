"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LangSwitch, useLang } from "./LangProvider";

// 全ページ共通ヘッダー: ロゴ、常駐ナビ(ガチャ/調べる/図鑑/実績)、言語切替。
// 右端には children でページ固有のボタン(トップの音量ボタンなど)を差し込める。
export default function SiteHeader({ children, hideNav }: { children?: ReactNode; hideNav?: boolean }) {
  const { t } = useLang();
  const pathname = usePathname();

  const links = [
    { href: "/", label: t.navGacha },
    { href: "/vtubers", label: t.navSearch },
    { href: "/collection", label: t.zukan },
    { href: "/goals", label: t.navGoals },
  ];

  return (
    <header className="w-full">
      <div className="flex w-full items-center justify-between gap-2">
        <Link href="/" className="logo-grad shrink-0 text-xs font-bold tracking-[.18em]" style={{ fontFamily: "var(--font-grotesk)" }}>
          UNMEI V GACHA
        </Link>
        <div className="flex items-center gap-2">
          {children}
          <LangSwitch />
        </div>
      </div>
{!hideNav && (
      <nav className="mt-3 flex gap-1" aria-label="運命のVガチャ">
        {links.map((l) => {
          const active = pathname === l.href;
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-[36px] flex-1 items-center justify-center rounded-full px-2.5 text-xs min-[420px]:text-sm ${
                active ? "bg-white/10 font-bold text-white" : "text-[#9a9aae]"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
      )}
    </header>
  );
}
