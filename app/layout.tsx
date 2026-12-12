import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New, Space_Grotesk } from "next/font/google";
import "./globals.css";
import LangProvider from "@/components/LangProvider";
import Script from "next/script";

const zen = Zen_Kaku_Gothic_New({ weight: ["500", "900"], preload: false, variable: "--font-zen", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://vtuber-gacha-gamma.vercel.app"),
  title: "運命のVガチャ",
  description: "ランダムで運命のVに出会えるガチャ",
  openGraph: {
    title: "運命のVガチャ",
    description: "回すたび、知らないVに出会えるガチャ",
    type: "website",
    images: [{ url: "/og", width: 1200, height: 630, alt: "運命のVガチャ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "運命のVガチャ",
    description: "回すたび、知らないVに出会えるガチャ",
    images: ["/og"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${zen.variable} ${grotesk.variable}`}>
      <body>
        <LangProvider>{children}</LangProvider>
        {/* Vercel Web Analytics(クッキーなし・集計のみ)。管理画面で有効化すると計測が始まる */}
        <Script defer src="/_vercel/insights/script.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
