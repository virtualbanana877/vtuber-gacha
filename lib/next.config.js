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
    ];
  },
};
