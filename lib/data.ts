// 2026-12-10: Pro化で復旧。溜まっていたコード変更を本番に出すための再デプロイトリガー。
// 本データの読み込み先。
// サイトの表示データは、デプロイに同梱されたコピーではなく GitHub 上の最新ファイルを直接読む。
// こうすると、データ更新のたびにデプロイが走らなくて済む(Vercelの無料枠・1日100デプロイに当たらない)。
// GitHub側が取れなかったときだけ、同梱コピーにフォールバックする。
export const DATA_BASE = "https://raw.githubusercontent.com/virtualbanana877/vtuber-gacha/main/public/data";

export async function fetchData<T = unknown>(name: "vtubers.json" | "meta.json"): Promise<T> {
  try {
    const r = await fetch(`${DATA_BASE}/${name}`);
    if (!r.ok) throw new Error(`data fetch ${r.status}`);
    return (await r.json()) as T;
  } catch {
    const r = await fetch(`/data/${name}`);
    return (await r.json()) as T;
  }
}
