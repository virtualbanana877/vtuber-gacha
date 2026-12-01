import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New, Space_Grotesk } from "next/font/google";
import "./globals.css";
import LangProvider from "@/components/LangProvider";

const zen = Zen_Kaku_Gothic_New({ weight: ["500", "900"], preload: false, variable: "--font-zen", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://vtuber-gacha-gamma.vercel.app"),
  title: "Vtuberガチャ",
  description: "ランダムで運命のVtuberに出会える非公式ガチャ",
  openGraph: {
    title: "Vtuberガチャ",
    description: "回すたび、知らないVtuberに出会えるガチャ",
    type: "website",
    images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "Vtuberガチャ" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vtuberガチャ",
    description: "回すたび、知らないVtuberに出会えるガチャ",
    images: ["/og-default.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={`${zen.variable} ${grotesk.variable}`}>
      <body><LangProvider>{children}</LangProvider></body>
    </html>
  );
}
