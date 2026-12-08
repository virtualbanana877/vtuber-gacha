import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";
import type { VTuber } from "@/lib/types";

export const runtime = "nodejs";

// デッキ共有用の画像: メンバーのアイコンをカード状に並べた 1200x630 を生成する。
// デッキ名やメンバー名は自由文なので、サブセットではなくフォント丸ごとを読む(モジュール内でキャッシュ)。
let fontCache: Promise<{ w700: ArrayBuffer | null; w900: ArrayBuffer | null }> | null = null;
function loadFonts() {
  if (!fontCache) {
    fontCache = (async () => {
      try {
        const css = await (await fetch("https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700;900", {
          headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1; WOW64)" },
        })).text();
        const urls = [...css.matchAll(/url\((https:[^)]+)\)/g)].map((m) => m[1]);
        const [w700, w900] = await Promise.all([
          urls[0] ? fetch(urls[0]).then((r) => r.arrayBuffer()).catch(() => null) : Promise.resolve(null),
          urls[1] ? fetch(urls[1]).then((r) => r.arrayBuffer()).catch(() => null) : Promise.resolve(null),
        ]);
        return { w700, w900 };
      } catch {
        return { w700: null, w900: null };
      }
    })();
  }
  return fontCache;
}

function loadList(): VTuber[] {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data/vtubers.json"), "utf-8")) as VTuber[];
  } catch {
    return [];
  }
}

// アイコンは先に取得して埋め込む(1つ取れなくても画像全体を落とさないため)
async function toDataUri(url: string): Promise<string | null> {
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(4000) });
    if (!r.ok) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    const ct = r.headers.get("content-type") ?? "image/jpeg";
    return `data:${ct};base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const ids = (searchParams.get("m") ?? "").split(",").filter(Boolean).slice(0, 10);
  const name = (searchParams.get("n") ?? "デッキ").slice(0, 40);
  const list = loadList();
  const byId = new Map(list.map((v) => [v.id, v]));
  const members = ids.map((id) => byId.get(id)).filter(Boolean) as VTuber[];
  if (!members.length) return Response.redirect(new URL("/og", req.url), 302);

  const fonts = await loadFonts();
  if (!fonts.w700) return Response.redirect(new URL("/og-default.png", req.url), 302);
  const icons = await Promise.all(members.map((v) => (v.thumbnail ? toDataUri(v.thumbnail) : Promise.resolve(null))));

  const twoRows = members.length > 5;
  const perRow = twoRows ? Math.ceil(members.length / 2) : members.length;
  const rows: { v: VTuber; icon: string | null }[][] = [];
  members.forEach((v, i) => {
    const r = twoRows ? Math.floor(i / perRow) : 0;
    (rows[r] ??= []).push({ v, icon: icons[i] });
  });
  const cardW = twoRows ? 196 : Math.min(216, Math.floor(1120 / members.length) - 16);
  const imgSize = cardW - 24;

  return new ImageResponse(
    (
      <div style={{ width: "1200px", height: "630px", display: "flex", flexDirection: "column", alignItems: "center", background: "#07070f", backgroundImage: "linear-gradient(135deg, #0a0a18 0%, #101024 55%, #160a20 100%)", fontFamily: "NotoSansJP", padding: "34px 40px 26px" }}>
        <div style={{ display: "flex", fontSize: "21px", letterSpacing: "6px", color: "#5ff2ff" }}>運命のVガチャ ・ デッキ</div>
        <div style={{ display: "flex", fontSize: name.length > 18 ? "44px" : "56px", fontWeight: 900, color: "#ffffff", marginTop: "16px", lineHeight: 1.3, maxWidth: "1120px" }}>{name}</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexGrow: 1, gap: twoRows ? "14px" : "0px" }}>
          {rows.map((row, ri) => (
            <div key={ri} style={{ display: "flex", gap: "16px", justifyContent: "center" }}>
              {row.map(({ v, icon }) => (
                <div key={v.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: `${cardW}px`, background: "rgba(255,255,255,0.05)", border: "1px solid #2c2c44", borderRadius: "18px", padding: "12px 8px 10px" }}>
                  {icon ? (
                    <img src={icon} width={imgSize} height={imgSize} style={{ borderRadius: "14px", objectFit: "cover" }} />
                  ) : (
                    <div style={{ display: "flex", width: `${imgSize}px`, height: `${imgSize}px`, borderRadius: "14px", background: "#26263a", alignItems: "center", justifyContent: "center", fontSize: "34px", color: "#9a9aae" }}>{v.name.slice(0, 1)}</div>
                  )}
                  <div style={{ display: "flex", fontSize: twoRows ? "17px" : "19px", fontWeight: 700, color: "#e8e8f2", marginTop: "8px", maxWidth: `${cardW - 12}px` }}>{v.name.length > 12 ? `${v.name.slice(0, 12)}…` : v.name}</div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: "19px", letterSpacing: "5px", color: "#8c8c9e" }}>UNMEI V GACHA</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "NotoSansJP", data: fonts.w700, weight: 700, style: "normal" },
        ...(fonts.w900 ? [{ name: "NotoSansJP", data: fonts.w900, weight: 900 as const, style: "normal" as const }] : []),
      ],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    }
  );
}
