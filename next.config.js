/** @type {import("next").NextConfig} */
module.exports = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        // 登録データは1日1回の更新なので、ブラウザに1時間キャッシュ+古いデータを使いながら裏で更新する。
        // 2回目以降のアクセスで、データのダウンロード待ちがほぼ無くなる。
        source: "/data/:file",
        headers: [{ key: "Cache-Control", value: "public, max-age=3600, stale-while-revalidate=86400" }],
      },
      {
        // 共有用画像とfaviconは中身がほぼ変わらないので、長くキャッシュして再取得のリクエスト自体を減らす。
        // (2026-12-10: Edge Requests超過でサイトが停止した対策)
        source: "/:file(og-default.png|og-base.png|favicon.ico)",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400" }],
      },
      {
        // デッキ共有ページは中身がURLのパラメータだけで決まるので、同じURLはCDNに1時間キャッシュして
        // ページ生成の関数実行を繰り返さない。(2026-12-10: リクエスト削減)
        source: "/deck",
        headers: [{ key: "Cache-Control", value: "public, s-maxage=3600, stale-while-revalidate=86400" }],
      },
    ];
  },
};
