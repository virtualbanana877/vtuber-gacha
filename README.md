# Vtuberガチャ(非公式)

演出は「カプセルが割れる」、結果は「ホロカード」(全員UR)。現在はダミー12人のデータで動きます。

## セットアップ
```
npm install
npm run dev   # http://localhost:3000
```

## データの更新
```
HOLODEX_API_KEY=xxxx npm run data
```
vdb / Holodex / VTuber 1B / Taiwan VTuber Tracking Data を、YouTubeチャンネルID(UC…)で突き合わせて `public/data/vtubers.json` を作ります。1つのソースが失敗しても残りで続行し、最後に件数とソース別の内訳を表示します。

- Holodex APIキー: holodex.net にログインし、アカウント設定から無料で発行できます。
- VTuber 1B: Kaggle の「VTuber 1B Elements」から `channels.csv` をダウンロードし、`scripts/sources/channels.csv` に置くと取り込まれます。無ければスキップします。
- 優先順位: 名前・事務所は Holodex > vdb > 1B、サムネは Holodex > 1B、登録者数は Holodex > Taiwan > 1B。
- 言語はHolodexの値を優先し、無いものは名前の表記言語などからの推定です。
- 手動で直したい場合は `scripts/overrides.json` に `{ "<channelId>": { "group": "...", "isActive": false } }` と書きます。

## デプロイ(Vercel)
GitHubにpushしてVercelでImportするだけです。環境変数 `NEXT_PUBLIC_SITE_URL` に公開URLを設定するとOGPのURLが正しくなります。

## 出典と免責
このアプリは非公式です。データの出典と免責は、データ取得の実装時にここと `/about` に記載します。
