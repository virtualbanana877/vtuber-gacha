import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

// シェア用画像: A案の artwork(public/og-base.png) の上に、その時点の登録人数のピルを重ねて生成する。
// 人数は public/data/meta.json(データ更新のたびに再生成される)から読むので、増えたら自動で追随する。
// フォント取得や土台画像の読み込みに失敗したら、静止画(public/og-default.png)に逃がす。
const CHARS = "Vガチャ運命の回すたび、知らないに出会える登録人以上0123456789,GACHAUNMEI";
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

let baseCache: string | null = null;
function loadBase(): string | null {
  if (baseCache) return baseCache;
  try {
    const buf = fs.readFileSync(path.join(process.cwd(), "public/og-base.png"));
    baseCache = `data:image/png;base64,${buf.toString("base64")}`;
    return baseCache;
  } catch {
    return null;
  }
}

export async function GET(req: Request) {
  try {
    let count = 0;
    try {
      const meta = JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data/meta.json"), "utf-8"));
      count = meta.count ?? 0;
    } catch { /* 人数が読めないときはピルを出さない */ }
    const font = await loadFont();
    const base = loadBase();
    if (!font || !base) throw new Error("assets unavailable");

    return new ImageResponse(
      (
        <div style={{ width: "1200px", height: "630px", display: "flex", position: "relative", fontFamily: "NotoSansJP" }}>
          <img src={base} width={1200} height={630} style={{ position: "absolute", top: 0, left: 0 }} />
          {count > 0 && (
            <div
              style={{
                position: "absolute",
                left: "537px",
                top: "424px",
                display: "flex",
                border: "3px solid rgba(95,242,255,0.9)",
                borderRadius: "999px",
                padding: "9px 26px",
                background: "rgba(6,10,22,0.55)",
              }}
            >
              <span style={{ fontSize: "31px", fontWeight: 700, color: "#5ff2ff" }}>{`登録V ${count.toLocaleString("ja-JP")}人`}</span>
            </div>
          )}
        </div>
      ),
      {
        width: 1200,
        height: 630,
        fonts: [{ name: "NotoSansJP", data: font, weight: 700, style: "normal" }],
        headers: { "Cache-Control": "public, max-age=0, s-maxage=86400" },
      }
    );
  } catch {
    // 生成に失敗したら、静止画の方へ逃がす
    return Response.redirect(new URL("/og-default.png", req.url), 302);
  }
}
