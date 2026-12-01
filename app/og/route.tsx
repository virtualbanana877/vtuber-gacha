import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

// シェア用画像を、その時点の登録人数で自動生成する(静止画だと人数が古くなるため)
// 日本語フォントは、使う文字だけに絞ったものを Google Fonts から取る(失敗したら静止画に逃がす)
const CHARS = "VTuberガチャ回すたび、知らないに出会える登録人以上0123456789,";
let fontCache: Promise<ArrayBuffer | null> | null = null;
function loadFont(): Promise<ArrayBuffer | null> {
  if (!fontCache) {
    fontCache = (async () => {
      try {
        const css = await (await fetch(
          `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700;900&text=${encodeURIComponent(CHARS)}`,
          { headers: { "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/534.36" } }
        )).text();
        const url = css.match(/url\((https:[^)]+)\)/)?.[1];
        if (!url) return null;
        return await (await fetch(url)).arrayBuffer();
      } catch {
        return null;
      }
    })();
  }
  return fontCache;
}

export async function GET(req: Request) {
  try {
    let count = 0;
    try {
      const meta = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data/meta.json"), "utf-8"));
      count = meta.count ?? 0;
    } catch { /* 人数が読めないときは 0 のまま(ピルを出さない) */ }
    const font = await loadFont();
    if (!font) throw new Error("font unavailable");

    return new ImageResponse(
      (
        <div style={{ width: "1200px", height: "630px", display: "flex", alignItems: "center", background: "linear-gradient(135deg, #0a0a14 0%, #12121f 100%)", color: "#fff", fontFamily: "NotoSansJP" }}>
          <div style={{ display: "flex", position: "relative", marginLeft: "118px" }}>
            <div style={{ width: "336px", height: "336px", borderRadius: "50%", border: "7px solid #fff", background: "linear-gradient(163deg, #40e0f5 0%, #40e0f5 42%, #ffffff 42%, #ffffff 58%, #f540b2 58%, #f540b2 100%)", display: "flex" }} />
            <div style={{ position: "absolute", top: "42px", left: "58px", width: "86px", height: "86px", borderRadius: "50%", background: "rgba(255,255,255,0.35)", display: "flex" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginLeft: "64px" }}>
            <div style={{ fontSize: "94px", fontWeight: 900, lineHeight: 1.1 }}>VTuberガチャ</div>
            <div style={{ fontSize: "40px", fontWeight: 700, color: "#e8e8f0", marginTop: "18px" }}>回すたび、知らないVTuberに</div>
            <div style={{ fontSize: "40px", fontWeight: 700, color: "#e8e8f0" }}>出会えるガチャ</div>
            {count > 0 && (
              <div style={{ display: "flex", marginTop: "30px", border: "3px solid #5ff2ff", borderRadius: "999px", padding: "8px 26px", alignSelf: "flex-start" }}>
                <span style={{ fontSize: "33px", fontWeight: 700, color: "#5ff2ff" }}>{`登録VTuber ${count.toLocaleString("ja-JP")}人`}</span>
              </div>
            )}
            <div style={{ fontSize: "23px", color: "#8c8c9e", marginTop: "44px", letterSpacing: "6px" }}>VTUBER GACHA</div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts: [{ name: "NotoSansJP", data: font, weight: 700, style: "normal" }, { name: "NotoSansJP", data: font, weight: 900, style: "normal" }],
        headers: { "Cache-Control": "public, max-age=0, s-maxage=3600" },
      }
    );
  } catch {
    // 生成に失敗したら、静止画の方へ逃がす
    return Response.redirect(new URL("/og-default.png", req.url), 302);
  }
}
