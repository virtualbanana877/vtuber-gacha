import fs from "node:fs";
import path from "node:path";
import { DATA_BASE } from "@/lib/data";
import type { VTuber } from "@/lib/types";

// サーバー側で登録データを読むときは、画面と同じくGitHubの最新ファイルを読む。
// デプロイに同梱された public/data のコピーは、データ更新のデプロイが止まる作りのため古いままになる。
// 取れなかった時だけ同梱コピーに落とす。1時間キャッシュするので通信は増えない。

async function fetchLatest<T>(file: string): Promise<T | null> {
  try {
    const res = await fetch(`${DATA_BASE}/${file}`, { next: { revalidate: 3600 } });
    if (res.ok) return (await res.json()) as T;
  } catch { /* 同梱コピーへ */ }
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data", file), "utf-8")) as T;
  } catch {
    return null;
  }
}

export async function loadLatestList(): Promise<VTuber[]> {
  return (await fetchLatest<VTuber[]>("vtubers.json")) ?? [];
}

export async function loadLatestMeta(): Promise<{ generatedAt: string; count: number } | null> {
  return fetchLatest<{ generatedAt: string; count: number }>("meta.json");
}
