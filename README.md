# Vガチャ

カプセルが割れる演出でV(VtuberやTwitchの配信者)をランダムに引き、結果はホロカードで表示するガチャです。人気によるレアリティ付けはせず、全員が同じ確率で出ます。「まだ知らないVtuberに出会う」ためのアプリです。

データは `public/data/vtubers.json` の実データ(約8,200人、毎日自動で増加)で動きます。ダミーデータは入っていません。

## ページ構成

- `/` ガチャ本体。1回引き、今日の運命のV、10連ガチャ、絞り込み(国・事務所・言語・登録者数・活動中のみ・プラットフォーム)。効果音つき(音声ファイルを使わずWeb Audioで合成、`lib/sound.ts`。右上のボタンで消音でき、設定は端末に保存される)
- `/collection` 図鑑。引いたVtuberが端末に保存され、進捗・検索・絞り込みができる
- `/goals` 実績とポイント。図鑑の実績(合計人数、事務所の半分/コンプリート、国の人数、同じ人を複数回、括り=事務所×国・両プラットフォーム同一人物・言語セット、カップリング)を達成するとポイントが自動で貯まる。ポイントで「まだ持ってないVだけ」を引ける(1回30pt / 10連250pt)。カップリング/グループ実績の組み合わせは `lib/pairs.ts` の定義リスト(ピクシブ百科事典「ホロライブのコンビ・グループタグ一覧」から `scripts/build-pairs.mjs` で生成。メンバー全員が登録データにいる組み合わせのみ採用)にあり、手動追加もできる(登録者数の階級による実績は入れていない)
- `/vtubers` 登録されている全Vtuberの検索(名前・国・事務所・プラットフォーム)。見つからなければ投稿ページへ案内
- `/submit` いないVの投稿(YouTube / Twitch のチャンネルURL)
- `/about` 出典・免責・プライバシー(日本語のみ)

サイトは日本語・英語・韓国語・繁体字中国語に対応しています。文言は `lib/i18n.ts`。

## セットアップ

```
npm install
npm run dev   # http://localhost:3000
```

## データの仕組み

複数の出典を YouTube チャンネルID(UC…)や `tw:<ログイン名>` で突き合わせて `public/data/vtubers.json` を作ります(`node scripts/build-vtubers.mjs`、または `npm run data`)。1つのソースが失敗しても残りで続行します。

出典: Holodex / vdb / Taiwan VTuber Tracking Data / VTuber 1B(Kaggle、作成者 uetchy)/ YouTube APIでの探索 / Twitch APIでの探索 / 利用者からの投稿。

- 名前・画像・登録者数は、YouTube APIから取得した正式なチャンネル名・アイコン・登録者数を優先します。全員分を対象に、未取得の人から順に集め、30日ごとに取り直します。
- VTuber 1B: Kaggle から `channels.csv` をダウンロードし、`scripts/sources/channels.csv` に置くと取り込まれます。無ければスキップします。
- Holodex APIキー: holodex.net にログインし、アカウント設定から無料で発行できます。

## プラットフォーム

- YouTube と Twitch の両方に対応しています。カードの右上にプラットフォームのバッジ(YouTube=赤、Twitch=紫)が付きます。
- YouTube と Twitch の両方で活動している人は、両方のカードが別々に登録されます(両方許容)。
- Twitch の人は、vdb 由来の人と、Twitch API の探索(`scripts/discover-twitch.mjs`)で見つけた人です。探索ではアイコン画像とフォロワー数も取得し、30日ごとに存在確認をします。Twitch には V の一覧を返す仕組みがないため、増え方は緩やかです。
- bilibili は今は入れていません(公式APIがなく、データの質が保てないため)。`INCLUDE_BILIBILI=1` を付けると vdb の bilibili のみの人も取り込む作りにはなっています。

## 国の分け方

`country` は、次の優先順位で決めています(`build-vtubers.mjs` と `enrich-country.mjs` で同じルール)。

1. **確定情報**: Taiwanデータの国籍 > YouTubeのチャンネル設定の国 > 投稿・発見時に取得したチャンネル設定の国
2. 最新動画の音声言語に地域が入っている場合(zh-TW→TW、ja→JP など。en は国が決まらないので使わない)
3. Taiwanソースに入っている人は TW と推定(国籍が分かる人は1で確定済み)
4. 言語からの推定: jp→JP / id→ID / kr→KR / th→TH / vi→VN(cn と en は国が1つに決まらないので、ここでは決めない)
5. 名前の文字からの推定: カナ→JP / ハングル→KR / 繁体字寄りの漢字→TW / 簡体字寄りの漢字→CN

それでも決まらない人は「不明」のままにします(適当に埋めない)。Twitch の人は国籍データがないため、配信言語や名前からの推定のみで、日本語で配信する海外の人が JP になるような誤りが起こりえます。
動画の言語は、毎日の自動更新(`discover-youtube.mjs`)が、国が不明な人から順に集めます(数日かかります)。

## 活動中かどうかの判定

- YouTube側で確認できて「動画が1本もない」または「チャンネルが消えている」人は、統合時に除外します(未確認の人は残します)。確認は毎日の自動更新が順に行うので、消えた人は1か月ほどで掃除されます。
- 最終投稿が **2年以上前** の人は「活動中ではない」扱いにします(「活動中のみ」の絞り込みから外れます)。休止中の人を誤って外さないよう、緩めの線引きです。
- Holodex や Taiwan データで「引退・卒業」と記録されている人は、そちらを優先して「活動中ではない」扱いにします。
- チャンネルが残っていて投稿も続いている人が活動をやめたかどうかは、自動では分かりません。

## 手動での修正(overrides)

`scripts/overrides.json` に書くと、次の統合から反映されます。

```json
{
  "<channelId>": { "country": "JP" },
  "<channelId>": { "group": "事務所名" },
  "<channelId>": { "isActive": false },
  "UCqRkLD5OCNq37AAtxStmm3A": { "exclude": true }
}
```

- `exclude: true` の人は、どの出典に入っていても表示されません(Vではない人用)。
- 投稿で入った人を消したい場合は、`scripts/sources/submissions.json` からその行を消します(他の出典にも載っている人は、そちらからは残ります)。

## 自動更新(GitHub Actions)

`.github/workflows/update-data.yml` が毎日(日本時間 17:30)に実行されます。

1. YouTube の候補探索(検索 + おすすめ/登録チャンネルのたどり)+ 既知チャンネルの情報更新
2. Twitch の候補探索
3. データ統合(`build-vtubers.mjs`)
4. 変更をコミット(競合したら自動で取り直して最大3回まで再試行)

コミットされると Vercel が自動で再公開します。Actions タブから「Run workflow」で手動実行もできます(「Re-run」は古い設定のまま再実行されるので、設定を変えたあとは必ず新規に Run してください)。

必要な GitHub Secrets:

- `YOUTUBE_API_KEY`
- `HOLODEX_API_KEY`
- `TWITCH_CLIENT_ID` / `TWITCH_CLIENT_SECRET`(Twitch の開発者ページでアプリ「vtuber-gacha」を登録して取得。2FA が必要)

YouTube API の無料枠は、`search.list` が1日100回まで、それ以外が1日10,000ユニットまでで、太平洋時間の0時(日本時間の午後4〜5時ごろ)にリセットされます。手元でも同じキーで実行する場合は、同じ日に両方を回さないでください。

日本の個人勢を増やす探索は `node scripts/discover-youtube.mjs`(`--crawl` でたどるモード、`--slice=quarter` で開設時期を区切って検索)。見つけた候補は `scripts/sources/discovered.json` に溜まります。検索語は日替わりなので、数日おきに実行すると増えていきます。
国だけを補いたいときは、既存データに対して `node scripts/enrich-country.mjs`(`--online` で Taiwan データの国籍で正確に補う)。

## いないVの投稿(/submit)

サイトの `/submit` から、YouTube または Twitch のチャンネルURLを誰でも投稿できます。

1. 投稿されると、サーバー(`/api/submit`)が公式APIでチャンネルを確認します。Vらしい情報がないチャンネルや、切り抜き等のチャンネルは弾きます。すでに一覧にいる人も弾きます。
2. 通った分は、リポジトリの `scripts/sources/submissions.json` に自動でコミットされ、データ統合のワークフローが起動します。
3. 次の統合で取り込まれます。

使うには、Vercel の環境変数に次を設定してください(詳しくは `.env.example`)。

- `YOUTUBE_API_KEY`: YouTube のチャンネル確認用
- `TWITCH_CLIENT_ID` / `TWITCH_CLIENT_SECRET`: Twitch のチャンネル確認用(GitHub Secrets と同じ値)
- `GITHUB_REPO`: このリポジトリを `owner/repo` の形で
- `GITHUB_TOKEN_SUBMIT`: このリポジトリ専用の fine-grained Personal Access Token(対象リポジトリをこれだけに絞り、Contents = Read and write と Actions = Read and write を許可。有効期限は発行時に決めた期間で、切れたら再発行が必要)

注意: 投稿の確認は自動判定のみで、完璧ではありません。

## シェア用画像

トップページのシェア用画像(OGP)は `/og` でアクセスされたときにサーバーが生成し、その時点の登録人数を表示します(最大1時間キャッシュ)。生成に失敗した場合は静止画の `public/og-default.png` を使います。
結果のURL(`/?id=<チャンネルID>`)は、その Vtuber の名前とアイコンがシェア用情報に入ります。

## デプロイ(Vercel)

GitHub に push して Vercel で Import するだけです。公開URLはコード側に初期値が入っているため、`NEXT_PUBLIC_SITE_URL` の設定は任意です(独自ドメインに変えるときだけ設定してください)。
