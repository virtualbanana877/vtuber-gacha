# Vtuberガチャ(非公式)

演出は「カプセルが割れる」、結果は「ホロカード」(全員UR)。データは `public/data/vtubers.json` の実データ(約6,900人)で動きます。ダミーデータは入っていません。
引いたVtuberは端末に保存され、`/collection` の図鑑で一覧できます。

## セットアップ
```
npm install
npm run dev   # http://localhost:3000
```

## データの更新
```
HOLODEX_API_KEY=xxxx npm run data
```
国だけを補いたいときは、既存データに対して `node scripts/enrich-country.mjs` を実行します(`--online` を付けるとTaiwanデータの国籍で正確に補えます)。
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

## 国の分け方
`country` は、次の優先順位で決めています(`build-vtubers.mjs` と `enrich-country.mjs` で同じルール)。

1. **確定情報**: Taiwanデータの国籍 > YouTubeのチャンネル設定の国 > 投稿・発見時に取得したチャンネル設定の国
2. 最新動画の音声言語に地域が入っている場合(zh-TW→TW、ja→JP など。en は国が決まらないので使わない)
3. Taiwanソースに入っている人は TW と推定(国籍が分かる人は1で確定済み)
4. 言語からの推定: jp→JP / id→ID / kr→KR / th→TH / vi→VN(cn と en は国が1つに決まらないので、ここでは決めない)
5. 名前の文字からの推定: カナ→JP / ハングル→KR / 繁体字寄りの漢字→TW / 簡体字寄りの漢字→CN

それでも決まらない人は「不明」のままにします(適当に埋めない)。推定なので、間違いに気づいたら `scripts/overrides.json` に `{ "<channelId>": { "country": "XX" } }` と書けば上書きできます。
動画の言語は、毎日の自動更新(`discover-youtube.mjs`)が、国が不明な人から順に集めます(1人1ユニット+αなので、数日かかります)。

また、YouTube側で確認できて「動画が1本もない」または「チャンネルが消えている」人は、統合時に除外します(未確認の人は残します)。確認は毎日の自動更新が全員分を順に行います。

## いないVtuberの投稿(/submit)
サイトの `/submit` から、ガチャに出てこないVtuberのYouTubeチャンネルURLを誰でも投稿できます。流れはこうです。

1. 投稿されると、サーバー(`/api/submit`)がYouTube APIでチャンネルを確認します。Vtuberらしい説明がないチャンネルや、切り抜き等のチャンネルは弾きます。すでに一覧にいる人も弾きます。
2. 通った分は、リポジトリの `scripts/sources/submissions.json` に自動でコミットされます。
3. データ統合(`npm run data` / 毎日のGitHub Actions)が submissions を1つのソースとして取り込みます。投稿時にワークフローの起動も試みるので、うまくいけばその日のうちに反映されます。

使うには、Vercelの環境変数に次の3つを設定してください(詳しくは `.env.example`)。

- `YOUTUBE_API_KEY`: チャンネル確認用。GitHub Secretsに登録済みのものと同じで構いません。
- `GITHUB_REPO`: このリポジトリを `owner/repo` の形で。
- `GITHUB_TOKEN_SUBMIT`: このリポジトリ専用の fine-grained Personal Access Token。GitHubの Settings → Developer settings → Personal access tokens → Fine-grained tokens で発行し、対象リポジトリをこのリポジトリだけに絞って、Repository permissions の Contents = Read and write と Actions = Read and write を許可してください。

設定が終わるまでは、`/submit` に「まだ投稿の受け付け設定が終わっていません」と表示されます。
注意: 投稿の確認は自動判定のみで、完璧ではありません。おかしなものが入っていたら `scripts/sources/submissions.json` からその行を消せば、次の統合で消えます(他のソースにも載っている人は、そちらからは残ります)。

## 国と多言語
- 各Vtuberの `country`(JP, TW など)は、Taiwan VTuber Tracking Dataの国籍 > YouTubeのチャンネル設定の国 > 言語からの推定(日本語→JP、インドネシア語→IDなど)の順で決めます。分からないものは「不明」になります。YouTubeの国設定は任意なので、空のチャンネルも多くあります。
- サイトは日本語・英語・韓国語・繁体字中国語に対応しています。ブラウザの言語設定で初期言語が決まり、右上で切り替えられます。文言は `lib/i18n.ts` にあります。
- 初回アクセス時に「どの国のVtuberを探すか」を聞き、選んだ国は端末に保存されます。あとから「絞り込み」で変えられます。ブラウザの言語設定に国が入っている場合は、その国が最初から選ばれます。
- `/about`(出典・免責)は日本語のみです。

## たどるモード
`node scripts/discover-youtube.mjs --crawl` は、すでに集めたVtuberの「おすすめチャンネル」と公開されている登録チャンネルから、新しい候補のIDを集めます(YouTube APIの検索の枠は使いません)。1回に最大3,000チャンネルまでたどり(`--seeds=`)、たどる分のユニットは5,000までです(`--crawl-units=`)。
