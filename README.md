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
- 日本の個人勢を増やすには、先に `node scripts/discover-youtube.mjs` を実行します(`YOUTUBE_API_KEY` が必要)。見つけた候補が `scripts/sources/discovered.json` に溜まり、次の `npm run data` でマージされます。検索語は日替わりなので、数日おきに実行すると増えていきます。
- 手動で直したい場合は `scripts/overrides.json` に `{ "<channelId>": { "group": "...", "isActive": false } }` と書きます。

## デプロイ(Vercel)
GitHubにpushしてVercelでImportするだけです。環境変数 `NEXT_PUBLIC_SITE_URL` に公開URLを設定するとOGPのURLが正しくなります。

## 出典と免責
このアプリは非公式です。データの出典と免責は、データ取得の実装時にここと `/about` に記載します。

## 自動更新(GitHub Actions)
`.github/workflows/update-data.yml` が、毎日(日本時間の午後5時30分)に候補探索とデータ統合を実行し、結果をコミットします。コミットされるとVercelが自動で再公開します。

1. GitHubのリポジトリで Settings → Secrets and variables → Actions → New repository secret から、`YOUTUBE_API_KEY` と `HOLODEX_API_KEY` を登録します。
2. 手元にある `scripts/sources/discovered.json` を、リポジトリの同じ場所にアップロードします(溜めた候補を引き継ぐため)。
3. Actions タブの update-data から「Run workflow」で、手動でも試せます。

手元でも同じキーで実行する場合は、YouTube APIの1日の枠(無料は10,000ユニット)を取り合わないよう、同じ日に両方を回さないでください。

YouTube APIの無料枠は、`search.list` が1日100回まで、それ以外が1日10,000ユニットまでで、太平洋時間の0時(日本時間の午後4〜5時ごろ)にリセットされます。ワークフローをリセット直後に実行するのは、そのためです。

## 国と多言語
- 各Vtuberの `country`(JP, TW など)は、Taiwan VTuber Tracking Dataの国籍 > YouTubeのチャンネル設定の国 > 言語からの推定(日本語→JP、インドネシア語→IDなど)の順で決めます。分からないものは「不明」になります。YouTubeの国設定は任意なので、空のチャンネルも多くあります。
- サイトは日本語・英語・韓国語・繁体字中国語に対応しています。ブラウザの言語設定で初期言語が決まり、右上で切り替えられます。文言は `lib/i18n.ts` にあります。
- 初回アクセス時に「どの国のVtuberを探すか」を聞き、選んだ国は端末に保存されます。あとから「絞り込み」で変えられます。ブラウザの言語設定に国が入っている場合は、その国が最初から選ばれます。
- `/about`(出典・免責)は日本語のみです。

## たどるモード
`node scripts/discover-youtube.mjs --crawl` は、すでに集めたVtuberの「おすすめチャンネル」と公開されている登録チャンネルから、新しい候補のIDを集めます(YouTube APIの検索の枠は使いません)。1回に最大3,000チャンネルまでたどり(`--seeds=`)、たどる分のユニットは5,000までです(`--crawl-units=`)。
