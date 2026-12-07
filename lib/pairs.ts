// カップリング/グループ実績の定義リスト。scripts/build-pairs.mjs で生成した(手で直す場合は再生成で消える点に注意)。
// 出典: ピクシブ百科事典「ホロライブのコンビ・グループタグ一覧」(2026-12-01生成、386件)「にじさんじコンビ・グループタグ一覧」(生成日 2026-12-03、解析 959件中 786件を採用)。合計 1172 件。
// メンバー全員を集めると実績解除になる。手動で足す場合は PAIRS の後ろに同じ形式で追加する。
export type PairDef = {
  id: string;
  title: string; // 実績名(そのまま表示される)
  members: string[];
  points?: number; // 省略時は 40 pt
};

export const PAIRS: PairDef[] = [
  {
    "id": "px-0b5935bd12",
    "title": ".SINCE",
    "members": [
      "アルス・アルマル",
      "渡会雲雀",
      "叢雲カゲツ"
    ],
    "points": 60
  },
  {
    "id": "px-5e9215f7dd",
    "title": "†咎人†",
    "members": [
      "剣持刀也",
      "伏見ガク"
    ],
    "points": 40
  },
  {
    "id": "px-26aa0eb16e",
    "title": "∀zalea",
    "members": [
      "夕陽リリ",
      "天ヶ瀬むゆ",
      "倉持めると"
    ],
    "points": 60
  },
  {
    "id": "px-8108cbee15",
    "title": "∞4",
    "members": [
      "愛園愛美",
      "フミ",
      "小清水透",
      "宇佐美リト"
    ],
    "points": 80
  },
  {
    "id": "px-a0b2dd5c4c",
    "title": "▽▲TRiNITY▲▽",
    "members": [
      "鷹宮リオン",
      "葉加瀬冬雪",
      "フレン・E・ルスタリオ"
    ],
    "points": 60
  },
  {
    "id": "px-3e14a6b25f",
    "title": "★☆四つ星エリート☆★",
    "members": [
      "エリー・コニファー",
      "海妹四葉",
      "魁星",
      "一橋綾人"
    ],
    "points": 80
  },
  {
    "id": "px-aaec93f642",
    "title": "13たい組",
    "members": [
      "魔界ノりりむ",
      "鈴木勝",
      "卯月コウ",
      "雲母たまこ"
    ],
    "points": 80
  },
  {
    "id": "px-af3e91e2e5",
    "title": "27とJK",
    "members": [
      "社築",
      "夏色まつり"
    ],
    "points": 40
  },
  {
    "id": "px-cbd52fc770",
    "title": "27歳ランク帯",
    "members": [
      "社築",
      "夢追翔",
      "加賀美ハヤト"
    ],
    "points": 60
  },
  {
    "id": "px-60de7db5ad",
    "title": "29時のモーニンぐー",
    "members": [
      "オリバー・エバンス",
      "倉持めると",
      "魁星",
      "七瀬すず菜"
    ],
    "points": 80
  },
  {
    "id": "px-8d5ac84365",
    "title": "2時から3時のしぇあはうす。",
    "members": [
      "魔界ノりりむ",
      "アンジュ・カトリーナ",
      "壱百満天原サロメ"
    ],
    "points": 60
  },
  {
    "id": "px-af2afc3bd4",
    "title": "2時だとか",
    "members": [
      "不破湊",
      "渡会雲雀",
      "イブラヒム",
      "ローレン・イロアス"
    ],
    "points": 80
  },
  {
    "id": "px-4b5dfa5fc4",
    "title": "3SKM",
    "members": [
      "北見遊征",
      "魁星",
      "榊ネス"
    ],
    "points": 60
  },
  {
    "id": "px-7a99b9e83e",
    "title": "4FFFF",
    "members": [
      "本間ひまわり",
      "ドーラ",
      "鷹宮リオン",
      "でびでび・でびる"
    ],
    "points": 80
  },
  {
    "id": "px-661b8a1bb8",
    "title": "AAATTACK!!!",
    "members": [
      "える",
      "加賀美ハヤト",
      "立伝都々"
    ],
    "points": 60
  },
  {
    "id": "px-09dbf7a184",
    "title": "AHO3",
    "members": [
      "火威青",
      "音乃瀬奏",
      "轟はじめ"
    ],
    "points": 60
  },
  {
    "id": "px-ff32c87fa3",
    "title": "Alexandrite",
    "members": [
      "緑仙",
      "アンジュ・カトリーナ"
    ],
    "points": 40
  },
  {
    "id": "px-e799bf29dd",
    "title": "AlleXceed Familia",
    "members": [
      "葛葉",
      "桜凛月",
      "三枝明那",
      "アルス・アルマル",
      "天宮こころ",
      "ラトナ・プティ",
      "ルイス・キャミー",
      "不破湊"
    ],
    "points": 100
  },
  {
    "id": "px-d92585155d",
    "title": "AS_tar",
    "members": [
      "AZKi",
      "星街すいせい"
    ],
    "points": 40
  },
  {
    "id": "px-f030e58de9",
    "title": "ATM",
    "members": [
      "物述有栖",
      "剣持刀也",
      "森中花咲"
    ],
    "points": 60
  },
  {
    "id": "px-99ddefd31f",
    "title": "BABY BOMB",
    "members": [
      "天宮こころ",
      "星川サラ",
      "倉持めると"
    ],
    "points": 60
  },
  {
    "id": "px-ad746d2e82",
    "title": "BACK STAGEs",
    "members": [
      "轟京子",
      "安土桃",
      "八朔ゆず",
      "卯月コウ"
    ],
    "points": 80
  },
  {
    "id": "px-61a48c74bc",
    "title": "BBB",
    "members": [
      "静凛",
      "ドーラ",
      "愛園愛美",
      "ニュイ・ソシエール",
      "白雪巴"
    ],
    "points": 100
  },
  {
    "id": "px-e09988e817",
    "title": "BGクラブ",
    "members": [
      "モイラ",
      "鈴鹿詩子",
      "森中花咲"
    ],
    "points": 60
  },
  {
    "id": "px-7590d3d487",
    "title": "BIG3",
    "members": [
      "大空スバル",
      "白銀ノエル",
      "雪花ラミィ"
    ],
    "points": 60
  },
  {
    "id": "px-106c6a22d6",
    "title": "bijoux",
    "members": [
      "ドーラ",
      "シスター・クレア"
    ],
    "points": 40
  },
  {
    "id": "px-509eef224d",
    "title": "BKTR",
    "members": [
      "鏑木ろこ",
      "綺沙良",
      "早乙女ベリー",
      "渚トラウト"
    ],
    "points": 80
  },
  {
    "id": "px-2cffdbc4cb",
    "title": "BYTHEBEAT",
    "members": [
      "Zeal Ginjoka",
      "Freodore",
      "Seible",
      "Kaelix Debonair"
    ],
    "points": 80
  },
  {
    "id": "px-028b167fdb",
    "title": "Cellmates",
    "members": [
      "星導ショウ",
      "月ノ美兎",
      "笹木咲",
      "剣持刀也",
      "椎名唯華",
      "葛葉"
    ],
    "points": 100
  },
  {
    "id": "px-7ef6731f3e",
    "title": "Chill＋L'aile",
    "members": [
      "える",
      "竜胆尊",
      "アルス・アルマル",
      "ラトナ・プティ"
    ],
    "points": 80
  },
  {
    "id": "px-8fb2b2b418",
    "title": "cresc.",
    "members": [
      "シスター・クレア",
      "緑仙",
      "ドーラ"
    ],
    "points": 60
  },
  {
    "id": "px-9530480d95",
    "title": "Crossick",
    "members": [
      "白雪巴",
      "健屋花那"
    ],
    "points": 40
  },
  {
    "id": "px-f8cb4bf49d",
    "title": "Däsup!",
    "members": [
      "星街すいせい",
      "常闇トワ",
      "桃鈴ねね"
    ],
    "points": 60
  },
  {
    "id": "px-f2e84eeac7",
    "title": "Denauth",
    "members": [
      "Ryoma Barrenwort",
      "Klara Charmwood",
      "Twisty Amanozako"
    ],
    "points": 60
  },
  {
    "id": "px-c03e38350f",
    "title": "Dytica",
    "members": [
      "星導ショウ",
      "叢雲カゲツ",
      "小柳ロウ",
      "伊波ライ"
    ],
    "points": 80
  },
  {
    "id": "px-2264f30fcd",
    "title": "Dの石",
    "members": [
      "桜凛月",
      "ベルモンド・バンデラス"
    ],
    "points": 40
  },
  {
    "id": "px-7bd3cef164",
    "title": "emumits",
    "members": [
      "愛園愛美",
      "ニュイ・ソシエール",
      "五十嵐梨花"
    ],
    "points": 60
  },
  {
    "id": "px-8474482684",
    "title": "ERR999小隊",
    "members": [
      "静凛",
      "シェリン・バーガンディ",
      "ルイス・キャミー",
      "ミラン・ケストレル"
    ],
    "points": 80
  },
  {
    "id": "px-422003626a",
    "title": "Ethyria",
    "members": [
      "EnnaAlouette",
      "MillieParfait"
    ],
    "points": 40
  },
  {
    "id": "px-b14d9e1925",
    "title": "evergreen nerd",
    "members": [
      "笹木咲",
      "魔界ノりりむ",
      "社築",
      "卯月コウ",
      "リゼ・ヘルエスタ"
    ],
    "points": 100
  },
  {
    "id": "px-2780fd786c",
    "title": "Exsiv",
    "members": [
      "エクス・アルビオ",
      "渋谷ハジメ"
    ],
    "points": 40
  },
  {
    "id": "px-389510bafd",
    "title": "fACe",
    "members": [
      "椎名唯華",
      "エクス・アルビオ",
      "アルス・アルマル",
      "不破湊"
    ],
    "points": 80
  },
  {
    "id": "px-347bfc329a",
    "title": "FAMS",
    "members": [
      "白上フブキ",
      "百鬼あやめ",
      "大神ミオ",
      "大空スバル"
    ],
    "points": 80
  },
  {
    "id": "px-3706331cb5",
    "title": "FLOW GLOW",
    "members": [
      "響咲リオナ",
      "虎金妃笑虎",
      "水宮枢",
      "輪堂千速",
      "綺々羅々ヴィヴィ"
    ],
    "points": 100
  },
  {
    "id": "px-b34e1dc812",
    "title": "focusnow",
    "members": [
      "瀬戸美夜子",
      "雪城眞尋"
    ],
    "points": 40
  },
  {
    "id": "px-0ded625d17",
    "title": "FoxAkuma",
    "members": [
      "MystaRias",
      "VoxAkuma"
    ],
    "points": 40
  },
  {
    "id": "px-3a85939642",
    "title": "foxxxy",
    "members": [
      "愛園愛美",
      "ニュイ・ソシエール",
      "ルイス・キャミー",
      "白雪巴",
      "レイン・パターソン"
    ],
    "points": 100
  },
  {
    "id": "px-c8fcdcd0bb",
    "title": "Fragrance5",
    "members": [
      "える",
      "鈴鹿詩子",
      "夕陽リリ",
      "本間ひまわり",
      "シスター・クレア"
    ],
    "points": 100
  },
  {
    "id": "px-a86f075797",
    "title": "FWM5",
    "members": [
      "アルス・アルマル",
      "天宮こころ",
      "不破湊",
      "長尾景",
      "弦月藤士郎",
      "甲斐田晴"
    ],
    "points": 100
  },
  {
    "id": "px-1338f53e3e",
    "title": "GISWIN",
    "members": [
      "白上フブキ",
      "さくらみこ",
      "ロボ子さん",
      "不知火フレア"
    ],
    "points": 80
  },
  {
    "id": "px-5a765779be",
    "title": "HAKAIGAL",
    "members": [
      "鷹宮リオン",
      "星川サラ",
      "レイン・パターソン",
      "石神のぞみ"
    ],
    "points": 80
  },
  {
    "id": "px-bf0df81473",
    "title": "HALD",
    "members": [
      "ドーラ",
      "小野町春香",
      "アルス・アルマル",
      "レオス・ヴィンセント"
    ],
    "points": 80
  },
  {
    "id": "px-ebced87561",
    "title": "Hexenschuß彡",
    "members": [
      "葉山舞鈴",
      "アルス・アルマル"
    ],
    "points": 40
  },
  {
    "id": "px-497abb0fff",
    "title": "holoXお姉さん組",
    "members": [
      "博衣こより",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-8af49e5b99",
    "title": "Hoshimatic Project(A)",
    "members": [
      "星街すいせい",
      "ときのそら",
      "夏色まつり",
      "アキ・ローゼンタール",
      "桃鈴ねね",
      "博衣こより"
    ],
    "points": 100
  },
  {
    "id": "px-3d5bc8ec8f",
    "title": "Hoshimatic Project(B)",
    "members": [
      "星街すいせい",
      "大空スバル",
      "常闇トワ",
      "沙花叉クロヱ",
      "風真いろは"
    ],
    "points": 100
  },
  {
    "id": "px-0e8d28fe5c",
    "title": "i's",
    "members": [
      "樋口楓",
      "竜胆尊",
      "リゼ・ヘルエスタ"
    ],
    "points": 60
  },
  {
    "id": "px-bf0e4db32f",
    "title": "IDDPoMetto",
    "members": [
      "ドーラ",
      "シスター・クレア",
      "山神カルタ",
      "東堂コハク",
      "レイン・パターソン",
      "先斗寧",
      "海妹四葉",
      "倉持めると"
    ],
    "points": 100
  },
  {
    "id": "px-363a7e09b1",
    "title": "Idios",
    "members": [
      "小清水透",
      "獅子堂あかり",
      "鏑木ろこ",
      "五十嵐梨花",
      "石神のぞみ",
      "ソフィア・ヴァレンタイン",
      "倉持めると"
    ],
    "points": 100
  },
  {
    "id": "px-1cc60a3758",
    "title": "ILUNA",
    "members": [
      "MariaMarionette",
      "AiaAmare",
      "RenZotto",
      "ScarleYonaguni",
      "AsterArcadia"
    ],
    "points": 100
  },
  {
    "id": "px-e80bcf1b4a",
    "title": "inoししがおー!!",
    "members": [
      "長尾景",
      "獅子堂あかり",
      "Shu Yamino"
    ],
    "points": 60
  },
  {
    "id": "px-5553442411",
    "title": "It's 1ove",
    "members": [
      "魔界ノりりむ",
      "葉加瀬冬雪",
      "フレン・E・ルスタリオ",
      "レイン・パターソン"
    ],
    "points": 80
  },
  {
    "id": "px-74d570d241",
    "title": "JCグミ",
    "members": [
      "安土桃",
      "出雲霞",
      "八朔ゆず"
    ],
    "points": 60
  },
  {
    "id": "px-2d0cb1a997",
    "title": "JK組",
    "members": [
      "月ノ美兎",
      "樋口楓",
      "静凛"
    ],
    "points": 60
  },
  {
    "id": "px-4a66992ffd",
    "title": "JS組",
    "members": [
      "勇気ちひろ",
      "宇志海いちご",
      "森中花咲"
    ],
    "points": 60
  },
  {
    "id": "px-de77e6b68a",
    "title": "KIDS組",
    "members": [
      "樋口楓",
      "える",
      "花畑チャイカ",
      "レオス・ヴィンセント"
    ],
    "points": 80
  },
  {
    "id": "px-0e2d713c6d",
    "title": "Klime",
    "members": [
      "山神カルタ",
      "長尾景",
      "東堂コハク"
    ],
    "points": 60
  },
  {
    "id": "px-68ab846281",
    "title": "KoLuC",
    "members": [
      "博衣こより",
      "鷹嶺ルイ",
      "沙花叉クロヱ"
    ],
    "points": 60
  },
  {
    "id": "px-2266d9909e",
    "title": "KoZMy",
    "members": [
      "博衣こより",
      "AZKi",
      "雪花ラミィ"
    ],
    "points": 60
  },
  {
    "id": "px-35c1e9c59d",
    "title": "Krisis",
    "members": [
      "YuQ.Wilson",
      "VantacrowBringer",
      "VezaliusBandage"
    ],
    "points": 60
  },
  {
    "id": "px-ff8f5956fe",
    "title": "LAPLUI★ROHA",
    "members": [
      "ラプラス・ダークネス",
      "鷹嶺ルイ",
      "風真いろは"
    ],
    "points": 60
  },
  {
    "id": "px-c606f24354",
    "title": "LazuLight",
    "members": [
      "EliraPendora",
      "FinanaRyugu"
    ],
    "points": 40
  },
  {
    "id": "px-c41c417380",
    "title": "le jouet",
    "members": [
      "緑仙",
      "夢追翔",
      "加賀美ハヤト"
    ],
    "points": 60
  },
  {
    "id": "px-a9afd10ca9",
    "title": "Lilly Crown",
    "members": [
      "鷹宮リオン",
      "椎名唯華",
      "天宮こころ",
      "夜見れな"
    ],
    "points": 80
  },
  {
    "id": "px-8ee3d91c9f",
    "title": "Luxiem",
    "members": [
      "ShuYamino",
      "LucaKaneshiro",
      "VoxAkuma"
    ],
    "points": 60
  },
  {
    "id": "px-55383106a6",
    "title": "MAS-RAO(仮)",
    "members": [
      "ジョー・力一",
      "舞元啓介",
      "レオス・ヴィンセント",
      "オリバー・エバンス"
    ],
    "points": 80
  },
  {
    "id": "px-dc116a2637",
    "title": "MAS-RAO(剛)",
    "members": [
      "ジョー・力一",
      "舞元啓介",
      "ベルモンド・バンデラス",
      "天開司"
    ],
    "points": 80
  },
  {
    "id": "px-2a757c285a",
    "title": "MAS-RAO(麗)",
    "members": [
      "ジョー・力一",
      "シェリン・バーガンディ",
      "レオス・ヴィンセント",
      "オリバー・エバンス"
    ],
    "points": 80
  },
  {
    "id": "px-b6a254ccab",
    "title": "MC組",
    "members": [
      "夜見れな",
      "加賀美ハヤト"
    ],
    "points": 40
  },
  {
    "id": "px-ab145820e0",
    "title": "meaqua",
    "members": [
      "神楽めあ",
      "湊あくあ"
    ],
    "points": 40
  },
  {
    "id": "px-ba8c56352c",
    "title": "MECHATU-A",
    "members": [
      "佐伯イッテツ",
      "宇佐美リト",
      "赤城ウェン",
      "緋八マナ",
      "小柳ロウ",
      "星導ショウ",
      "叢雲カゲツ",
      "伊波ライ"
    ],
    "points": 100
  },
  {
    "id": "px-dfe1e29088",
    "title": "MEC崖越え",
    "members": [
      "渋谷ハジメ",
      "夕陽リリ",
      "成瀬鳴",
      "天宮こころ",
      "イブラヒム",
      "イ・ロハ",
      "小清水透",
      "伊波ライ"
    ],
    "points": 100
  },
  {
    "id": "px-a5bc3e90fe",
    "title": "miComet",
    "members": [
      "さくらみこ",
      "星街すいせい"
    ],
    "points": 40
  },
  {
    "id": "px-3c5c07f446",
    "title": "MVP",
    "members": [
      "兎田ぺこら",
      "宝鐘マリン",
      "綺々羅々ヴィヴィ"
    ],
    "points": 60
  },
  {
    "id": "px-75bb1ad2cf",
    "title": "N₠V₠R ₠NDs",
    "members": [
      "轟京子",
      "卯月コウ",
      "舞元啓介"
    ],
    "points": 60
  },
  {
    "id": "px-9c9cf78d66",
    "title": "NEGI☆U",
    "members": [
      "大空スバル",
      "湊あくあ",
      "桃鈴ねね"
    ],
    "points": 60
  },
  {
    "id": "px-dbfa355fde",
    "title": "New fACE Dragonz",
    "members": [
      "風楽奏斗",
      "四季凪アキラ",
      "ソフィア・ヴァレンタイン",
      "Maria Marionette",
      "Kotoka Torahime"
    ],
    "points": 100
  },
  {
    "id": "px-220d56adfc",
    "title": "Noctyx",
    "members": [
      "AlbanKnox",
      "SonnyBrisko",
      "UkiVioleta"
    ],
    "points": 60
  },
  {
    "id": "px-fb03c8f11a",
    "title": "Nornis",
    "members": [
      "町田ちま",
      "戌亥とこ",
      "朝日南アカネ"
    ],
    "points": 60
  },
  {
    "id": "px-a272933db4",
    "title": "NZMN",
    "members": [
      "春崎エアル",
      "夢追翔",
      "成瀬鳴",
      "卯月コウ"
    ],
    "points": 80
  },
  {
    "id": "px-88dd68f2d1",
    "title": "O'riends",
    "members": [
      "桃鈴ねね",
      "小鳥遊キアラ"
    ],
    "points": 40
  },
  {
    "id": "px-a2f43ee711",
    "title": "OBBK団",
    "members": [
      "先斗寧",
      "鏑木ろこ",
      "立伝都々",
      "早乙女ベリー"
    ],
    "points": 80
  },
  {
    "id": "px-dfb5fffde7",
    "title": "OBSYDIA",
    "members": [
      "PetraGurin",
      "SelenTatsuki"
    ],
    "points": 40
  },
  {
    "id": "px-1aec49912d",
    "title": "OKBR",
    "members": [
      "猫又おかゆ",
      "戌神ころね",
      "獅白ぼたん",
      "雪花ラミィ"
    ],
    "points": 80
  },
  {
    "id": "px-db5f191cab",
    "title": "Oriens",
    "members": [
      "佐伯イッテツ",
      "赤城ウェン",
      "宇佐美リト",
      "緋八マナ"
    ],
    "points": 80
  },
  {
    "id": "px-e427567a20",
    "title": "ORIO",
    "members": [
      "天音かなた",
      "常闇トワ"
    ],
    "points": 40
  },
  {
    "id": "px-537ccd68f0",
    "title": "PEBOT",
    "members": [
      "兎田ぺこら",
      "獅白ぼたん",
      "常闇トワ"
    ],
    "points": 60
  },
  {
    "id": "px-3f351781cd",
    "title": "petit fleurs",
    "members": [
      "森中花咲",
      "御伽原江良"
    ],
    "points": 40
  },
  {
    "id": "px-90f4de3681",
    "title": "PetRika",
    "members": [
      "PetraGurin",
      "五十嵐梨花"
    ],
    "points": 40
  },
  {
    "id": "px-bcec892b95",
    "title": "PoMetto",
    "members": [
      "先斗寧",
      "倉持めると"
    ],
    "points": 40
  },
  {
    "id": "px-8f9180d8d5",
    "title": "PONBANANA",
    "members": [
      "ロボ子さん",
      "さくらみこ",
      "水宮枢"
    ],
    "points": 60
  },
  {
    "id": "px-2f4b4f0d29",
    "title": "PP組",
    "members": [
      "三枝明那",
      "エクス・アルビオ",
      "加賀美ハヤト",
      "黛灰"
    ],
    "points": 80
  },
  {
    "id": "px-f9b73e7f6f",
    "title": "pure♡palet",
    "members": [
      "物述有栖",
      "シスター・クレア"
    ],
    "points": 40
  },
  {
    "id": "px-3dd5afb231",
    "title": "Rain Drops",
    "members": [
      "える",
      "三枝明那",
      "童田明治",
      "ジョー・力一",
      "鈴木勝",
      "緑仙"
    ],
    "points": 100
  },
  {
    "id": "px-fdf20dc1e7",
    "title": "Ranunculus",
    "members": [
      "天ヶ瀬むゆ",
      "先斗寧",
      "海妹四葉"
    ],
    "points": 60
  },
  {
    "id": "px-bb18f030d4",
    "title": "Re:iZ",
    "members": [
      "春崎エアル",
      "成瀬鳴"
    ],
    "points": 40
  },
  {
    "id": "px-4897d89ae7",
    "title": "ReGLOSS",
    "members": [
      "火威青",
      "音乃瀬奏",
      "一条莉々華",
      "儒烏風亭らでん",
      "轟はじめ"
    ],
    "points": 100
  },
  {
    "id": "px-29896e1757",
    "title": "RhyZyGy",
    "members": [
      "神永タイガ",
      "山田龍一郎"
    ],
    "points": 40
  },
  {
    "id": "px-1f1cb7e97d",
    "title": "Ri-A-Ra",
    "members": [
      "火威青",
      "一条莉々華",
      "儒烏風亭らでん"
    ],
    "points": 60
  },
  {
    "id": "px-91722ed954",
    "title": "ROF-MAO",
    "members": [
      "加賀美ハヤト",
      "剣持刀也",
      "不破湊",
      "甲斐田晴"
    ],
    "points": 80
  },
  {
    "id": "px-f6f1297ff1",
    "title": "Room4S",
    "members": [
      "四季凪アキラ",
      "セラフ・ダズルガーデン"
    ],
    "points": 40
  },
  {
    "id": "px-f4b0dfdd08",
    "title": "RosaMiA",
    "members": [
      "アキ・ローゼンタール",
      "大神ミオ",
      "AZKi"
    ],
    "points": 60
  },
  {
    "id": "px-b5d9d3f7d6",
    "title": "Rotty&Notty",
    "members": [
      "鏑木ろこ",
      "石神のぞみ"
    ],
    "points": 40
  },
  {
    "id": "px-39f979aef3",
    "title": "RRR",
    "members": [
      "鷹宮リオン",
      "竜胆尊",
      "ジョー・力一"
    ],
    "points": 60
  },
  {
    "id": "px-5c2c788185",
    "title": "rufome",
    "members": [
      "五十嵐梨花",
      "ソフィア・ヴァレンタイン",
      "倉持めると"
    ],
    "points": 60
  },
  {
    "id": "px-deb359f7fa",
    "title": "S.B.S.P",
    "members": [
      "葉加瀬冬雪",
      "フレン・E・ルスタリオ",
      "石神のぞみ",
      "倉持めると"
    ],
    "points": 80
  },
  {
    "id": "px-87945a799d",
    "title": "S1GNA7",
    "members": [
      "立伝都々",
      "珠乃井ナナ",
      "早乙女ベリー"
    ],
    "points": 60
  },
  {
    "id": "px-869db615e0",
    "title": "SAC組",
    "members": [
      "渋谷ハジメ",
      "鈴木勝",
      "相羽ういは"
    ],
    "points": 60
  },
  {
    "id": "px-8b00f6c336",
    "title": "SC組",
    "members": [
      "葉加瀬冬雪",
      "加賀美ハヤト"
    ],
    "points": 40
  },
  {
    "id": "px-362d3740c7",
    "title": "SEEDs1期生出身",
    "members": [
      "ドーラ",
      "轟京子",
      "シスター・クレア",
      "花畑チャイカ",
      "社築",
      "鈴木勝",
      "緑仙",
      "卯月コウ"
    ],
    "points": 100
  },
  {
    "id": "px-a451dc1e99",
    "title": "SEEDs2期生第1弾出身",
    "members": [
      "神田笑一",
      "飛鳥ひな",
      "春崎エアル",
      "雨森小夜",
      "鷹宮リオン",
      "舞元啓介"
    ],
    "points": 100
  },
  {
    "id": "px-c95258c488",
    "title": "SEEDs2期生第2弾出身",
    "members": [
      "竜胆尊",
      "でびでび・でびる",
      "桜凛月",
      "町田ちま",
      "ジョー・力一"
    ],
    "points": 100
  },
  {
    "id": "px-e1929c8ebe",
    "title": "SEEDs2期生第3弾出身",
    "members": [
      "ベルモンド・バンデラス",
      "矢車りね",
      "夢追翔",
      "黒井しば"
    ],
    "points": 80
  },
  {
    "id": "px-c621350b25",
    "title": "Sepiast",
    "members": [
      "戌亥とこ",
      "樋口楓",
      "ニュイ・ソシエール",
      "フミ",
      "静凛",
      "夕陽リリ",
      "白雪巴"
    ],
    "points": 100
  },
  {
    "id": "px-9df9fa043d",
    "title": "SF組",
    "members": [
      "黛灰",
      "夕陽リリ",
      "出雲霞"
    ],
    "points": 60
  },
  {
    "id": "px-5bf68aa9ff",
    "title": "SHIOHIGAREEEz",
    "members": [
      "鏑木ろこ",
      "ソフィア・ヴァレンタイン",
      "倉持めると"
    ],
    "points": 60
  },
  {
    "id": "px-93f8b59bf4",
    "title": "SiiRii",
    "members": [
      "椎名唯華",
      "鷹宮リオン"
    ],
    "points": 40
  },
  {
    "id": "px-7c4676c229",
    "title": "SilverDevilS",
    "members": [
      "でびでび・でびる",
      "舞元啓介",
      "葉山舞鈴",
      "アルス・アルマル"
    ],
    "points": 80
  },
  {
    "id": "px-c6a9da71b5",
    "title": "SIN-CHRONICITY",
    "members": [
      "三枝明那",
      "風楽奏斗",
      "渡会雲雀"
    ],
    "points": 60
  },
  {
    "id": "px-0d4b5b966e",
    "title": "SKB部",
    "members": [
      "鈴鹿詩子",
      "竜胆尊",
      "郡道美玲",
      "アンジュ・カトリーナ"
    ],
    "points": 80
  },
  {
    "id": "px-33759a509d",
    "title": "SMC組",
    "members": [
      "葉加瀬冬雪",
      "夜見れな",
      "加賀美ハヤト"
    ],
    "points": 60
  },
  {
    "id": "px-2629f7d4cb",
    "title": "SMOK",
    "members": [
      "大空スバル",
      "大神ミオ",
      "猫又おかゆ",
      "戌神ころね"
    ],
    "points": 80
  },
  {
    "id": "px-f96188edec",
    "title": "SnowZnow",
    "members": [
      "雪花ラミィ",
      "博衣こより"
    ],
    "points": 40
  },
  {
    "id": "px-5288c77d14",
    "title": "SorAZ",
    "members": [
      "ときのそら",
      "AZKi"
    ],
    "points": 40
  },
  {
    "id": "px-4307b7c008",
    "title": "Speciale",
    "members": [
      "七瀬すず菜",
      "早乙女ベリー",
      "雲母たまこ",
      "酒寄颯馬",
      "渚トラウト"
    ],
    "points": 100
  },
  {
    "id": "px-ce62481c09",
    "title": "SSAO",
    "members": [
      "小野町春香",
      "三枝明那",
      "アルス・アルマル",
      "早瀬走"
    ],
    "points": 80
  },
  {
    "id": "px-bf751fb35c",
    "title": "SSR組",
    "members": [
      "笹木咲",
      "星川サラ"
    ],
    "points": 40
  },
  {
    "id": "px-2566ebc7d4",
    "title": "Startend",
    "members": [
      "湊あくあ",
      "星街すいせい",
      "常闇トワ"
    ],
    "points": 60
  },
  {
    "id": "px-89edad0839",
    "title": "STBL",
    "members": [
      "大空スバル",
      "常闇トワ",
      "ラプラス・ダークネス"
    ],
    "points": 60
  },
  {
    "id": "px-1973438a90",
    "title": "SunTempo",
    "members": [
      "アステル・レダ",
      "岸堂天真",
      "夕刻ロベル"
    ],
    "points": 60
  },
  {
    "id": "px-cbeed5230a",
    "title": "TriNero",
    "members": [
      "影山シエン",
      "荒咬オウガ",
      "月下カオル"
    ],
    "points": 60
  },
  {
    "id": "px-9c6a144424",
    "title": "Twilime",
    "members": [
      "山神カルタ",
      "東堂コハク"
    ],
    "points": 40
  },
  {
    "id": "px-67712bfc8b",
    "title": "Twinkle",
    "members": [
      "月ノ美兎",
      "物述有栖",
      "本間ひまわり",
      "シスター・クレア",
      "竜胆尊"
    ],
    "points": 100
  },
  {
    "id": "px-e1fd4640d0",
    "title": "UMISEA",
    "members": [
      "湊あくあ",
      "宝鐘マリン",
      "がうる・ぐら",
      "一伊那尓栖",
      "沙花叉クロヱ"
    ],
    "points": 100
  },
  {
    "id": "px-168a2826c7",
    "title": "UNEI48",
    "members": [
      "笹木咲",
      "奈羅花",
      "先斗寧",
      "小清水透",
      "鏑木ろこ"
    ],
    "points": 100
  },
  {
    "id": "px-439426772c",
    "title": "unplan",
    "members": [
      "花咲みやび",
      "アルランディス",
      "律可",
      "影山シエン"
    ],
    "points": 80
  },
  {
    "id": "px-0afa935f5a",
    "title": "UPROAR!!",
    "members": [
      "夜十神封魔",
      "羽継烏有",
      "緋崎ガンマ",
      "水無世燐央"
    ],
    "points": 80
  },
  {
    "id": "px-141aaab804",
    "title": "VOLTACTION",
    "members": [
      "風楽奏斗",
      "渡会雲雀",
      "四季凪アキラ",
      "セラフ・ダズルガーデン"
    ],
    "points": 80
  },
  {
    "id": "px-917a262bc7",
    "title": "Vtuberロック革命2021",
    "members": [
      "樋口楓",
      "緑仙",
      "戌亥とこ",
      "加賀美ハヤト",
      "不破湊"
    ],
    "points": 100
  },
  {
    "id": "px-429e8f2253",
    "title": "VWW",
    "members": [
      "月ノ美兎",
      "リゼ・ヘルエスタ",
      "名取さな",
      "周防パトラ"
    ],
    "points": 80
  },
  {
    "id": "px-799a26ffac",
    "title": "VΔLZ",
    "members": [
      "長尾景",
      "弦月藤士郎",
      "甲斐田晴"
    ],
    "points": 60
  },
  {
    "id": "px-bb353315a1",
    "title": "WHITE WING",
    "members": [
      "石神のぞみ",
      "ソフィア・ヴァレンタイン"
    ],
    "points": 40
  },
  {
    "id": "px-96286e0b5c",
    "title": "XSOLEIL",
    "members": [
      "DoppioDropscythe",
      "MelocoKyoran",
      "VerVermillion",
      "ZaionLanZa"
    ],
    "points": 80
  },
  {
    "id": "px-5aa6a6e01d",
    "title": "Y4T4",
    "members": [
      "男虎",
      "九里詠太",
      "小々波いるか",
      "千凛あゆむ",
      "塚原大地",
      "御子神琴音",
      "Rei7",
      "レヨン"
    ],
    "points": 100
  },
  {
    "id": "px-52472c88c0",
    "title": "Y4T4にょ",
    "members": [
      "小々波いるか",
      "千凛あゆむ",
      "御子神琴音",
      "Rei7"
    ],
    "points": 80
  },
  {
    "id": "px-af80192c56",
    "title": "Y4T4男",
    "members": [
      "男虎",
      "九里詠太",
      "塚原大地",
      "レヨン"
    ],
    "points": 80
  },
  {
    "id": "px-4b864405e7",
    "title": "YORUHAGU",
    "members": [
      "戌亥とこ",
      "フレン・E・ルスタリオ",
      "Shu Yamino",
      "Petra Gurin"
    ],
    "points": 80
  },
  {
    "id": "px-a907333076",
    "title": "you&me♡",
    "members": [
      "文野環",
      "鷹宮リオン",
      "竜胆尊",
      "相羽ういは",
      "星川サラ"
    ],
    "points": 100
  },
  {
    "id": "px-60bc6c8272",
    "title": "Zeffiro",
    "members": [
      "風楽奏斗",
      "渡会雲雀"
    ],
    "points": 40
  },
  {
    "id": "px-13e633ddd1",
    "title": "zuttomo",
    "members": [
      "PetraGurin",
      "ReimuEndou",
      "EnnaAlouette",
      "MillieParfait"
    ],
    "points": 80
  },
  {
    "id": "px-da6ffc3a28",
    "title": "あーことひすぴ",
    "members": [
      "朝日南アカネ",
      "北小路ヒスイ"
    ],
    "points": 40
  },
  {
    "id": "px-aa082063d7",
    "title": "アーコハック",
    "members": [
      "朝日南アカネ",
      "東堂コハク"
    ],
    "points": 40
  },
  {
    "id": "px-75d346d506",
    "title": "あいきゅーとろける",
    "members": [
      "夜見れな",
      "天宮こころ",
      "魔使マオ",
      "フレン・E・ルスタリオ"
    ],
    "points": 80
  },
  {
    "id": "px-7731561c06",
    "title": "あえて割るからこそ",
    "members": [
      "本間ひまわり",
      "イブラヒム",
      "セラフ・ダズルガーデン",
      "獅子堂あかり"
    ],
    "points": 80
  },
  {
    "id": "px-d2315ed8b6",
    "title": "あおぐみたち",
    "members": [
      "春崎エアル",
      "長尾景",
      "西園チグサ",
      "先斗寧"
    ],
    "points": 80
  },
  {
    "id": "px-43ba14fdd9",
    "title": "あおはじ",
    "members": [
      "火威青",
      "轟はじめ"
    ],
    "points": 40
  },
  {
    "id": "px-0c924d0049",
    "title": "あおらでん",
    "members": [
      "火威青",
      "儒烏風亭らでん"
    ],
    "points": 40
  },
  {
    "id": "px-cdeee453f7",
    "title": "あおりり",
    "members": [
      "火威青",
      "一条莉々華"
    ],
    "points": 40
  },
  {
    "id": "px-d19aca8aed",
    "title": "あかめる",
    "members": [
      "獅子堂あかり",
      "倉持めると"
    ],
    "points": 40
  },
  {
    "id": "px-a5c12defa4",
    "title": "あかりか",
    "members": [
      "獅子堂あかり",
      "五十嵐梨花"
    ],
    "points": 40
  },
  {
    "id": "px-f6d408d1c6",
    "title": "アカンゴ",
    "members": [
      "朝日南アカネ",
      "周央サンゴ"
    ],
    "points": 40
  },
  {
    "id": "px-0acd51eb5c",
    "title": "アキちょこ",
    "members": [
      "アキ・ローゼンタール",
      "癒月ちょこ"
    ],
    "points": 40
  },
  {
    "id": "px-0999793875",
    "title": "アキネネーター祭",
    "members": [
      "アキ・ローゼンタール",
      "桃鈴ねね",
      "夏色まつり"
    ],
    "points": 60
  },
  {
    "id": "px-b00281d257",
    "title": "あくあず",
    "members": [
      "湊あくあ",
      "AZKi"
    ],
    "points": 40
  },
  {
    "id": "px-2750dbb6fc",
    "title": "あくあマリン",
    "members": [
      "湊あくあ",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-5fa895b076",
    "title": "あくおか",
    "members": [
      "湊あくあ",
      "猫又おかゆ"
    ],
    "points": 40
  },
  {
    "id": "px-086843e347",
    "title": "あくころ",
    "members": [
      "湊あくあ",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-309b64855b",
    "title": "あくしお",
    "members": [
      "湊あくあ",
      "紫咲シオン"
    ],
    "points": 40
  },
  {
    "id": "px-899b628ff7",
    "title": "あくしおみこめっと",
    "members": [
      "湊あくあ",
      "紫咲シオン",
      "さくらみこ",
      "星街すいせい"
    ],
    "points": 80
  },
  {
    "id": "px-7f02f52b68",
    "title": "あくすい",
    "members": [
      "湊あくあ",
      "星街すいせい"
    ],
    "points": 40
  },
  {
    "id": "px-1eb39653f1",
    "title": "あくスバ",
    "members": [
      "湊あくあ",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-9abe6dbe5c",
    "title": "あくトワ",
    "members": [
      "湊あくあ",
      "常闇トワ"
    ],
    "points": 40
  },
  {
    "id": "px-ec31aa1529",
    "title": "あくぺこ",
    "members": [
      "湊あくあ",
      "兎田ぺこら"
    ],
    "points": 40
  },
  {
    "id": "px-2cf8dc6e02",
    "title": "あくぼた",
    "members": [
      "湊あくあ",
      "獅白ぼたん"
    ],
    "points": 40
  },
  {
    "id": "px-7bbc175a26",
    "title": "あくまじ",
    "members": [
      "でびでび・でびる",
      "夜見れな"
    ],
    "points": 40
  },
  {
    "id": "px-d12e44e9be",
    "title": "あくまどーじょー",
    "members": [
      "でびでび・でびる",
      "夢月ロア"
    ],
    "points": 40
  },
  {
    "id": "px-712406b570",
    "title": "あくまりとっぺ",
    "members": [
      "湊あくあ",
      "兎田ぺこら",
      "宝鐘マリン",
      "常闇トワ"
    ],
    "points": 80
  },
  {
    "id": "px-bd4d2aad7e",
    "title": "あぐらWIN",
    "members": [
      "樋口楓",
      "星川サラ",
      "不破湊",
      "北小路ヒスイ"
    ],
    "points": 80
  },
  {
    "id": "px-326377e9f9",
    "title": "あさがくる",
    "members": [
      "朝日南アカネ",
      "来栖夏芽"
    ],
    "points": 40
  },
  {
    "id": "px-df65ce1381",
    "title": "あじぽぽ",
    "members": [
      "蝸堂みかる",
      "猫屋敷美紅"
    ],
    "points": 40
  },
  {
    "id": "px-4e2b8820ef",
    "title": "アスイヅ",
    "members": [
      "奏手イヅル",
      "アステル・レダ"
    ],
    "points": 40
  },
  {
    "id": "px-5db9cab94b",
    "title": "あずいろ",
    "members": [
      "AZKi",
      "風真いろは"
    ],
    "points": 40
  },
  {
    "id": "px-9f965d17f5",
    "title": "あずころ",
    "members": [
      "AZKi",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-74f3f9592e",
    "title": "あずのせ",
    "members": [
      "AZKi",
      "音乃瀬奏"
    ],
    "points": 40
  },
  {
    "id": "px-ffe2372327",
    "title": "あずめら",
    "members": [
      "AZKi",
      "熱千めら"
    ],
    "points": 40
  },
  {
    "id": "px-21d8986440",
    "title": "あずラプ",
    "members": [
      "AZKi",
      "ラプラス・ダークネス"
    ],
    "points": 40
  },
  {
    "id": "px-c0097dd324",
    "title": "アソビ★まわり隊!",
    "members": [
      "百灯キョーコ",
      "熱千めら",
      "鈴鳴つづり",
      "宙科そぴあ"
    ],
    "points": 80
  },
  {
    "id": "px-1ba865033f",
    "title": "アツアゲ",
    "members": [
      "ドーラ",
      "立伝都々",
      "北見遊征",
      "綺沙良"
    ],
    "points": 80
  },
  {
    "id": "px-7143d4bce7",
    "title": "あっちゃんよっちゃん",
    "members": [
      "アンジュ・カトリーナ",
      "海妹四葉"
    ],
    "points": 40
  },
  {
    "id": "px-773e930525",
    "title": "あっぷれあ",
    "members": [
      "アキ・ローゼンタール",
      "不知火フレア"
    ],
    "points": 40
  },
  {
    "id": "px-050affc4bd",
    "title": "アニキとコブン",
    "members": [
      "不破湊",
      "甲斐田晴"
    ],
    "points": 40
  },
  {
    "id": "px-71c0238e65",
    "title": "あねご組",
    "members": [
      "火威青",
      "一条莉々華",
      "轟はじめ"
    ],
    "points": 60
  },
  {
    "id": "px-0fe8b59322",
    "title": "アヒヨコ",
    "members": [
      "大空スバル",
      "音乃瀬奏"
    ],
    "points": 40
  },
  {
    "id": "px-8a99b66fa1",
    "title": "あまエビ大福",
    "members": [
      "椎名唯華",
      "エクス・アルビオ",
      "黛灰",
      "アルス・アルマル",
      "天宮こころ"
    ],
    "points": 100
  },
  {
    "id": "px-c5c15fa431",
    "title": "あまからっぺ",
    "members": [
      "百鬼あやめ",
      "宝鐘マリン",
      "天音かなた",
      "雪花ラミィ",
      "兎田ぺこら"
    ],
    "points": 100
  },
  {
    "id": "px-931cf108c0",
    "title": "あまきゃみ",
    "members": [
      "天宮こころ",
      "ルイス・キャミー"
    ],
    "points": 40
  },
  {
    "id": "px-dcbba57631",
    "title": "あまつかいまごころ",
    "members": [
      "天宮こころ",
      "魔使マオ"
    ],
    "points": 40
  },
  {
    "id": "px-0c5a78aa17",
    "title": "あまよる",
    "members": [
      "夜見れな",
      "天宮こころ"
    ],
    "points": 40
  },
  {
    "id": "px-7f841896be",
    "title": "あみゃみー",
    "members": [
      "天宮こころ",
      "ミラン・ケストレル"
    ],
    "points": 40
  },
  {
    "id": "px-2518754dc5",
    "title": "あやシオ",
    "members": [
      "紫咲シオン",
      "百鬼あやめ"
    ],
    "points": 40
  },
  {
    "id": "px-6c289c550d",
    "title": "あやスバ",
    "members": [
      "大空スバル",
      "百鬼あやめ"
    ],
    "points": 40
  },
  {
    "id": "px-f0e9e861a4",
    "title": "あやマリ",
    "members": [
      "宝鐘マリン",
      "百鬼あやめ"
    ],
    "points": 40
  },
  {
    "id": "px-5cd8d35b23",
    "title": "あやみおろぼたーる",
    "members": [
      "百鬼あやめ",
      "大神ミオ",
      "ロボ子さん",
      "アキ・ローゼンタール"
    ],
    "points": 80
  },
  {
    "id": "px-a3e29be81e",
    "title": "アラサーランク帯",
    "members": [
      "花畑チャイカ",
      "社築",
      "夢追翔",
      "加賀美ハヤト"
    ],
    "points": 80
  },
  {
    "id": "px-2a297b85fb",
    "title": "アリストロベリー",
    "members": [
      "物述有栖",
      "宇志海いちご"
    ],
    "points": 40
  },
  {
    "id": "px-f9c5b8798e",
    "title": "ありめいじす",
    "members": [
      "物述有栖",
      "童田明治"
    ],
    "points": 40
  },
  {
    "id": "px-b84e6af040",
    "title": "あるふわ",
    "members": [
      "アルス・アルマル",
      "不破湊"
    ],
    "points": 40
  },
  {
    "id": "px-f67abca83f",
    "title": "あん・で・とこ",
    "members": [
      "アンジュ・カトリーナ",
      "でびでび・でびる",
      "戌亥とこ"
    ],
    "points": 60
  },
  {
    "id": "px-cd4bb1a33a",
    "title": "あんぽんたん姉妹",
    "members": [
      "ロボ子さん",
      "アキ・ローゼンタール",
      "姫森ルーナ"
    ],
    "points": 60
  },
  {
    "id": "px-ad8d68a129",
    "title": "アンマオ",
    "members": [
      "アンジュ・カトリーナ",
      "魔使マオ"
    ],
    "points": 40
  },
  {
    "id": "px-0cafcf1786",
    "title": "イカロスジェットコースター",
    "members": [
      "大空スバル",
      "常闇トワ"
    ],
    "points": 40
  },
  {
    "id": "px-682cc48a1d",
    "title": "いずもるる",
    "members": [
      "出雲霞",
      "闇夜乃モルル"
    ],
    "points": 40
  },
  {
    "id": "px-28859a6677",
    "title": "いずれ菖蒲か杜若",
    "members": [
      "司賀りこ",
      "珠乃井ナナ",
      "綺沙良",
      "梢桃音",
      "ルンルン"
    ],
    "points": 100
  },
  {
    "id": "px-176807de01",
    "title": "いちガク",
    "members": [
      "宇志海いちご",
      "伏見ガク"
    ],
    "points": 40
  },
  {
    "id": "px-adeaef1641",
    "title": "いちごみるく海賊団",
    "members": [
      "宇志海いちご",
      "夕陽リリ",
      "ヤン・ナリ",
      "倉持めると"
    ],
    "points": 80
  },
  {
    "id": "px-64f2623174",
    "title": "いちさんご",
    "members": [
      "ジョー・力一",
      "周央サンゴ"
    ],
    "points": 40
  },
  {
    "id": "px-79c0fa75f2",
    "title": "いちひま",
    "members": [
      "宇志海いちご",
      "本間ひまわり"
    ],
    "points": 40
  },
  {
    "id": "px-3b3ee8fb1c",
    "title": "いちまるさん",
    "members": [
      "える",
      "夢追翔",
      "早瀬走"
    ],
    "points": 60
  },
  {
    "id": "px-d959c82311",
    "title": "いっぞやよエスタまめ",
    "members": [
      "卯月コウ",
      "笹木咲",
      "リゼ・ヘルエスタ",
      "レオス・ヴィンセント"
    ],
    "points": 80
  },
  {
    "id": "px-3649ecfc11",
    "title": "いでぃおすぷら部",
    "members": [
      "五十嵐梨花",
      "獅子堂あかり",
      "石神のぞみ",
      "倉持めると"
    ],
    "points": 80
  },
  {
    "id": "px-e8d2ceddd0",
    "title": "いぬいなみ",
    "members": [
      "戌亥とこ",
      "伊波ライ"
    ],
    "points": 40
  },
  {
    "id": "px-fc633a1fbd",
    "title": "いぬたかししらむ",
    "members": [
      "戌神ころね",
      "鷹嶺ルイ",
      "獅白ぼたん",
      "角巻わため"
    ],
    "points": 80
  },
  {
    "id": "px-8b92b43f9a",
    "title": "いのるぱんだ",
    "members": [
      "シスター・クレア",
      "緑仙"
    ],
    "points": 40
  },
  {
    "id": "px-e0b703d84d",
    "title": "イブアン",
    "members": [
      "アンジュ・カトリーナ",
      "イブラヒム"
    ],
    "points": 40
  },
  {
    "id": "px-655aa610ea",
    "title": "いやし組",
    "members": [
      "える",
      "葉山舞鈴",
      "アルス・アルマル"
    ],
    "points": 60
  },
  {
    "id": "px-d7fcd20439",
    "title": "いろクロ",
    "members": [
      "風真いろは",
      "沙花叉クロヱ"
    ],
    "points": 40
  },
  {
    "id": "px-0797d43074",
    "title": "いろころ",
    "members": [
      "風真いろは",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-96228254c7",
    "title": "いろはス",
    "members": [
      "風真いろは",
      "ラプラス・ダークネス"
    ],
    "points": 40
  },
  {
    "id": "px-8f26a95695",
    "title": "いろはにほへっとあやふぶみ",
    "members": [
      "百鬼あやめ",
      "白上フブキ",
      "大神ミオ"
    ],
    "points": 60
  },
  {
    "id": "px-48a685752b",
    "title": "ヴィヴィガー",
    "members": [
      "虎金妃笑虎",
      "綺々羅々ヴィヴィ"
    ],
    "points": 40
  },
  {
    "id": "px-4e03b169fd",
    "title": "ヴィヴィちは",
    "members": [
      "輪堂千速",
      "綺々羅々ヴィヴィ"
    ],
    "points": 40
  },
  {
    "id": "px-5440cc6260",
    "title": "ヴィクトリー家政",
    "members": [
      "花畑チャイカ",
      "榊ネス",
      "司賀りこ"
    ],
    "points": 60
  },
  {
    "id": "px-d84fc35a4f",
    "title": "ういござ",
    "members": [
      "しぐれうい",
      "風真いろは"
    ],
    "points": 40
  },
  {
    "id": "px-c28a9602bf",
    "title": "ウィシェン",
    "members": [
      "相羽ういは",
      "緑仙"
    ],
    "points": 40
  },
  {
    "id": "px-4b854029e6",
    "title": "ういすぴ～ど～なっつ",
    "members": [
      "相羽ういは",
      "北小路ヒスイ"
    ],
    "points": 40
  },
  {
    "id": "px-d1209be32f",
    "title": "ういちゃま",
    "members": [
      "しぐれうい",
      "赤井はあと"
    ],
    "points": 40
  },
  {
    "id": "px-f85c09702c",
    "title": "ういにんぐらん",
    "members": [
      "相羽ういは",
      "早瀬走"
    ],
    "points": 40
  },
  {
    "id": "px-93c774a792",
    "title": "ういにんグらん",
    "members": [
      "相羽ういは",
      "早瀬走",
      "グウェル・オス・ガール"
    ],
    "points": 60
  },
  {
    "id": "px-3dbc45ade2",
    "title": "ういまる",
    "members": [
      "相羽ういは",
      "アルス・アルマル"
    ],
    "points": 40
  },
  {
    "id": "px-b650dbdf08",
    "title": "ういれな",
    "members": [
      "相羽ういは",
      "夜見れな"
    ],
    "points": 40
  },
  {
    "id": "px-539b9b41e9",
    "title": "ういろぼ",
    "members": [
      "しぐれうい",
      "ロボ子さん"
    ],
    "points": 40
  },
  {
    "id": "px-fb0f7a6b78",
    "title": "ういわた",
    "members": [
      "しぐれうい",
      "角巻わため"
    ],
    "points": 40
  },
  {
    "id": "px-1d1ab7dba6",
    "title": "うーちー",
    "members": [
      "鈴鹿詩子",
      "勇気ちひろ"
    ],
    "points": 40
  },
  {
    "id": "px-d357c6e43e",
    "title": "うさちゃんクラブwithB",
    "members": [
      "神田笑一",
      "春崎エアル",
      "郡道美玲",
      "夢月ロア"
    ],
    "points": 80
  },
  {
    "id": "px-4e7a0b9566",
    "title": "うたかざ",
    "members": [
      "鈴鹿詩子",
      "森中花咲"
    ],
    "points": 40
  },
  {
    "id": "px-a5601f0a14",
    "title": "うたまさ",
    "members": [
      "鈴鹿詩子",
      "鈴木勝"
    ],
    "points": 40
  },
  {
    "id": "px-1e3f527cf3",
    "title": "うたみこ",
    "members": [
      "鈴鹿詩子",
      "竜胆尊"
    ],
    "points": 40
  },
  {
    "id": "px-82d4a78827",
    "title": "うたみこバネ卍",
    "members": [
      "鈴鹿詩子",
      "竜胆尊",
      "赤羽葉子",
      "雪汝"
    ],
    "points": 80
  },
  {
    "id": "px-8cc7f26320",
    "title": "うなぎ天丼パスタ",
    "members": [
      "鷹宮リオン",
      "郡道美玲",
      "レイン・パターソン"
    ],
    "points": 60
  },
  {
    "id": "px-989e7fb0f8",
    "title": "うにゅれそう",
    "members": [
      "ニュイ・ソシエール",
      "夜見れな",
      "相羽ういは",
      "早瀬走"
    ],
    "points": 80
  },
  {
    "id": "px-930d9a5f7f",
    "title": "うみゃみー",
    "members": [
      "白砂あやね",
      "水面まどか"
    ],
    "points": 40
  },
  {
    "id": "px-0776e0a3b0",
    "title": "エア景",
    "members": [
      "春崎エアル",
      "長尾景"
    ],
    "points": 40
  },
  {
    "id": "px-63e2cd32d0",
    "title": "えーるず",
    "members": [
      "鷹嶺ルイ",
      "姫森ルーナ",
      "雪花ラミィ"
    ],
    "points": 60
  },
  {
    "id": "px-05b0a515f4",
    "title": "エクレア",
    "members": [
      "える",
      "シスター・クレア"
    ],
    "points": 40
  },
  {
    "id": "px-55616786dd",
    "title": "エターナルイ",
    "members": [
      "常闇トワ",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-f039aeaf31",
    "title": "エデン紅組",
    "members": [
      "ローレン・イロアス",
      "レイン・パターソン"
    ],
    "points": 40
  },
  {
    "id": "px-90359c3fcb",
    "title": "エデン組",
    "members": [
      "ローレン・イロアス",
      "レオス・ヴィンセント",
      "オリバー・エバンス",
      "レイン・パターソン"
    ],
    "points": 80
  },
  {
    "id": "px-54321f6a92",
    "title": "エデン組",
    "members": [
      "アクシア・クローネ",
      "ローレン・イロアス",
      "レオス・ヴィンセント",
      "オリバー・エバンス",
      "レイン・パターソン"
    ],
    "points": 100
  },
  {
    "id": "px-38a82fafba",
    "title": "えびいくら",
    "members": [
      "エクス・アルビオ",
      "伊波ライ",
      "倉持めると"
    ],
    "points": 60
  },
  {
    "id": "px-9c97c3c665",
    "title": "えびえび・えびる",
    "members": [
      "エクス・アルビオ",
      "でびでび・でびる"
    ],
    "points": 40
  },
  {
    "id": "px-fe9de416c3",
    "title": "エビチリ",
    "members": [
      "三枝明那",
      "エクス・アルビオ"
    ],
    "points": 40
  },
  {
    "id": "px-8bbe2401e8",
    "title": "エビマル",
    "members": [
      "エクス・アルビオ",
      "アルス・アルマル"
    ],
    "points": 40
  },
  {
    "id": "px-b97f4defd1",
    "title": "エビ仙えびせん",
    "members": [
      "エクス・アルビオ",
      "緑仙"
    ],
    "points": 40
  },
  {
    "id": "px-940eb58e5c",
    "title": "えりこう",
    "members": [
      "さくらみこ",
      "ロボ子さん"
    ],
    "points": 40
  },
  {
    "id": "px-a7d120e0b5",
    "title": "えりぶり",
    "members": [
      "一橋綾人",
      "五木左京"
    ],
    "points": 40
  },
  {
    "id": "px-c84e79dae7",
    "title": "えるかざガク",
    "members": [
      "える",
      "森中花咲",
      "伏見ガク"
    ],
    "points": 60
  },
  {
    "id": "px-a04276ff27",
    "title": "エンジェルヘヴン",
    "members": [
      "大空スバル",
      "アキ・ローゼンタール"
    ],
    "points": 40
  },
  {
    "id": "px-f60bd3b047",
    "title": "オアシス組",
    "members": [
      "空星きらめ",
      "朝日南アカネ"
    ],
    "points": 40
  },
  {
    "id": "px-fa634f283b",
    "title": "おうとう",
    "members": [
      "周央サンゴ",
      "東堂コハク"
    ],
    "points": 40
  },
  {
    "id": "px-a94acf6fd4",
    "title": "おかあくすば",
    "members": [
      "猫又おかゆ",
      "湊あくあ",
      "大空スバル"
    ],
    "points": 60
  },
  {
    "id": "px-0384b61095",
    "title": "おかころ",
    "members": [
      "猫又おかゆ",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-c01fc63f7d",
    "title": "おかころとは",
    "members": [
      "猫又おかゆ",
      "戌神ころね",
      "常闇トワ"
    ],
    "points": 60
  },
  {
    "id": "px-92dc4bf71e",
    "title": "おかトワ",
    "members": [
      "猫又おかゆ",
      "常闇トワ"
    ],
    "points": 40
  },
  {
    "id": "px-373b839169",
    "title": "おかラ",
    "members": [
      "猫又おかゆ",
      "雪花ラミィ"
    ],
    "points": 40
  },
  {
    "id": "px-8d73efa369",
    "title": "おしぃりぃ",
    "members": [
      "椎名唯華",
      "魔界ノりりむ"
    ],
    "points": 40
  },
  {
    "id": "px-fba8a1a1a3",
    "title": "おしぃりぃまわり",
    "members": [
      "魔界ノりりむ",
      "椎名唯華",
      "本間ひまわり"
    ],
    "points": 60
  },
  {
    "id": "px-c5f322c9cf",
    "title": "おしゃピク",
    "members": [
      "花畑チャイカ",
      "社築",
      "戌亥とこ",
      "フレン・E・ルスタリオ",
      "赤城ウェン"
    ],
    "points": 100
  },
  {
    "id": "px-7880470fea",
    "title": "おせき班",
    "members": [
      "でびでび・でびる",
      "夜見れな",
      "シェリン・バーガンディ",
      "魔使マオ"
    ],
    "points": 80
  },
  {
    "id": "px-747d4f1a77",
    "title": "おっさんゲームス",
    "members": [
      "社築",
      "舞元啓介"
    ],
    "points": 40
  },
  {
    "id": "px-f11fe58461",
    "title": "おっさんずニャム",
    "members": [
      "猫又おかゆ",
      "角巻わため"
    ],
    "points": 40
  },
  {
    "id": "px-69854e5ef2",
    "title": "オトヒバナ",
    "members": [
      "火威青",
      "音乃瀬奏",
      "一条莉々華"
    ],
    "points": 60
  },
  {
    "id": "px-6b58e1728f",
    "title": "おなえどし",
    "members": [
      "出雲霞",
      "鈴木勝",
      "卯月コウ"
    ],
    "points": 60
  },
  {
    "id": "px-000b28bda5",
    "title": "おにかん",
    "members": [
      "鷹嶺ルイ",
      "百鬼あやめ"
    ],
    "points": 40
  },
  {
    "id": "px-815cc41a1d",
    "title": "おにねっこ",
    "members": [
      "百鬼あやめ",
      "猫又おかゆ"
    ],
    "points": 40
  },
  {
    "id": "px-eb7181263e",
    "title": "おにべろす",
    "members": [
      "百鬼あやめ",
      "戌亥とこ"
    ],
    "points": 40
  },
  {
    "id": "px-8b2a15f071",
    "title": "おののみれい",
    "members": [
      "小野町春香",
      "郡道美玲"
    ],
    "points": 40
  },
  {
    "id": "px-43a3dce64d",
    "title": "オフロキャンセル界隈",
    "members": [
      "夢追翔",
      "雪城眞尋",
      "石神のぞみ",
      "緋八マナ"
    ],
    "points": 80
  },
  {
    "id": "px-631922428e",
    "title": "おふろの姉枠",
    "members": [
      "水宮枢",
      "綺々羅々ヴィヴィ"
    ],
    "points": 40
  },
  {
    "id": "px-18713df25d",
    "title": "オムライス組",
    "members": [
      "夜空メル",
      "童田明治"
    ],
    "points": 40
  },
  {
    "id": "px-4c4485cad8",
    "title": "おめめぐみ",
    "members": [
      "司賀りこ",
      "珠乃井ナナ"
    ],
    "points": 40
  },
  {
    "id": "px-2984afb7ba",
    "title": "おもてなし組",
    "members": [
      "小野町春香",
      "エリー・コニファー",
      "七瀬すず菜"
    ],
    "points": 60
  },
  {
    "id": "px-86d7e19086",
    "title": "おりコウ",
    "members": [
      "魔界ノりりむ",
      "卯月コウ"
    ],
    "points": 40
  },
  {
    "id": "px-fd3fbf31b5",
    "title": "おりひめばるつ",
    "members": [
      "フミ",
      "星川サラ",
      "山神カルタ",
      "長尾景",
      "弦月藤士郎",
      "甲斐田晴"
    ],
    "points": 100
  },
  {
    "id": "px-321cdfe542",
    "title": "おれんじさんじ",
    "members": [
      "伏見ガク",
      "本間ひまわり",
      "五十嵐梨花",
      "宇佐美リト"
    ],
    "points": 80
  },
  {
    "id": "px-368046bcb3",
    "title": "おんぶにだっこ",
    "members": [
      "社築",
      "魔使マオ",
      "フレン・E・ルスタリオ"
    ],
    "points": 60
  },
  {
    "id": "px-603f8c7d86",
    "title": "オンリーアップ組",
    "members": [
      "椎名唯華",
      "星川サラ",
      "フレン・E・ルスタリオ",
      "叢雲カゲツ"
    ],
    "points": 80
  },
  {
    "id": "px-02450d8044",
    "title": "お姉さん組",
    "members": [
      "宝鐘マリン",
      "白銀ノエル",
      "不知火フレア"
    ],
    "points": 60
  },
  {
    "id": "px-351dcffa4f",
    "title": "お姉三姉妹",
    "members": [
      "癒月ちょこ",
      "白銀ノエル",
      "雪花ラミィ"
    ],
    "points": 60
  },
  {
    "id": "px-d816292fff",
    "title": "お子様バッテリー",
    "members": [
      "ロボ子さん",
      "水宮枢"
    ],
    "points": 40
  },
  {
    "id": "px-4261aae056",
    "title": "お寿司大好き倶楽部",
    "members": [
      "リゼ・ヘルエスタ",
      "不破湊",
      "オリバー・エバンス"
    ],
    "points": 60
  },
  {
    "id": "px-9772f62366",
    "title": "かーにゃび",
    "members": [
      "猫又おかゆ",
      "輪堂千速"
    ],
    "points": 40
  },
  {
    "id": "px-78bcf17636",
    "title": "カエデリコ",
    "members": [
      "樋口楓",
      "エリー・コニファー"
    ],
    "points": 40
  },
  {
    "id": "px-a957af351c",
    "title": "かえみとがびと",
    "members": [
      "樋口楓",
      "月ノ美兎",
      "剣持刀也",
      "伏見ガク"
    ],
    "points": 80
  },
  {
    "id": "px-d254cf6b1a",
    "title": "かえる",
    "members": [
      "樋口楓",
      "える"
    ],
    "points": 40
  },
  {
    "id": "px-fdb2a0d381",
    "title": "かおかゆィ",
    "members": [
      "天音かなた",
      "猫又おかゆ",
      "雪花ラミィ"
    ],
    "points": 60
  },
  {
    "id": "px-ea8f1634f4",
    "title": "かがみもち",
    "members": [
      "加賀美ハヤト",
      "剣持刀也"
    ],
    "points": 40
  },
  {
    "id": "px-cf1ed8cdf2",
    "title": "かざガク",
    "members": [
      "森中花咲",
      "伏見ガク"
    ],
    "points": 40
  },
  {
    "id": "px-7bf1216741",
    "title": "かざとこ",
    "members": [
      "森中花咲",
      "戌亥とこ"
    ],
    "points": 40
  },
  {
    "id": "px-ef4557627c",
    "title": "カシュからのグイ",
    "members": [
      "愛園愛美",
      "レイン・パターソン",
      "先斗寧",
      "赤城ウェン"
    ],
    "points": 80
  },
  {
    "id": "px-9fddaa4f0b",
    "title": "ガチ屑農家",
    "members": [
      "魔界ノりりむ",
      "椎名唯華",
      "花畑チャイカ",
      "舞元啓介"
    ],
    "points": 80
  },
  {
    "id": "px-e86e033ab4",
    "title": "ガッ灰",
    "members": [
      "伏見ガク",
      "黛灰"
    ],
    "points": 40
  },
  {
    "id": "px-5aec9cf01e",
    "title": "かなあず",
    "members": [
      "天音かなた",
      "AZKi"
    ],
    "points": 40
  },
  {
    "id": "px-6de00ef9ed",
    "title": "かなかな",
    "members": [
      "天音かなた",
      "音乃瀬奏"
    ],
    "points": 40
  },
  {
    "id": "px-6493c91314",
    "title": "かなクロ",
    "members": [
      "天音かなた",
      "沙花叉クロヱ"
    ],
    "points": 40
  },
  {
    "id": "px-dc06ae50de",
    "title": "かなココ",
    "members": [
      "天音かなた",
      "桐生ココ"
    ],
    "points": 40
  },
  {
    "id": "px-d35e0e25dc",
    "title": "かなころ",
    "members": [
      "天音かなた",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-7b75f1ff87",
    "title": "かなた建設",
    "members": [
      "天音かなた",
      "沙花叉クロヱ",
      "AZKi"
    ],
    "points": 60
  },
  {
    "id": "px-a814edcc5f",
    "title": "かなねね",
    "members": [
      "天音かなた",
      "桃鈴ねね"
    ],
    "points": 40
  },
  {
    "id": "px-531f96e91d",
    "title": "かなはじ",
    "members": [
      "音乃瀬奏",
      "轟はじめ"
    ],
    "points": 40
  },
  {
    "id": "px-c54207e7bd",
    "title": "かなぺこ",
    "members": [
      "天音かなた",
      "兎田ぺこら"
    ],
    "points": 40
  },
  {
    "id": "px-c03a6c7a50",
    "title": "かなポルーナ",
    "members": [
      "天音かなた",
      "尾丸ポルカ",
      "姫森ルーナ"
    ],
    "points": 60
  },
  {
    "id": "px-072eac5b3c",
    "title": "かなぽん斗",
    "members": [
      "先斗寧",
      "風楽奏斗"
    ],
    "points": 40
  },
  {
    "id": "px-a6a075bb5d",
    "title": "かなマリ",
    "members": [
      "天音かなた",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-7304a3d7d6",
    "title": "かなラプ",
    "members": [
      "天音かなた",
      "ラプラス・ダークネス"
    ],
    "points": 40
  },
  {
    "id": "px-a63a37eafd",
    "title": "かなりあ",
    "members": [
      "天音かなた",
      "博衣こより",
      "不知火フレア"
    ],
    "points": 60
  },
  {
    "id": "px-6e0c598b4e",
    "title": "かなルーナ",
    "members": [
      "天音かなた",
      "姫森ルーナ"
    ],
    "points": 40
  },
  {
    "id": "px-4044161b36",
    "title": "かなるし",
    "members": [
      "天音かなた",
      "潤羽るしあ"
    ],
    "points": 40
  },
  {
    "id": "px-48ba1946a8",
    "title": "かなわた",
    "members": [
      "天音かなた",
      "角巻わため"
    ],
    "points": 40
  },
  {
    "id": "px-44030a0d4c",
    "title": "カニハチミツ丼",
    "members": [
      "緋八マナ",
      "小柳ロウ",
      "伊波ライ"
    ],
    "points": 60
  },
  {
    "id": "px-2b43c5d489",
    "title": "カニやりますね",
    "members": [
      "葛葉",
      "舞元啓介",
      "成瀬鳴",
      "アルス・アルマル",
      "フミ"
    ],
    "points": 100
  },
  {
    "id": "px-bf9cc944e8",
    "title": "カビババア",
    "members": [
      "魔界ノりりむ",
      "星川サラ"
    ],
    "points": 40
  },
  {
    "id": "px-a1a55067d8",
    "title": "がぶがぶほろべいびー",
    "members": [
      "獅白ぼたん",
      "さくらみこ",
      "姫森ルーナ"
    ],
    "points": 60
  },
  {
    "id": "px-032c2b7835",
    "title": "かぶがらし",
    "members": [
      "鏑木ろこ",
      "五十嵐梨花"
    ],
    "points": 40
  },
  {
    "id": "px-1c5ace06f0",
    "title": "がぶっく",
    "members": [
      "獅子堂あかり",
      "ソフィア・ヴァレンタイン",
      "倉持めると",
      "石神のぞみ"
    ],
    "points": 80
  },
  {
    "id": "px-c76a11d455",
    "title": "がぶりえら",
    "members": [
      "御伽原江良",
      "童田明治"
    ],
    "points": 40
  },
  {
    "id": "px-61ccb40501",
    "title": "かみちゃまろーぜ",
    "members": [
      "白上フブキ",
      "赤井はあと",
      "アキ・ローゼンタール"
    ],
    "points": 60
  },
  {
    "id": "px-ac9af5908d",
    "title": "かみなり",
    "members": [
      "神田笑一",
      "ヤン・ナリ"
    ],
    "points": 40
  },
  {
    "id": "px-dbde41e8ac",
    "title": "かみなりおこし",
    "members": [
      "さくらみこ",
      "猫又おかゆ",
      "戌神ころね"
    ],
    "points": 60
  },
  {
    "id": "px-aa45ad30c7",
    "title": "かみぬい",
    "members": [
      "白上フブキ",
      "不知火フレア"
    ],
    "points": 40
  },
  {
    "id": "px-ba654fd921",
    "title": "かむぽたーじゅ",
    "members": [
      "天ヶ瀬むゆ",
      "先斗寧",
      "風楽奏斗",
      "渡会雲雀"
    ],
    "points": 80
  },
  {
    "id": "px-9cdd55fe1f",
    "title": "カルピス",
    "members": [
      "山神カルタ",
      "伏見ガク"
    ],
    "points": 40
  },
  {
    "id": "px-b8e5b18531",
    "title": "キアラでん",
    "members": [
      "小鳥遊キアラ",
      "儒烏風亭らでん"
    ],
    "points": 40
  },
  {
    "id": "px-b9fdd01001",
    "title": "きーぷらすなな",
    "members": [
      "珠乃井ナナ",
      "綺沙良"
    ],
    "points": 40
  },
  {
    "id": "px-1bd42b4fea",
    "title": "きさまっちょ",
    "members": [
      "綺沙良",
      "ルンルン"
    ],
    "points": 40
  },
  {
    "id": "px-5791790004",
    "title": "きさらずべり",
    "members": [
      "綺沙良",
      "早乙女ベリー"
    ],
    "points": 40
  },
  {
    "id": "px-9c5c34b7b1",
    "title": "きさりこ",
    "members": [
      "司賀りこ",
      "綺沙良"
    ],
    "points": 40
  },
  {
    "id": "px-9358420cff",
    "title": "ギックリ腰トリオ",
    "members": [
      "舞元啓介",
      "葉山舞鈴",
      "アルス・アルマル"
    ],
    "points": 60
  },
  {
    "id": "px-c2c5acf503",
    "title": "ギバライカ",
    "members": [
      "御伽原江良",
      "花畑チャイカ"
    ],
    "points": 40
  },
  {
    "id": "px-675ead970b",
    "title": "ぎゃうるふ",
    "members": [
      "赤城ウェン",
      "小柳ロウ"
    ],
    "points": 40
  },
  {
    "id": "px-073ed9d7d9",
    "title": "ギャルと韻キャ",
    "members": [
      "石神のぞみ",
      "倉持めると",
      "赤城ウェン",
      "小柳ロウ"
    ],
    "points": 80
  },
  {
    "id": "px-3fe2ccbcf3",
    "title": "きゅーぺっと",
    "members": [
      "竜胆尊",
      "鏑木ろこ",
      "栞葉るり",
      "司賀りこ"
    ],
    "points": 80
  },
  {
    "id": "px-11e090c0e9",
    "title": "ぎゅぎゅっと",
    "members": [
      "鷹宮リオン",
      "でびでび・でびる",
      "早乙女ベリー"
    ],
    "points": 60
  },
  {
    "id": "px-51c607bab1",
    "title": "きゅんbro",
    "members": [
      "赤城ウェン",
      "叢雲カゲツ"
    ],
    "points": 40
  },
  {
    "id": "px-ba650b38b1",
    "title": "キョーこよ",
    "members": [
      "博衣こより",
      "百灯キョーコ"
    ],
    "points": 40
  },
  {
    "id": "px-73902d90f7",
    "title": "きらきら温泉",
    "members": [
      "小野町春香",
      "空星きらめ"
    ],
    "points": 40
  },
  {
    "id": "px-6968eea7d2",
    "title": "きらめろ",
    "members": [
      "空星きらめ",
      "金魚坂めいろ"
    ],
    "points": 40
  },
  {
    "id": "px-889ffc6af5",
    "title": "きらりこ",
    "members": [
      "司賀りこ",
      "雲母たまこ"
    ],
    "points": 40
  },
  {
    "id": "px-bcf9e5d698",
    "title": "きらンゴ",
    "members": [
      "空星きらめ",
      "周央サンゴ"
    ],
    "points": 40
  },
  {
    "id": "px-1bde645096",
    "title": "きるしてにぱする5秒前",
    "members": [
      "葉山舞鈴",
      "弦月藤士郎",
      "榊ネス",
      "雲母たまこ"
    ],
    "points": 80
  },
  {
    "id": "px-c54d4b8509",
    "title": "くさおしぃりぃ",
    "members": [
      "葛葉",
      "笹木咲",
      "椎名唯華",
      "魔界ノりりむ"
    ],
    "points": 80
  },
  {
    "id": "px-29230c11da",
    "title": "くずっぷ",
    "members": [
      "葛葉",
      "ラトナ・プティ"
    ],
    "points": 40
  },
  {
    "id": "px-1256d59651",
    "title": "くずばねおしぃりぃ",
    "members": [
      "葛葉",
      "赤羽葉子",
      "椎名唯華",
      "魔界ノりりむ"
    ],
    "points": 80
  },
  {
    "id": "px-c64acb88b8",
    "title": "くずひま",
    "members": [
      "葛葉",
      "本間ひまわり"
    ],
    "points": 40
  },
  {
    "id": "px-8a5523ee3f",
    "title": "くずもち",
    "members": [
      "葛葉",
      "剣持刀也"
    ],
    "points": 40
  },
  {
    "id": "px-9020ddbe7b",
    "title": "くずンボ",
    "members": [
      "葛葉",
      "桜凛月"
    ],
    "points": 40
  },
  {
    "id": "px-f8dd97ed93",
    "title": "くそがきーず",
    "members": [
      "音乃瀬奏",
      "儒烏風亭らでん",
      "轟はじめ"
    ],
    "points": 60
  },
  {
    "id": "px-e877f33929",
    "title": "クソゲーハンター",
    "members": [
      "エクス・アルビオ",
      "フレン・E・ルスタリオ"
    ],
    "points": 40
  },
  {
    "id": "px-702b74da61",
    "title": "くそざこGaming",
    "members": [
      "卯月コウ",
      "鷹宮リオン",
      "ベルモンド・バンデラス"
    ],
    "points": 60
  },
  {
    "id": "px-fd01f98db1",
    "title": "くまいさん",
    "members": [
      "相羽ういは",
      "健屋花那"
    ],
    "points": 40
  },
  {
    "id": "px-9013ab6627",
    "title": "グミ組",
    "members": [
      "勇気ちひろ",
      "ニュイ・ソシエール",
      "加賀美ハヤト",
      "オリバー・エバンス"
    ],
    "points": 80
  },
  {
    "id": "px-4a9ed3577c",
    "title": "クラブタンク倶楽部",
    "members": [
      "舞元啓介",
      "アルス・アルマル",
      "Amicia Michella",
      "Reza Avanluna"
    ],
    "points": 80
  },
  {
    "id": "px-5b3bf314e7",
    "title": "くらんべりぃ",
    "members": [
      "倉持めると",
      "早乙女ベリー"
    ],
    "points": 40
  },
  {
    "id": "px-8c78797f26",
    "title": "グリーンフレンド",
    "members": [
      "笹木咲",
      "魔界ノりりむ"
    ],
    "points": 40
  },
  {
    "id": "px-b7dc4f6f3b",
    "title": "グリーンルージュ",
    "members": [
      "花畑チャイカ",
      "ジョー・力一"
    ],
    "points": 40
  },
  {
    "id": "px-40c6b4fd04",
    "title": "クリスマス☆むかえ隊",
    "members": [
      "戌神ころね",
      "AZKi",
      "雪花ラミィ"
    ],
    "points": 60
  },
  {
    "id": "px-bf3d91e795",
    "title": "グループⅢ",
    "members": [
      "星導ショウ",
      "ミラン・ケストレル",
      "魁星"
    ],
    "points": 60
  },
  {
    "id": "px-20c8149584",
    "title": "ぐるがみん",
    "members": [
      "矢車りね",
      "石神のぞみ"
    ],
    "points": 40
  },
  {
    "id": "px-dfd3d37ef5",
    "title": "くれなる",
    "members": [
      "シスター・クレア",
      "成瀬鳴"
    ],
    "points": 40
  },
  {
    "id": "px-8c517da6ce",
    "title": "ぐんかん",
    "members": [
      "郡道美玲",
      "神田笑一"
    ],
    "points": 40
  },
  {
    "id": "px-c30670acdb",
    "title": "けいあい",
    "members": [
      "長尾景",
      "相羽ういは"
    ],
    "points": 40
  },
  {
    "id": "px-77072d9741",
    "title": "ゲーマーズ2期生出身",
    "members": [
      "本間ひまわり",
      "笹木咲"
    ],
    "points": 40
  },
  {
    "id": "px-7328a2f815",
    "title": "ゲーマーズ3期生出身",
    "members": [
      "魔界ノりりむ",
      "葛葉",
      "椎名唯華"
    ],
    "points": 60
  },
  {
    "id": "px-7ae9aefa99",
    "title": "ゲームるでろーん",
    "members": [
      "樋口楓",
      "夜見れな",
      "天宮こころ",
      "魔使マオ"
    ],
    "points": 80
  },
  {
    "id": "px-7e95191937",
    "title": "ゲソの極み乙女",
    "members": [
      "鷹宮リオン",
      "天宮こころ",
      "フレン・E・ルスタリオ",
      "イブラヒム"
    ],
    "points": 80
  },
  {
    "id": "px-a1b9ba4fce",
    "title": "げまじょ",
    "members": [
      "赤羽葉子",
      "笹木咲",
      "本間ひまわり",
      "魔界ノりりむ",
      "椎名唯華"
    ],
    "points": 100
  },
  {
    "id": "px-dfebde571c",
    "title": "ケミカルサイエンス",
    "members": [
      "博衣こより",
      "宙科そぴあ"
    ],
    "points": 40
  },
  {
    "id": "px-cb7b485f9a",
    "title": "こあくまん",
    "members": [
      "魔界ノりりむ",
      "夢月ロア"
    ],
    "points": 40
  },
  {
    "id": "px-097f54e0f2",
    "title": "ゴキブリジェット",
    "members": [
      "笹木咲",
      "神田笑一",
      "ベルモンド・バンデラス",
      "アンジュ・カトリーナ",
      "魔使マオ",
      "空星きらめ"
    ],
    "points": 100
  },
  {
    "id": "px-5928973d58",
    "title": "ここフレわんわん",
    "members": [
      "天宮こころ",
      "フレン・E・ルスタリオ"
    ],
    "points": 40
  },
  {
    "id": "px-a1142384c1",
    "title": "コサイン・ボルト",
    "members": [
      "轟京子",
      "リゼ・ヘルエスタ",
      "アルス・アルマル",
      "シェリン・バーガンディ",
      "甲斐田晴",
      "レイン・パターソン"
    ],
    "points": 100
  },
  {
    "id": "px-913eada0ca",
    "title": "ござる",
    "members": [
      "本間ひまわり",
      "鈴原るる"
    ],
    "points": 40
  },
  {
    "id": "px-197e1259df",
    "title": "ござンボ",
    "members": [
      "本間ひまわり",
      "桜凛月"
    ],
    "points": 40
  },
  {
    "id": "px-5459aeac5b",
    "title": "こじらせハラスメント",
    "members": [
      "緑仙",
      "相羽ういは",
      "弦月藤士郎"
    ],
    "points": 60
  },
  {
    "id": "px-780a92a1ca",
    "title": "こはっぴー",
    "members": [
      "東堂コハク",
      "海妹四葉"
    ],
    "points": 40
  },
  {
    "id": "px-fca6ae8e46",
    "title": "ゴミフレンズ",
    "members": [
      "エクス・アルビオ",
      "フレン・E・ルスタリオ",
      "イブラヒム"
    ],
    "points": 60
  },
  {
    "id": "px-9773d3dbe0",
    "title": "コミュニケーションエラー",
    "members": [
      "瀬戸美夜子",
      "鏑木ろこ"
    ],
    "points": 40
  },
  {
    "id": "px-9a7dfa59ea",
    "title": "こやなみ",
    "members": [
      "小柳ロウ",
      "伊波ライ"
    ],
    "points": 40
  },
  {
    "id": "px-388e2a4127",
    "title": "こよクロ",
    "members": [
      "博衣こより",
      "沙花叉クロヱ"
    ],
    "points": 40
  },
  {
    "id": "px-a3e38ff5f0",
    "title": "こよまち",
    "members": [
      "博衣こより",
      "星街すいせい"
    ],
    "points": 40
  },
  {
    "id": "px-02f9d4fb59",
    "title": "ゴリポンゲス姫",
    "members": [
      "天音かなた",
      "ロボ子さん",
      "AZKi",
      "姫森ルーナ"
    ],
    "points": 80
  },
  {
    "id": "px-71b3bf5dd8",
    "title": "ゴリレバ",
    "members": [
      "天音かなた",
      "雪花ラミィ"
    ],
    "points": 40
  },
  {
    "id": "px-2cfca3737b",
    "title": "ころらみ",
    "members": [
      "戌神ころね",
      "雪花ラミィ"
    ],
    "points": 40
  },
  {
    "id": "px-3e5b18755e",
    "title": "ころルナ",
    "members": [
      "戌神ころね",
      "姫森ルーナ"
    ],
    "points": 40
  },
  {
    "id": "px-4b22d75902",
    "title": "サイゲツ",
    "members": [
      "佐伯イッテツ",
      "叢雲カゲツ"
    ],
    "points": 40
  },
  {
    "id": "px-b2636462a1",
    "title": "サイコ組",
    "members": [
      "勇気ちひろ",
      "える"
    ],
    "points": 40
  },
  {
    "id": "px-db862a5858",
    "title": "さえずみ",
    "members": [
      "三枝明那",
      "黛灰"
    ],
    "points": 40
  },
  {
    "id": "px-0345783690",
    "title": "さかきたみ",
    "members": [
      "北見遊征",
      "榊ネス"
    ],
    "points": 40
  },
  {
    "id": "px-ca739aec45",
    "title": "さかずき",
    "members": [
      "沙花叉クロヱ",
      "AZKi"
    ],
    "points": 40
  },
  {
    "id": "px-c5a4af75aa",
    "title": "さくさくころっけ",
    "members": [
      "戌神ころね",
      "笹木咲"
    ],
    "points": 40
  },
  {
    "id": "px-2408551a16",
    "title": "さくゆい",
    "members": [
      "笹木咲",
      "椎名唯華"
    ],
    "points": 40
  },
  {
    "id": "px-480ef7698e",
    "title": "さくゆいリゼアン",
    "members": [
      "笹木咲",
      "椎名唯華",
      "アンジュ・カトリーナ",
      "リゼ・ヘルエスタ"
    ],
    "points": 80
  },
  {
    "id": "px-559ec755b9",
    "title": "サクラトナ",
    "members": [
      "桜凛月",
      "ラトナ・プティ"
    ],
    "points": 40
  },
  {
    "id": "px-0cc43ede19",
    "title": "ざぶぅん",
    "members": [
      "緋八マナ",
      "伊波ライ"
    ],
    "points": 40
  },
  {
    "id": "px-b418b6b2a0",
    "title": "さらにゃんだー",
    "members": [
      "十河ののは",
      "猫屋敷美紅"
    ],
    "points": 40
  },
  {
    "id": "px-98b649d992",
    "title": "サロメンゴ",
    "members": [
      "周央サンゴ",
      "壱百満天原サロメ"
    ],
    "points": 40
  },
  {
    "id": "px-6d3a510998",
    "title": "さんばか",
    "members": [
      "戌亥とこ",
      "アンジュ・カトリーナ",
      "リゼ・ヘルエスタ"
    ],
    "points": 60
  },
  {
    "id": "px-9a3b534cb0",
    "title": "さんばかJK組",
    "members": [
      "月ノ美兎",
      "樋口楓",
      "静凛",
      "リゼ・ヘルエスタ",
      "アンジュ・カトリーナ",
      "戌亥とこ"
    ],
    "points": 100
  },
  {
    "id": "px-d117f0f831",
    "title": "さんばきゅらす",
    "members": [
      "戌亥とこ",
      "アンジュ・カトリーナ",
      "リゼ・ヘルエスタ",
      "天ヶ瀬むゆ",
      "先斗寧",
      "海妹四葉"
    ],
    "points": 100
  },
  {
    "id": "px-31fff9f050",
    "title": "さんぷれっ",
    "members": [
      "本間ひまわり",
      "ラトナ・プティ"
    ],
    "points": 40
  },
  {
    "id": "px-91e14e06d6",
    "title": "しぃせん組",
    "members": [
      "椎名唯華",
      "郡道美玲"
    ],
    "points": 40
  },
  {
    "id": "px-38e3afa416",
    "title": "しぃラボ",
    "members": [
      "椎名唯華",
      "葉加瀬冬雪"
    ],
    "points": 40
  },
  {
    "id": "px-808ae2c4ee",
    "title": "しぇあぱぴ",
    "members": [
      "レイン・パターソン",
      "海妹四葉"
    ],
    "points": 40
  },
  {
    "id": "px-25300117ff",
    "title": "ジェイドリウム",
    "members": [
      "北小路ヒスイ",
      "西園チグサ"
    ],
    "points": 40
  },
  {
    "id": "px-ed90a8a891",
    "title": "しかばねぱんだ",
    "members": [
      "赤羽葉子",
      "緑仙"
    ],
    "points": 40
  },
  {
    "id": "px-f4d0a5b2be",
    "title": "ししじゅうろく",
    "members": [
      "海妹四葉",
      "四季凪アキラ"
    ],
    "points": 40
  },
  {
    "id": "px-d8200f14d1",
    "title": "ししトワ",
    "members": [
      "獅白ぼたん",
      "常闇トワ"
    ],
    "points": 40
  },
  {
    "id": "px-138e6b3e96",
    "title": "ししポル",
    "members": [
      "獅白ぼたん",
      "尾丸ポルカ"
    ],
    "points": 40
  },
  {
    "id": "px-2d68a2426b",
    "title": "ししラミ",
    "members": [
      "獅白ぼたん",
      "雪花ラミィ"
    ],
    "points": 40
  },
  {
    "id": "px-d55ad847d6",
    "title": "ししるいるい",
    "members": [
      "獅白ぼたん",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-cd11033531",
    "title": "ししわた",
    "members": [
      "獅白ぼたん",
      "角巻わため"
    ],
    "points": 40
  },
  {
    "id": "px-cf23b84e3f",
    "title": "ししわたポルーナ",
    "members": [
      "獅白ぼたん",
      "角巻わため",
      "尾丸ポルカ",
      "姫森ルーナ"
    ],
    "points": 80
  },
  {
    "id": "px-104c292e78",
    "title": "しののの",
    "members": [
      "十河ののは",
      "夜牛詩乃"
    ],
    "points": 40
  },
  {
    "id": "px-a7deac3449",
    "title": "しばカルタ",
    "members": [
      "黒井しば",
      "山神カルタ"
    ],
    "points": 40
  },
  {
    "id": "px-abf8d8c188",
    "title": "しまべこ",
    "members": [
      "星導ショウ",
      "緋八マナ",
      "早乙女ベリー",
      "天宮こころ"
    ],
    "points": 80
  },
  {
    "id": "px-1dfbd666a7",
    "title": "しゃちいぬ",
    "members": [
      "沙花叉クロヱ",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-4ffd065233",
    "title": "ジャンバラヤ～ズ",
    "members": [
      "鏑木ろこ",
      "七瀬すず菜"
    ],
    "points": 40
  },
  {
    "id": "px-7c90c66d8b",
    "title": "しゅがれあ",
    "members": [
      "シスター・クレア",
      "司賀りこ"
    ],
    "points": 40
  },
  {
    "id": "px-bfd576a329",
    "title": "しゅぴなで",
    "members": [
      "水宮枢",
      "音乃瀬奏"
    ],
    "points": 40
  },
  {
    "id": "px-0119365608",
    "title": "しゅぴマリ",
    "members": [
      "水宮枢",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-8da1f1018f",
    "title": "ジョークレア",
    "members": [
      "シスター・クレア",
      "ジョー・力一"
    ],
    "points": 40
  },
  {
    "id": "px-adcc122880",
    "title": "ジョ烏風亭",
    "members": [
      "ジョー・力一",
      "儒烏風亭らでん"
    ],
    "points": 40
  },
  {
    "id": "px-213d5ec71b",
    "title": "しらす牛勝丼",
    "members": [
      "司賀りこ",
      "夜牛詩乃",
      "白砂あやね"
    ],
    "points": 60
  },
  {
    "id": "px-9ad7e332ba",
    "title": "スイートムーンなり!",
    "members": [
      "天宮こころ",
      "空星きらめ",
      "ヤン・ナリ"
    ],
    "points": 60
  },
  {
    "id": "px-e7d7761118",
    "title": "すいスバ",
    "members": [
      "星街すいせい",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-41b22a2760",
    "title": "すいマリ",
    "members": [
      "星街すいせい",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-4d9d584979",
    "title": "すうころ",
    "members": [
      "戌神ころね",
      "水宮枢"
    ],
    "points": 40
  },
  {
    "id": "px-f647be8ad8",
    "title": "すうはあ",
    "members": [
      "赤井はあと",
      "水宮枢"
    ],
    "points": 40
  },
  {
    "id": "px-2f10eca44f",
    "title": "すーぱーかりすまにーと",
    "members": [
      "小清水透",
      "石神のぞみ"
    ],
    "points": 40
  },
  {
    "id": "px-98ff3d1087",
    "title": "スーパー銭湯しぐれ",
    "members": [
      "鷹宮リオン",
      "エリー・コニファー",
      "グウェル・オス・ガール",
      "鏑木ろこ"
    ],
    "points": 80
  },
  {
    "id": "px-accff79149",
    "title": "すうみこ",
    "members": [
      "さくらみこ",
      "水宮枢"
    ],
    "points": 40
  },
  {
    "id": "px-6598ef8788",
    "title": "すうリオ",
    "members": [
      "響咲リオナ",
      "水宮枢"
    ],
    "points": 40
  },
  {
    "id": "px-56747110cd",
    "title": "スカイスクレープ",
    "members": [
      "魔使マオ",
      "イブラヒム",
      "天ヶ瀬むゆ",
      "渡会雲雀"
    ],
    "points": 80
  },
  {
    "id": "px-5702990b79",
    "title": "ずきゅばっきゅん",
    "members": [
      "夕陽リリ",
      "本間ひまわり",
      "奈羅花",
      "獅子堂あかり"
    ],
    "points": 80
  },
  {
    "id": "px-40b7335f8d",
    "title": "すけべーっくす",
    "members": [
      "える",
      "郡道美玲",
      "アンジュ・カトリーナ"
    ],
    "points": 60
  },
  {
    "id": "px-a85337481f",
    "title": "すこぼし",
    "members": [
      "健屋花那",
      "星川サラ"
    ],
    "points": 40
  },
  {
    "id": "px-bb07baee66",
    "title": "すこやかラボ",
    "members": [
      "葉加瀬冬雪",
      "健屋花那"
    ],
    "points": 40
  },
  {
    "id": "px-9ea2ee4ca6",
    "title": "すこらび",
    "members": [
      "壱百満天原サロメ",
      "ソフィア・ヴァレンタイン"
    ],
    "points": 40
  },
  {
    "id": "px-e17202d01c",
    "title": "スターアニマル",
    "members": [
      "大空スバル",
      "ときのそら",
      "星街すいせい",
      "尾丸ポルカ",
      "博衣こより",
      "沙花叉クロヱ"
    ],
    "points": 100
  },
  {
    "id": "px-5c0375345f",
    "title": "すとろべあ",
    "members": [
      "宇志海いちご",
      "森中花咲"
    ],
    "points": 40
  },
  {
    "id": "px-463330270b",
    "title": "ストロベル",
    "members": [
      "宇志海いちご",
      "ベルモンド・バンデラス"
    ],
    "points": 40
  },
  {
    "id": "px-3732c97964",
    "title": "すぱい☆どりーむ",
    "members": [
      "天ヶ瀬むゆ",
      "四季凪アキラ"
    ],
    "points": 40
  },
  {
    "id": "px-7a6f2c55b3",
    "title": "すぱいしー",
    "members": [
      "小清水透",
      "ソフィア・ヴァレンタイン"
    ],
    "points": 40
  },
  {
    "id": "px-24ac238d46",
    "title": "スパイスラブ",
    "members": [
      "大空スバル",
      "湊あくあ",
      "兎田ぺこら"
    ],
    "points": 60
  },
  {
    "id": "px-f656f6c93f",
    "title": "スバおか",
    "members": [
      "大空スバル",
      "猫又おかゆ"
    ],
    "points": 40
  },
  {
    "id": "px-da4be38ecf",
    "title": "すばおかみょーん",
    "members": [
      "大空スバル",
      "猫又おかゆ",
      "大神ミオ"
    ],
    "points": 60
  },
  {
    "id": "px-2a1817d0c7",
    "title": "スバころ",
    "members": [
      "大空スバル",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-829d1a13db",
    "title": "スバころみぉーん",
    "members": [
      "大空スバル",
      "戌神ころね",
      "大神ミオ"
    ],
    "points": 60
  },
  {
    "id": "px-172e2dd89a",
    "title": "スバちょこういわた",
    "members": [
      "大空スバル",
      "癒月ちょこ",
      "しぐれうい",
      "角巻わため"
    ],
    "points": 80
  },
  {
    "id": "px-9be612b3a9",
    "title": "スバちょこルーナ",
    "members": [
      "大空スバル",
      "癒月ちょこ",
      "姫森ルーナ"
    ],
    "points": 60
  },
  {
    "id": "px-c66b739b4e",
    "title": "スバぼた",
    "members": [
      "大空スバル",
      "獅白ぼたん"
    ],
    "points": 40
  },
  {
    "id": "px-285da0b763",
    "title": "スバラミ",
    "members": [
      "大空スバル",
      "雪花ラミィ"
    ],
    "points": 40
  },
  {
    "id": "px-95af64d8b1",
    "title": "スバルーナ",
    "members": [
      "大空スバル",
      "姫森ルーナ"
    ],
    "points": 40
  },
  {
    "id": "px-94bb7ab508",
    "title": "スバるし",
    "members": [
      "大空スバル",
      "潤羽るしあ"
    ],
    "points": 40
  },
  {
    "id": "px-1408f91851",
    "title": "スバロボ",
    "members": [
      "大空スバル",
      "ロボ子さん"
    ],
    "points": 40
  },
  {
    "id": "px-cf6cd524e2",
    "title": "スピンゴ",
    "members": [
      "周央サンゴ",
      "北小路ヒスイ"
    ],
    "points": 40
  },
  {
    "id": "px-f1cae77b13",
    "title": "すぷれあ",
    "members": [
      "皇れお",
      "篠宮ゆの",
      "城瀬いすみ",
      "花籠つばさ"
    ],
    "points": 80
  },
  {
    "id": "px-1e80a7940f",
    "title": "スローンズ",
    "members": [
      "アクシア・クローネ",
      "ローレン・イロアス"
    ],
    "points": 40
  },
  {
    "id": "px-d3199218fa",
    "title": "セクスィー色に染まらなイカ?",
    "members": [
      "白雪巴",
      "オリバー・エバンス",
      "七瀬すず菜",
      "蝸堂みかる"
    ],
    "points": 80
  },
  {
    "id": "px-495ed7b4c4",
    "title": "せせらぎ組",
    "members": [
      "海妹四葉",
      "鏑木ろこ",
      "四季凪アキラ",
      "セラフ・ダズルガーデン"
    ],
    "points": 80
  },
  {
    "id": "px-b25cffbf85",
    "title": "セト神",
    "members": [
      "瀬戸美夜子",
      "神田笑一"
    ],
    "points": 40
  },
  {
    "id": "px-dfbc58a439",
    "title": "せんべろ",
    "members": [
      "社築",
      "五十嵐梨花",
      "星導ショウ",
      "伊波ライ"
    ],
    "points": 80
  },
  {
    "id": "px-6287068880",
    "title": "そあろ",
    "members": [
      "ときのそら",
      "AZKi",
      "ロボ子さん"
    ],
    "points": 60
  },
  {
    "id": "px-5c474c0a46",
    "title": "そとべこ",
    "members": [
      "ソフィア・ヴァレンタイン",
      "立伝都々",
      "司賀りこ",
      "早乙女ベリー"
    ],
    "points": 80
  },
  {
    "id": "px-225ee7e62e",
    "title": "そふぃとと",
    "members": [
      "ソフィア・ヴァレンタイン",
      "立伝都々"
    ],
    "points": 40
  },
  {
    "id": "px-9433d8734b",
    "title": "そふぃととななきさ",
    "members": [
      "ソフィア・ヴァレンタイン",
      "立伝都々",
      "珠乃井ナナ",
      "綺沙良"
    ],
    "points": 80
  },
  {
    "id": "px-a707e93fa9",
    "title": "ソフィと健屋",
    "members": [
      "健屋花那",
      "ソフィア・ヴァレンタイン"
    ],
    "points": 40
  },
  {
    "id": "px-301b7ecd84",
    "title": "そふぃめる",
    "members": [
      "ソフィア・ヴァレンタイン",
      "倉持めると"
    ],
    "points": 40
  },
  {
    "id": "px-eb0ec9058e",
    "title": "ソフィりか",
    "members": [
      "五十嵐梨花",
      "ソフィア・ヴァレンタイン"
    ],
    "points": 40
  },
  {
    "id": "px-9be7243f2f",
    "title": "そふぃろこ",
    "members": [
      "鏑木ろこ",
      "ソフィア・ヴァレンタイン"
    ],
    "points": 40
  },
  {
    "id": "px-523e14c679",
    "title": "そまたま",
    "members": [
      "雲母たまこ",
      "酒寄颯馬"
    ],
    "points": 40
  },
  {
    "id": "px-1730587677",
    "title": "そらあお",
    "members": [
      "ときのそら",
      "富士葵"
    ],
    "points": 40
  },
  {
    "id": "px-f7696d6f70",
    "title": "そらとしゅば",
    "members": [
      "ときのそら",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-e2dfa3f9a1",
    "title": "そらぽる",
    "members": [
      "ときのそら",
      "尾丸ポルカ"
    ],
    "points": 40
  },
  {
    "id": "px-8c2cc75556",
    "title": "そらまつ",
    "members": [
      "ときのそら",
      "夏色まつり"
    ],
    "points": 40
  },
  {
    "id": "px-d317797263",
    "title": "そらみこ",
    "members": [
      "ときのそら",
      "さくらみこ"
    ],
    "points": 40
  },
  {
    "id": "px-2d52bdf5f3",
    "title": "そらロボ",
    "members": [
      "ときのそら",
      "ロボ子さん"
    ],
    "points": 40
  },
  {
    "id": "px-251da4f01b",
    "title": "そるとれいる",
    "members": [
      "本間ひまわり",
      "司賀りこ",
      "蝸堂みかる"
    ],
    "points": 60
  },
  {
    "id": "px-5f398eff6d",
    "title": "ソロデビュー組(0期生)",
    "members": [
      "ときのそら",
      "ロボ子さん",
      "さくらみこ",
      "星街すいせい",
      "AZKi"
    ],
    "points": 100
  },
  {
    "id": "px-f2b74bb6d9",
    "title": "ダイナ蝶",
    "members": [
      "ルイス・キャミー",
      "魔使マオ"
    ],
    "points": 40
  },
  {
    "id": "px-89d4f9489c",
    "title": "たかのぞみ",
    "members": [
      "鷹宮リオン",
      "石神のぞみ"
    ],
    "points": 40
  },
  {
    "id": "px-1cadfab06d",
    "title": "たかマリ",
    "members": [
      "宝鐘マリン",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-774d97c177",
    "title": "タバコと香水とリップ",
    "members": [
      "桜凛月",
      "レオス・ヴィンセント",
      "天ヶ瀬むゆ"
    ],
    "points": 60
  },
  {
    "id": "px-084f223586",
    "title": "ダブルスリーブ",
    "members": [
      "社築",
      "加賀美ハヤト"
    ],
    "points": 40
  },
  {
    "id": "px-e669c0ee51",
    "title": "ダブルデート♡",
    "members": [
      "樋口楓",
      "戌亥とこ",
      "星川サラ",
      "フレン・E・ルスタリオ"
    ],
    "points": 80
  },
  {
    "id": "px-8b5b4762e1",
    "title": "たまごさらだ",
    "members": [
      "七瀬すず菜",
      "雲母たまこ"
    ],
    "points": 40
  },
  {
    "id": "px-6fd7a776bb",
    "title": "たまりこ",
    "members": [
      "文野環",
      "司賀りこ"
    ],
    "points": 40
  },
  {
    "id": "px-14224998d5",
    "title": "たまンゴ",
    "members": [
      "文野環",
      "周央サンゴ"
    ],
    "points": 40
  },
  {
    "id": "px-8c0b4bdd47",
    "title": "たみゃみー",
    "members": [
      "天宮こころ",
      "ミラン・ケストレル",
      "雲母たまこ"
    ],
    "points": 60
  },
  {
    "id": "px-1f362b0b56",
    "title": "タメナンデス",
    "members": [
      "長尾景",
      "オリバー・エバンス"
    ],
    "points": 40
  },
  {
    "id": "px-5686be2ee8",
    "title": "だるねむ",
    "members": [
      "酒寄颯馬",
      "渚トラウト"
    ],
    "points": 40
  },
  {
    "id": "px-b24b8c01a5",
    "title": "だるねむえりぶり",
    "members": [
      "酒寄颯馬",
      "渚トラウト",
      "一橋綾人",
      "五木左京"
    ],
    "points": 80
  },
  {
    "id": "px-67e801be0c",
    "title": "ダレパンダ",
    "members": [
      "笹木咲",
      "ベルモンド・バンデラス"
    ],
    "points": 40
  },
  {
    "id": "px-c39a9e84de",
    "title": "ちーかざちー",
    "members": [
      "勇気ちひろ",
      "森中花咲"
    ],
    "points": 40
  },
  {
    "id": "px-e2109a38c6",
    "title": "ちーハジ",
    "members": [
      "勇気ちひろ",
      "渋谷ハジメ"
    ],
    "points": 40
  },
  {
    "id": "px-da839227b6",
    "title": "チームIDD",
    "members": [
      "ドーラ",
      "シスター・クレア",
      "山神カルタ",
      "東堂コハク",
      "レイン・パターソン",
      "海妹四葉"
    ],
    "points": 100
  },
  {
    "id": "px-1be1ee9abf",
    "title": "チームたにん",
    "members": [
      "花畑チャイカ",
      "リゼ・ヘルエスタ",
      "社築",
      "魔界ノりりむ"
    ],
    "points": 80
  },
  {
    "id": "px-0480638712",
    "title": "ちーむぷりてぃ♡",
    "members": [
      "海妹四葉",
      "獅子堂あかり",
      "七瀬すず菜",
      "雲母たまこ"
    ],
    "points": 80
  },
  {
    "id": "px-443e47228a",
    "title": "チームベビパ",
    "members": [
      "月ノ美兎",
      "える",
      "夜見れな",
      "星川サラ",
      "グウェル・オス・ガール",
      "長尾景"
    ],
    "points": 100
  },
  {
    "id": "px-3c17160359",
    "title": "チーム花園",
    "members": [
      "不破湊",
      "西園チグサ",
      "先斗寧",
      "Reimu Endou"
    ],
    "points": 80
  },
  {
    "id": "px-9f9b5cd738",
    "title": "ちーむ限界生活",
    "members": [
      "夜牛詩乃",
      "蝸堂みかる"
    ],
    "points": 40
  },
  {
    "id": "px-e05d436abc",
    "title": "チーム名が決まらねェ!",
    "members": [
      "社築",
      "桜凛月",
      "小野町春香",
      "愛園愛美",
      "フレン・E・ルスタリオ",
      "オリバー・エバンス"
    ],
    "points": 100
  },
  {
    "id": "px-482998d0c1",
    "title": "ちぇりーぺぇ",
    "members": [
      "アンジュ・カトリーナ",
      "ニュイ・ソシエール"
    ],
    "points": 40
  },
  {
    "id": "px-706ae5e93b",
    "title": "ちぐさんご",
    "members": [
      "周央サンゴ",
      "西園チグサ"
    ],
    "points": 40
  },
  {
    "id": "px-770cf3c4b9",
    "title": "ちぐにゃら",
    "members": [
      "奈羅花",
      "西園チグサ"
    ],
    "points": 40
  },
  {
    "id": "px-13e1c279c0",
    "title": "チグパタ",
    "members": [
      "西園チグサ",
      "レイン・パターソン"
    ],
    "points": 40
  },
  {
    "id": "px-2a0656d721",
    "title": "チグハック",
    "members": [
      "東堂コハク",
      "西園チグサ"
    ],
    "points": 40
  },
  {
    "id": "px-7880c0a8ba",
    "title": "チグはぴ",
    "members": [
      "西園チグサ",
      "海妹四葉"
    ],
    "points": 40
  },
  {
    "id": "px-76c9934142",
    "title": "ちぐひば",
    "members": [
      "西園チグサ",
      "渡会雲雀"
    ],
    "points": 40
  },
  {
    "id": "px-a04559ecf0",
    "title": "チグぽん",
    "members": [
      "西園チグサ",
      "先斗寧"
    ],
    "points": 40
  },
  {
    "id": "px-7627c11745",
    "title": "ちちげやまいもと",
    "members": [
      "舞元啓介",
      "アンジュ・カトリーナ",
      "葉山舞鈴",
      "ニュイ・ソシエール"
    ],
    "points": 80
  },
  {
    "id": "px-5671b00e17",
    "title": "ちちげやまいもとりきいち",
    "members": [
      "舞元啓介",
      "ジョー・力一",
      "アンジュ・カトリーナ",
      "葉山舞鈴",
      "ニュイ・ソシエール"
    ],
    "points": 100
  },
  {
    "id": "px-fe2077ab5e",
    "title": "ちとでびる",
    "members": [
      "久遠千歳",
      "でびでび・でびる"
    ],
    "points": 40
  },
  {
    "id": "px-7a80f08367",
    "title": "ちとロア",
    "members": [
      "久遠千歳",
      "夢月ロア"
    ],
    "points": 40
  },
  {
    "id": "px-e8a7af97b8",
    "title": "ちはニコ",
    "members": [
      "輪堂千速",
      "虎金妃笑虎"
    ],
    "points": 40
  },
  {
    "id": "px-e3b375fab0",
    "title": "ちはリオ",
    "members": [
      "輪堂千速",
      "響咲リオナ"
    ],
    "points": 40
  },
  {
    "id": "px-5d4ea56f55",
    "title": "ちまりこ",
    "members": [
      "町田ちま",
      "司賀りこ"
    ],
    "points": 40
  },
  {
    "id": "px-3c1f11bfac",
    "title": "ちゃおにぱ",
    "members": [
      "雲母たまこ",
      "渚トラウト"
    ],
    "points": 40
  },
  {
    "id": "px-ba5d335f35",
    "title": "ちゃまとねね",
    "members": [
      "赤井はあと",
      "桃鈴ねね"
    ],
    "points": 40
  },
  {
    "id": "px-f541b7dcf5",
    "title": "ちゃまなのら",
    "members": [
      "赤井はあと",
      "姫森ルーナ"
    ],
    "points": 40
  },
  {
    "id": "px-6305d5c674",
    "title": "ちゃりーん",
    "members": [
      "樋口楓",
      "花畑チャイカ",
      "夜見れな",
      "魔使マオ"
    ],
    "points": 80
  },
  {
    "id": "px-c584972167",
    "title": "チューリップ組",
    "members": [
      "早瀬走",
      "健屋花那",
      "シェリン・バーガンディ"
    ],
    "points": 60
  },
  {
    "id": "px-26ca0750e4",
    "title": "ちゅりゅーん",
    "members": [
      "樋口楓",
      "夜見れな",
      "魔使マオ"
    ],
    "points": 60
  },
  {
    "id": "px-40ba12ca17",
    "title": "ちょこスバ",
    "members": [
      "癒月ちょこ",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-1ee7283f4e",
    "title": "ちょまみゃ",
    "members": [
      "天宮こころ",
      "ルンルン"
    ],
    "points": 40
  },
  {
    "id": "px-68df4e36c4",
    "title": "ちょまりこ",
    "members": [
      "司賀りこ",
      "ルンルン"
    ],
    "points": 40
  },
  {
    "id": "px-609dad0d42",
    "title": "ちょろぼ",
    "members": [
      "癒月ちょこ",
      "ロボ子さん"
    ],
    "points": 40
  },
  {
    "id": "px-6a90b921a8",
    "title": "ちょろぽるでん",
    "members": [
      "癒月ちょこ",
      "ロボ子さん",
      "尾丸ポルカ",
      "儒烏風亭らでん"
    ],
    "points": 80
  },
  {
    "id": "px-d37a849685",
    "title": "ちりつも",
    "members": [
      "魔界ノりりむ",
      "久遠千歳"
    ],
    "points": 40
  },
  {
    "id": "px-d674a11585",
    "title": "つかしぃ",
    "members": [
      "天開司",
      "椎名唯華"
    ],
    "points": 40
  },
  {
    "id": "px-3a57d6da71",
    "title": "つづそぴ",
    "members": [
      "鈴鳴つづり",
      "宙科そぴあ"
    ],
    "points": 40
  },
  {
    "id": "px-4b9840f129",
    "title": "つぼはち",
    "members": [
      "角巻わため",
      "獅白ぼたん",
      "轟はじめ",
      "輪堂千速"
    ],
    "points": 80
  },
  {
    "id": "px-4e74a105c7",
    "title": "つよつよガルズ",
    "members": [
      "戌亥とこ",
      "倉持めると",
      "綺沙良",
      "早乙女ベリー"
    ],
    "points": 80
  },
  {
    "id": "px-1d9981d769",
    "title": "ティーム・ぎうどん",
    "members": [
      "葛葉",
      "春崎エアル",
      "エクス・アルビオ",
      "獅子堂あかり"
    ],
    "points": 80
  },
  {
    "id": "px-bec4291764",
    "title": "てかサーの姫",
    "members": [
      "海妹四葉",
      "七瀬すず菜"
    ],
    "points": 40
  },
  {
    "id": "px-008c9c2a44",
    "title": "デカマンダー",
    "members": [
      "熱千めら",
      "百灯キョーコ"
    ],
    "points": 40
  },
  {
    "id": "px-4b75c06284",
    "title": "デカ文字組",
    "members": [
      "七瀬すず菜",
      "早乙女ベリー",
      "渚トラウト"
    ],
    "points": 60
  },
  {
    "id": "px-8fab0eca2f",
    "title": "でこぼこ研究所",
    "members": [
      "桜凛月",
      "レオス・ヴィンセント"
    ],
    "points": 40
  },
  {
    "id": "px-993b97fb76",
    "title": "ですわバッテリー",
    "members": [
      "樋口楓",
      "壱百満天原サロメ"
    ],
    "points": 40
  },
  {
    "id": "px-ae90042886",
    "title": "でびガクっ！",
    "members": [
      "でびでび・でびる",
      "伏見ガク"
    ],
    "points": 40
  },
  {
    "id": "px-a6b2243a3b",
    "title": "でびとこ",
    "members": [
      "でびでび・でびる",
      "戌亥とこ"
    ],
    "points": 40
  },
  {
    "id": "px-6b143162da",
    "title": "デビメタ",
    "members": [
      "常闇トワ",
      "ロボ子さん"
    ],
    "points": 40
  },
  {
    "id": "px-cd115e6b60",
    "title": "でびもる",
    "members": [
      "でびでび・でびる",
      "轟はじめ"
    ],
    "points": 40
  },
  {
    "id": "px-191f97b803",
    "title": "でびリオン",
    "members": [
      "でびでび・でびる",
      "鷹宮リオン"
    ],
    "points": 40
  },
  {
    "id": "px-009a8061f5",
    "title": "でびるる",
    "members": [
      "でびでび・でびる",
      "鈴原るる"
    ],
    "points": 40
  },
  {
    "id": "px-24f714749e",
    "title": "でびるんるん",
    "members": [
      "でびでび・でびる",
      "ルンルン"
    ],
    "points": 40
  },
  {
    "id": "px-400b4d3d46",
    "title": "でび様と鷹女",
    "members": [
      "でびでび・でびる",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-516e17ec12",
    "title": "でろさら",
    "members": [
      "樋口楓",
      "星川サラ"
    ],
    "points": 40
  },
  {
    "id": "px-bdd1e50d7a",
    "title": "でろたま",
    "members": [
      "樋口楓",
      "文野環"
    ],
    "points": 40
  },
  {
    "id": "px-55ddea01be",
    "title": "でろちー",
    "members": [
      "樋口楓",
      "勇気ちひろ"
    ],
    "points": 40
  },
  {
    "id": "px-a4e63a7a85",
    "title": "でろもい",
    "members": [
      "樋口楓",
      "モイラ"
    ],
    "points": 40
  },
  {
    "id": "px-44423a86e8",
    "title": "でろもいちー",
    "members": [
      "樋口楓",
      "モイラ",
      "勇気ちひろ"
    ],
    "points": 60
  },
  {
    "id": "px-fbcea9e73b",
    "title": "デロロギ",
    "members": [
      "樋口楓",
      "轟京子",
      "ギルザレンⅢ世"
    ],
    "points": 60
  },
  {
    "id": "px-bb2fc2d5bd",
    "title": "でろンボ",
    "members": [
      "樋口楓",
      "桜凛月"
    ],
    "points": 40
  },
  {
    "id": "px-97059afabe",
    "title": "でんばぁじゃん",
    "members": [
      "魔界ノりりむ",
      "フレン・E・ルスタリオ",
      "弦月藤士郎"
    ],
    "points": 60
  },
  {
    "id": "px-8a9da0a04a",
    "title": "どあかどあま",
    "members": [
      "天宮こころ",
      "獅子堂あかり"
    ],
    "points": 40
  },
  {
    "id": "px-159e4ec0d8",
    "title": "とこアン",
    "members": [
      "戌亥とこ",
      "アンジュ・カトリーナ"
    ],
    "points": 40
  },
  {
    "id": "px-ba317e26d6",
    "title": "とこでびロア",
    "members": [
      "でびでび・でびる",
      "夢月ロア",
      "戌亥とこ"
    ],
    "points": 60
  },
  {
    "id": "px-e639cb1967",
    "title": "とこまち",
    "members": [
      "戌亥とこ",
      "星街すいせい"
    ],
    "points": 40
  },
  {
    "id": "px-0d07bd5774",
    "title": "とととナナナ",
    "members": [
      "立伝都々",
      "珠乃井ナナ"
    ],
    "points": 40
  },
  {
    "id": "px-0db957bed1",
    "title": "トライト",
    "members": [
      "勇気ちひろ",
      "宇志海いちご",
      "伏見ガク"
    ],
    "points": 60
  },
  {
    "id": "px-45c1a60fca",
    "title": "ドラひま",
    "members": [
      "ドーラ",
      "本間ひまわり"
    ],
    "points": 40
  },
  {
    "id": "px-00eba3a019",
    "title": "とらべら",
    "members": [
      "立伝都々",
      "ミラン・ケストレル",
      "早乙女ベリー",
      "渚トラウト"
    ],
    "points": 80
  },
  {
    "id": "px-beef484d10",
    "title": "トラベリんぐ",
    "members": [
      "早乙女ベリー",
      "渚トラウト"
    ],
    "points": 40
  },
  {
    "id": "px-33d3875035",
    "title": "トリガー",
    "members": [
      "剣持刀也",
      "夕陽リリ",
      "伏見ガク"
    ],
    "points": 60
  },
  {
    "id": "px-5900b2db48",
    "title": "トリプルハイボール",
    "members": [
      "葉山舞鈴",
      "葉加瀬冬雪",
      "赤城ウェン"
    ],
    "points": 60
  },
  {
    "id": "px-fc0fbf63e1",
    "title": "とろっこ組",
    "members": [
      "小清水透",
      "鏑木ろこ"
    ],
    "points": 40
  },
  {
    "id": "px-bd0ef064c8",
    "title": "トワおかみぉーん",
    "members": [
      "常闇トワ",
      "猫又おかゆ",
      "大神ミオ"
    ],
    "points": 60
  },
  {
    "id": "px-43cc955352",
    "title": "トワルイまつり",
    "members": [
      "常闇トワ",
      "鷹嶺ルイ",
      "夏色まつり"
    ],
    "points": 60
  },
  {
    "id": "px-5d02f3fbfb",
    "title": "ド葛本社",
    "members": [
      "ドーラ",
      "葛葉",
      "本間ひまわり",
      "社築"
    ],
    "points": 80
  },
  {
    "id": "px-7c8658202b",
    "title": "ド珍組",
    "members": [
      "大神ミオ",
      "白上フブキ",
      "さくらみこ",
      "大空スバル"
    ],
    "points": 80
  },
  {
    "id": "px-3b696c9300",
    "title": "ながおちぐ",
    "members": [
      "長尾景",
      "西園チグサ"
    ],
    "points": 40
  },
  {
    "id": "px-013b7bf1ff",
    "title": "なぎらき",
    "members": [
      "鏑木ろこ",
      "四季凪アキラ"
    ],
    "points": 40
  },
  {
    "id": "px-2321e89f26",
    "title": "なでナリ",
    "members": [
      "音乃瀬奏",
      "ヤン・ナリ"
    ],
    "points": 40
  },
  {
    "id": "px-18974e6c17",
    "title": "なでらで",
    "members": [
      "音乃瀬奏",
      "儒烏風亭らでん"
    ],
    "points": 40
  },
  {
    "id": "px-bcd4e69812",
    "title": "ナトナリ",
    "members": [
      "風楽奏斗",
      "ヤン・ナリ"
    ],
    "points": 40
  },
  {
    "id": "px-870c44cee3",
    "title": "なとリゼ",
    "members": [
      "リゼ・ヘルエスタ",
      "名取さな"
    ],
    "points": 40
  },
  {
    "id": "px-a001a3404b",
    "title": "ななきらおとめ",
    "members": [
      "七瀬すず菜",
      "早乙女ベリー",
      "雲母たまこ"
    ],
    "points": 60
  },
  {
    "id": "px-2113b5d503",
    "title": "ナナたすなな",
    "members": [
      "珠乃井ナナ",
      "七瀬すず菜"
    ],
    "points": 40
  },
  {
    "id": "px-40afe5b02b",
    "title": "ナナもね",
    "members": [
      "珠乃井ナナ",
      "梢桃音"
    ],
    "points": 40
  },
  {
    "id": "px-3b7d3b40e8",
    "title": "ナナもねたますず",
    "members": [
      "珠乃井ナナ",
      "梢桃音",
      "七瀬すず菜",
      "雲母たまこ"
    ],
    "points": 80
  },
  {
    "id": "px-57a15beec4",
    "title": "なのらとぺこら",
    "members": [
      "姫森ルーナ",
      "兎田ぺこら"
    ],
    "points": 40
  },
  {
    "id": "px-ddfbb6e930",
    "title": "にーと組",
    "members": [
      "小清水透",
      "獅子堂あかり"
    ],
    "points": 40
  },
  {
    "id": "px-bedbf87398",
    "title": "にじいろきゃんD→☆",
    "members": [
      "夕陽リリ",
      "森中花咲",
      "シスター・クレア",
      "花畑チャイカ",
      "でびでび・でびる",
      "桜凛月",
      "遠北千南"
    ],
    "points": 100
  },
  {
    "id": "px-d343d4b735",
    "title": "にじいろパルフェ",
    "members": [
      "える",
      "森中花咲",
      "シスター・クレア",
      "本間ひまわり",
      "雪城眞尋",
      "天ヶ瀬むゆ",
      "海妹四葉"
    ],
    "points": 100
  },
  {
    "id": "px-0f21af963a",
    "title": "にじうぉ～ず",
    "members": [
      "月ノ美兎",
      "樋口楓",
      "アンジュ・カトリーナ",
      "壱百満天原サロメ"
    ],
    "points": 80
  },
  {
    "id": "px-b006ba79b2",
    "title": "にじさんじ1期生出身",
    "members": [
      "月ノ美兎",
      "える",
      "樋口楓",
      "静凛",
      "渋谷ハジメ",
      "モイラ"
    ],
    "points": 100
  },
  {
    "id": "px-0509818445",
    "title": "にじさんじ5thAnniversaryズ",
    "members": [
      "椎名唯華",
      "レオス・ヴィンセント",
      "獅子堂あかり"
    ],
    "points": 60
  },
  {
    "id": "px-54e9380b58",
    "title": "にじさんじGALS",
    "members": [
      "樋口楓",
      "笹木咲",
      "椎名唯華",
      "鷹宮リオン"
    ],
    "points": 80
  },
  {
    "id": "px-21327ab82e",
    "title": "にじさんじTNT部",
    "members": [
      "桜凛月",
      "ベルモンド・バンデラス",
      "北小路ヒスイ",
      "レイン・パターソン",
      "先斗寧"
    ],
    "points": 100
  },
  {
    "id": "px-2111a402fb",
    "title": "にじさんじアベンジャーズ祭り",
    "members": [
      "渋谷ハジメ",
      "ドーラ",
      "でびでび・でびる",
      "ベルモンド・バンデラス",
      "ニュイ・ソシエール",
      "早瀬走"
    ],
    "points": 100
  },
  {
    "id": "px-6bb850f9a4",
    "title": "にじさんじオカルト研究部",
    "members": [
      "赤羽葉子",
      "森中花咲",
      "伏見ガク",
      "ギルザレンⅢ世"
    ],
    "points": 80
  },
  {
    "id": "px-84822271b1",
    "title": "にじさんじゴーミーズ",
    "members": [
      "エクス・アルビオ",
      "イブラヒム"
    ],
    "points": 40
  },
  {
    "id": "px-2c0ce4c4c8",
    "title": "にじさんじシャトーブリアン食べたい部",
    "members": [
      "舞元啓介",
      "桜凛月",
      "アルス・アルマル"
    ],
    "points": 60
  },
  {
    "id": "px-2f794d4435",
    "title": "にじさんじテニス部",
    "members": [
      "ドーラ",
      "花畑チャイカ",
      "社築",
      "緑仙",
      "健屋花那",
      "星川サラ"
    ],
    "points": 100
  },
  {
    "id": "px-bfb2714ebd",
    "title": "にじさんじのくじじゅうじ",
    "members": [
      "月ノ美兎",
      "える",
      "樋口楓",
      "静凛",
      "家長むぎ",
      "物述有栖",
      "剣持刀也"
    ],
    "points": 100
  },
  {
    "id": "px-bc979a3b63",
    "title": "にじさんじハーメルン",
    "members": [
      "花畑チャイカ",
      "鷹宮リオン",
      "ベルモンド・バンデラス",
      "獅子堂あかり",
      "倉持めると"
    ],
    "points": 100
  },
  {
    "id": "px-169bffce38",
    "title": "にじさんじバイト部",
    "members": [
      "赤城ウェン",
      "宇佐美リト",
      "星導ショウ",
      "叢雲カゲツ"
    ],
    "points": 80
  },
  {
    "id": "px-3786cb5f9d",
    "title": "にじさんじバスターズ",
    "members": [
      "剣持刀也",
      "花畑チャイカ",
      "笹木咲",
      "アンジュ・カトリーナ",
      "フレン・E・ルスタリオ",
      "周央サンゴ",
      "宇佐美リト",
      "榊ネス"
    ],
    "points": 100
  },
  {
    "id": "px-e3c40e6b01",
    "title": "にじさんじポン酢",
    "members": [
      "出雲霞",
      "ニュイ・ソシエール",
      "葉加瀬冬雪",
      "夜見れな"
    ],
    "points": 80
  },
  {
    "id": "px-19f6fcc8c5",
    "title": "にじさんじレトロゲーム部",
    "members": [
      "壱百満天原サロメ",
      "石神のぞみ"
    ],
    "points": 40
  },
  {
    "id": "px-acd08cc86a",
    "title": "にじさんじ異世界ファンタジー女子組",
    "members": [
      "リゼ・ヘルエスタ",
      "ニュイ・ソシエール",
      "アルス・アルマル",
      "フレン・E・ルスタリオ"
    ],
    "points": 80
  },
  {
    "id": "px-c49bdb3579",
    "title": "にじさんじ異世界組",
    "members": [
      "エクス・アルビオ",
      "アルス・アルマル",
      "フレン・E・ルスタリオ",
      "イブラヒム"
    ],
    "points": 80
  },
  {
    "id": "px-38536822c7",
    "title": "にじさんじ映画部",
    "members": [
      "でびでび・でびる",
      "ベルモンド・バンデラス",
      "ニュイ・ソシエール",
      "早瀬走"
    ],
    "points": 80
  },
  {
    "id": "px-7526071636",
    "title": "にじさんじ乙女ゲーム製作委員会",
    "members": [
      "緑仙",
      "ニュイ・ソシエール",
      "葉加瀬冬雪",
      "奈羅花"
    ],
    "points": 80
  },
  {
    "id": "px-333c1194b3",
    "title": "にじさんじ狂犬ズ",
    "members": [
      "町田ちま",
      "黒井しば"
    ],
    "points": 40
  },
  {
    "id": "px-47fa29381c",
    "title": "にじさんじ研究者組",
    "members": [
      "アンジュ・カトリーナ",
      "葉加瀬冬雪",
      "甲斐田晴",
      "レオス・ヴィンセント"
    ],
    "points": 80
  },
  {
    "id": "px-0d82a4c965",
    "title": "にじさんじ保護者会",
    "members": [
      "夢追翔",
      "葉加瀬冬雪",
      "加賀美ハヤト",
      "星川サラ"
    ],
    "points": 80
  },
  {
    "id": "px-064925fb3a",
    "title": "にじさんじ魔女集会",
    "members": [
      "勇気ちひろ",
      "鷹宮リオン",
      "ニュイ・ソシエール",
      "アルス・アルマル"
    ],
    "points": 80
  },
  {
    "id": "px-faa1fa94ad",
    "title": "にじさんじ恋愛相談室",
    "members": [
      "緑仙",
      "鷹宮リオン",
      "葉加瀬冬雪",
      "星川サラ"
    ],
    "points": 80
  },
  {
    "id": "px-cfb9a66be3",
    "title": "にじパチ部",
    "members": [
      "伏見ガク",
      "イブラヒム",
      "レイン・パターソン"
    ],
    "points": 60
  },
  {
    "id": "px-4a9577de9f",
    "title": "にじプロセカ部",
    "members": [
      "社築",
      "エリー・コニファー",
      "ドーラ",
      "轟京子"
    ],
    "points": 80
  },
  {
    "id": "px-bd51525e37",
    "title": "にじレジ",
    "members": [
      "椎名唯華",
      "花畑チャイカ"
    ],
    "points": 40
  },
  {
    "id": "px-c820f06858",
    "title": "にじレジ(真)",
    "members": [
      "椎名唯華",
      "花畑チャイカ",
      "夜見れな",
      "鏑木ろこ"
    ],
    "points": 80
  },
  {
    "id": "px-796f88028a",
    "title": "にじレジ(鏑)",
    "members": [
      "椎名唯華",
      "花畑チャイカ",
      "鏑木ろこ"
    ],
    "points": 60
  },
  {
    "id": "px-e4cbfe0478",
    "title": "にじワンず",
    "members": [
      "黒井しば",
      "栞葉るり"
    ],
    "points": 40
  },
  {
    "id": "px-32eff911e2",
    "title": "にゃんぐこーん",
    "members": [
      "猫又おかゆ",
      "白上フブキ"
    ],
    "points": 40
  },
  {
    "id": "px-4e186d65e0",
    "title": "にゃんござ",
    "members": [
      "猫又おかゆ",
      "風真いろは"
    ],
    "points": 40
  },
  {
    "id": "px-d7faff9510",
    "title": "にゃんたかーとらっく",
    "members": [
      "猫又おかゆ",
      "鷹嶺ルイ",
      "輪堂千速",
      "虎金妃笑虎"
    ],
    "points": 80
  },
  {
    "id": "px-dd4ca3fcf7",
    "title": "にゃんにゃん組",
    "members": [
      "響咲リオナ",
      "綺々羅々ヴィヴィ"
    ],
    "points": 40
  },
  {
    "id": "px-9b6fe9d0e0",
    "title": "ニュイる・オス・エール",
    "members": [
      "ニュイ・ソシエール",
      "グウェル・オス・ガール"
    ],
    "points": 40
  },
  {
    "id": "px-053661454f",
    "title": "ねいななはぴりこ",
    "members": [
      "先斗寧",
      "海妹四葉",
      "司賀りこ",
      "珠乃井ナナ"
    ],
    "points": 80
  },
  {
    "id": "px-d7c3b8d2fc",
    "title": "ネオポリ女子会",
    "members": [
      "秋雪こはく",
      "日ノ隈らん",
      "猫汰つな",
      "アキ・ローゼンタール"
    ],
    "points": 80
  },
  {
    "id": "px-c88273297d",
    "title": "ねこたか",
    "members": [
      "猫又おかゆ",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-10cd6970ab",
    "title": "ネッシージャンガ",
    "members": [
      "ローレン・イロアス",
      "レイン・パターソン",
      "石神のぞみ"
    ],
    "points": 60
  },
  {
    "id": "px-53082f5333",
    "title": "ねねあきころ",
    "members": [
      "桃鈴ねね",
      "アキ・ローゼンタール",
      "戌神ころね"
    ],
    "points": 60
  },
  {
    "id": "px-d8b50e5041",
    "title": "ねねあず",
    "members": [
      "桃鈴ねね",
      "AZKi"
    ],
    "points": 40
  },
  {
    "id": "px-8d80007efa",
    "title": "ねねねトワワ",
    "members": [
      "桃鈴ねね",
      "常闇トワ"
    ],
    "points": 40
  },
  {
    "id": "px-8617af7065",
    "title": "ねねぽる",
    "members": [
      "桃鈴ねね",
      "尾丸ポルカ"
    ],
    "points": 40
  },
  {
    "id": "px-eb60a29792",
    "title": "ねねマリ",
    "members": [
      "桃鈴ねね",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-fe2541e85e",
    "title": "ねねメルねるね",
    "members": [
      "夜空メル",
      "桃鈴ねね"
    ],
    "points": 40
  },
  {
    "id": "px-07bb9f57d1",
    "title": "ねねルイ",
    "members": [
      "桃鈴ねね",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-2e539010c3",
    "title": "ねぽっくす",
    "members": [
      "雪花ラミィ",
      "桃鈴ねね",
      "獅白ぼたん",
      "尾丸ポルカ",
      "ラプラス・ダークネス",
      "鷹嶺ルイ",
      "博衣こより",
      "風真いろは"
    ],
    "points": 100
  },
  {
    "id": "px-85c583aea1",
    "title": "ねぽふみオンエア",
    "members": [
      "桃鈴ねね",
      "尾丸ポルカ",
      "白上フブキ",
      "さくらみこ"
    ],
    "points": 80
  },
  {
    "id": "px-85bdc0a02d",
    "title": "ねぽらぼ",
    "members": [
      "雪花ラミィ",
      "桃鈴ねね",
      "獅白ぼたん",
      "尾丸ポルカ"
    ],
    "points": 80
  },
  {
    "id": "px-9bcaff8812",
    "title": "ねぽら風呂",
    "members": [
      "桃鈴ねね",
      "尾丸ポルカ",
      "雪花ラミィ"
    ],
    "points": 60
  },
  {
    "id": "px-dc89d7b98a",
    "title": "のぅそぉりぃ",
    "members": [
      "ベルモンド・バンデラス",
      "山神カルタ",
      "北見遊征",
      "猫屋敷美紅"
    ],
    "points": 80
  },
  {
    "id": "px-f424ace0b9",
    "title": "ノエココ",
    "members": [
      "白銀ノエル",
      "桐生ココ"
    ],
    "points": 40
  },
  {
    "id": "px-497f9956a9",
    "title": "ノエスバ",
    "members": [
      "白銀ノエル",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-5545dfc1cc",
    "title": "ノエちょこ",
    "members": [
      "白銀ノエル",
      "癒月ちょこ"
    ],
    "points": 40
  },
  {
    "id": "px-3fc94c9fd8",
    "title": "ノエなで",
    "members": [
      "白銀ノエル",
      "音乃瀬奏"
    ],
    "points": 40
  },
  {
    "id": "px-7626cd0708",
    "title": "ノエフレ",
    "members": [
      "白銀ノエル",
      "不知火フレア"
    ],
    "points": 40
  },
  {
    "id": "px-38c114e7ca",
    "title": "ノエぺこ",
    "members": [
      "白銀ノエル",
      "兎田ぺこら"
    ],
    "points": 40
  },
  {
    "id": "px-1c34bc7349",
    "title": "ノエマリ",
    "members": [
      "白銀ノエル",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-8781585b78",
    "title": "ノエラプ",
    "members": [
      "白銀ノエル",
      "ラプラス・ダークネス"
    ],
    "points": 40
  },
  {
    "id": "px-f9e6f7a4bf",
    "title": "ノエラミ",
    "members": [
      "白銀ノエル",
      "雪花ラミィ"
    ],
    "points": 40
  },
  {
    "id": "px-d78cc0cf3b",
    "title": "のぞめる",
    "members": [
      "石神のぞみ",
      "倉持めると"
    ],
    "points": 40
  },
  {
    "id": "px-71ce33e85c",
    "title": "ノックアウトGGジジィ",
    "members": [
      "葛葉",
      "社築",
      "不破湊",
      "獅子堂あかり"
    ],
    "points": 80
  },
  {
    "id": "px-cec087d1d1",
    "title": "ののとみか",
    "members": [
      "十河ののは",
      "蝸堂みかる"
    ],
    "points": 40
  },
  {
    "id": "px-4250c27ca9",
    "title": "のべりこ",
    "members": [
      "鏑木ろこ",
      "司賀りこ",
      "早乙女ベリー"
    ],
    "points": 60
  },
  {
    "id": "px-2905ec6bbd",
    "title": "のろめるてぃきっす",
    "members": [
      "鏑木ろこ",
      "石神のぞみ",
      "倉持めると"
    ],
    "points": 60
  },
  {
    "id": "px-79aa688c2a",
    "title": "はぁと組",
    "members": [
      "勇気ちひろ",
      "物述有栖"
    ],
    "points": 40
  },
  {
    "id": "px-3b0bc4793f",
    "title": "はありり",
    "members": [
      "赤井はあと",
      "一条莉々華"
    ],
    "points": 40
  },
  {
    "id": "px-69395dbbab",
    "title": "はあわた",
    "members": [
      "赤井はあと",
      "角巻わため"
    ],
    "points": 40
  },
  {
    "id": "px-b64df9ff52",
    "title": "バカタレサーカス",
    "members": [
      "白上フブキ",
      "不知火フレア",
      "角巻わため",
      "尾丸ポルカ"
    ],
    "points": 80
  },
  {
    "id": "px-744a41a183",
    "title": "バカタレ共",
    "members": [
      "白上フブキ",
      "不知火フレア",
      "角巻わため"
    ],
    "points": 60
  },
  {
    "id": "px-0939c8341e",
    "title": "パター尊",
    "members": [
      "竜胆尊",
      "レイン・パターソン"
    ],
    "points": 40
  },
  {
    "id": "px-8a9d18616f",
    "title": "ぱちすたっ★",
    "members": [
      "緋八マナ",
      "星導ショウ"
    ],
    "points": 40
  },
  {
    "id": "px-9dec222165",
    "title": "ハッ・力一",
    "members": [
      "黛灰",
      "ジョー・力一"
    ],
    "points": 40
  },
  {
    "id": "px-eb4b5ffedb",
    "title": "ハッピートリガー",
    "members": [
      "家長むぎ",
      "剣持刀也",
      "夕陽リリ",
      "伏見ガク"
    ],
    "points": 80
  },
  {
    "id": "px-776a771802",
    "title": "はなまるぽんっ",
    "members": [
      "本間ひまわり",
      "アルス・アルマル",
      "緋八マナ"
    ],
    "points": 60
  },
  {
    "id": "px-a9cbec0b5c",
    "title": "ハニカムベリー",
    "members": [
      "先斗寧",
      "緋八マナ"
    ],
    "points": 40
  },
  {
    "id": "px-2e75ac2e8b",
    "title": "ばねおしぃりぃ",
    "members": [
      "赤羽葉子",
      "魔界ノりりむ",
      "椎名唯華"
    ],
    "points": 60
  },
  {
    "id": "px-6eb9a1aa5e",
    "title": "ババコーン",
    "members": [
      "宝鐘マリン",
      "白上フブキ"
    ],
    "points": 40
  },
  {
    "id": "px-0691ee0a16",
    "title": "ババドナ",
    "members": [
      "大空スバル",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-469bdeecc5",
    "title": "ハバババ",
    "members": [
      "紫咲シオン",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-91e60741d5",
    "title": "ババ共の寝起き",
    "members": [
      "紫咲シオン",
      "宝鐘マリン",
      "白上フブキ"
    ],
    "points": 60
  },
  {
    "id": "px-530541031f",
    "title": "ばぶどん",
    "members": [
      "夕刻ロベル",
      "影山シエン"
    ],
    "points": 40
  },
  {
    "id": "px-f7c5dcc168",
    "title": "バベル",
    "members": [
      "ベルモンド・バンデラス",
      "オリバー・エバンス"
    ],
    "points": 40
  },
  {
    "id": "px-e9734b2609",
    "title": "ハムタマゴドッグ",
    "members": [
      "町田ちま",
      "飛鳥ひな",
      "黒井しば"
    ],
    "points": 60
  },
  {
    "id": "px-6ba350c32a",
    "title": "はむぴえよ",
    "members": [
      "町田ちま",
      "ジョー・力一"
    ],
    "points": 40
  },
  {
    "id": "px-89a827b90a",
    "title": "はやまいもと",
    "members": [
      "葉山舞鈴",
      "舞元啓介"
    ],
    "points": 40
  },
  {
    "id": "px-922012cc3f",
    "title": "はやまお",
    "members": [
      "葉山舞鈴",
      "魔使マオ"
    ],
    "points": 40
  },
  {
    "id": "px-4ade0b975b",
    "title": "ハリオ家",
    "members": [
      "桜凛月",
      "ルイス・キャミー"
    ],
    "points": 40
  },
  {
    "id": "px-d03823e881",
    "title": "バリベロス",
    "members": [
      "戌亥とこ",
      "渡会雲雀"
    ],
    "points": 40
  },
  {
    "id": "px-1926f0e1ec",
    "title": "はるぶし",
    "members": [
      "春崎エアル",
      "伏見ガク"
    ],
    "points": 40
  },
  {
    "id": "px-25693cf34c",
    "title": "はるみや",
    "members": [
      "小野町春香",
      "瀬戸美夜子"
    ],
    "points": 40
  },
  {
    "id": "px-486047f8a7",
    "title": "ハワチョリスト",
    "members": [
      "轟京子",
      "エリー・コニファー"
    ],
    "points": 40
  },
  {
    "id": "px-0287890d0b",
    "title": "ぱんコウじょ",
    "members": [
      "笹木咲",
      "卯月コウ",
      "リゼ・ヘルエスタ"
    ],
    "points": 60
  },
  {
    "id": "px-d96977ea31",
    "title": "ばんちょこ",
    "members": [
      "轟はじめ",
      "癒月ちょこ"
    ],
    "points": 40
  },
  {
    "id": "px-ae09f889d0",
    "title": "パン屋ファミリー",
    "members": [
      "戌神ころね",
      "大神ミオ",
      "天音かなた"
    ],
    "points": 60
  },
  {
    "id": "px-b34805a690",
    "title": "びーぴーえむ",
    "members": [
      "オリバー・エバンス",
      "レオス・ヴィンセント",
      "レイン・パターソン"
    ],
    "points": 60
  },
  {
    "id": "px-cc077bd386",
    "title": "ぴぎゃしゅわ",
    "members": [
      "虎金妃笑虎",
      "水宮枢"
    ],
    "points": 40
  },
  {
    "id": "px-7bf29676d2",
    "title": "ひなちなちま",
    "members": [
      "飛鳥ひな",
      "遠北千南",
      "町田ちま"
    ],
    "points": 60
  },
  {
    "id": "px-23ef358633",
    "title": "ピビandポゥ",
    "members": [
      "フミ",
      "グウェル・オス・ガール"
    ],
    "points": 40
  },
  {
    "id": "px-74fc2a9210",
    "title": "ひましぃ",
    "members": [
      "本間ひまわり",
      "椎名唯華"
    ],
    "points": 40
  },
  {
    "id": "px-79df7d6798",
    "title": "ひまりこ",
    "members": [
      "本間ひまわり",
      "司賀りこ"
    ],
    "points": 40
  },
  {
    "id": "px-e553a88858",
    "title": "ひめさま",
    "members": [
      "笹木咲",
      "本間ひまわり",
      "童田明治",
      "アルス・アルマル"
    ],
    "points": 80
  },
  {
    "id": "px-1b89ebfac0",
    "title": "ひめべろす",
    "members": [
      "戌亥とこ",
      "リゼ・ヘルエスタ"
    ],
    "points": 40
  },
  {
    "id": "px-f859239947",
    "title": "ヒモと財布",
    "members": [
      "遠北千南",
      "矢車りね"
    ],
    "points": 40
  },
  {
    "id": "px-9f7939b2db",
    "title": "びゅーてぃーぴーち",
    "members": [
      "綺沙良",
      "梢桃音"
    ],
    "points": 40
  },
  {
    "id": "px-441b2af46e",
    "title": "ひよこぱんつ",
    "members": [
      "笹木咲",
      "リゼ・ヘルエスタ"
    ],
    "points": 40
  },
  {
    "id": "px-6786153a90",
    "title": "ひよこまち",
    "members": [
      "飛鳥ひな",
      "町田ちま"
    ],
    "points": 40
  },
  {
    "id": "px-50faba7a7b",
    "title": "ぴわわ",
    "members": [
      "伏見ガク",
      "エリー・コニファー"
    ],
    "points": 40
  },
  {
    "id": "px-3ce6a3e875",
    "title": "ふぃことりすた",
    "members": [
      "ソフィア・ヴァレンタイン",
      "立伝都々",
      "司賀りこ",
      "梢桃音",
      "七瀬すず菜",
      "雲母たまこ"
    ],
    "points": 100
  },
  {
    "id": "px-d1a2245d55",
    "title": "ぷぎゃりて",
    "members": [
      "先斗寧",
      "五十嵐梨花",
      "立伝都々"
    ],
    "points": 60
  },
  {
    "id": "px-491c2210ed",
    "title": "ふたりは神様MaxDOG",
    "members": [
      "戌神ころね",
      "大神ミオ"
    ],
    "points": 40
  },
  {
    "id": "px-e78ba5b325",
    "title": "ぷてさら",
    "members": [
      "ラトナ・プティ",
      "星川サラ"
    ],
    "points": 40
  },
  {
    "id": "px-197bc3a2be",
    "title": "ぷてみこ",
    "members": [
      "竜胆尊",
      "ラトナ・プティ"
    ],
    "points": 40
  },
  {
    "id": "px-f8f06cc808",
    "title": "フブとしゅば",
    "members": [
      "白上フブキ",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-f974f5fe2b",
    "title": "フブポル",
    "members": [
      "白上フブキ",
      "尾丸ポルカ"
    ],
    "points": 40
  },
  {
    "id": "px-8501b4119d",
    "title": "フブミオ",
    "members": [
      "白上フブキ",
      "大神ミオ"
    ],
    "points": 40
  },
  {
    "id": "px-da64e14f16",
    "title": "フブみこ",
    "members": [
      "白上フブキ",
      "さくらみこ"
    ],
    "points": 40
  },
  {
    "id": "px-d02b8936d9",
    "title": "ふぶみこめっとさん",
    "members": [
      "白上フブキ",
      "さくらみこ",
      "星街すいせい"
    ],
    "points": 60
  },
  {
    "id": "px-d6d0d75c13",
    "title": "フブわた",
    "members": [
      "白上フブキ",
      "角巻わため"
    ],
    "points": 40
  },
  {
    "id": "px-2573e66d95",
    "title": "フミノ・E・ルスタマキ",
    "members": [
      "文野環",
      "フレン・E・ルスタリオ"
    ],
    "points": 40
  },
  {
    "id": "px-e79b759f15",
    "title": "ふみのとふみ",
    "members": [
      "文野環",
      "フミ"
    ],
    "points": 40
  },
  {
    "id": "px-87eb3b018a",
    "title": "フミぽん",
    "members": [
      "フミ",
      "先斗寧"
    ],
    "points": 40
  },
  {
    "id": "px-da295a0b39",
    "title": "ふゆれな",
    "members": [
      "葉加瀬冬雪",
      "夜見れな"
    ],
    "points": 40
  },
  {
    "id": "px-c0228006f6",
    "title": "ふらっふぃい",
    "members": [
      "黒井しば",
      "でびでび・でびる",
      "ルンルン"
    ],
    "points": 60
  },
  {
    "id": "px-0c06c94b20",
    "title": "ぷりずむりりっく！",
    "members": [
      "宇志海いちご",
      "家長むぎ",
      "勇気ちひろ"
    ],
    "points": 60
  },
  {
    "id": "px-ab9f257d3e",
    "title": "プリンあらどーも。",
    "members": [
      "黛灰",
      "相羽ういは"
    ],
    "points": 40
  },
  {
    "id": "px-33b6d69e57",
    "title": "ぷりんず",
    "members": [
      "勇気ちひろ",
      "桜凛月"
    ],
    "points": 40
  },
  {
    "id": "px-ced6258a16",
    "title": "ぶるーず",
    "members": [
      "黛灰",
      "アルス・アルマル",
      "相羽ういは"
    ],
    "points": 60
  },
  {
    "id": "px-3699ac366f",
    "title": "フルーツサラダ",
    "members": [
      "七瀬すず菜",
      "早乙女ベリー",
      "酒寄颯馬"
    ],
    "points": 60
  },
  {
    "id": "px-b3620e67a9",
    "title": "フルトイ",
    "members": [
      "フミ",
      "ルイス・キャミー",
      "白雪巴"
    ],
    "points": 60
  },
  {
    "id": "px-44a7b01c63",
    "title": "ふれあいぺっころね",
    "members": [
      "不知火フレア",
      "IRyS",
      "兎田ぺこら",
      "戌神ころね"
    ],
    "points": 80
  },
  {
    "id": "px-c86891c3cc",
    "title": "フレアイリス",
    "members": [
      "不知火フレア",
      "IRyS"
    ],
    "points": 40
  },
  {
    "id": "px-2eba80178f",
    "title": "フレイナ",
    "members": [
      "不知火フレア",
      "一伊那尓栖"
    ],
    "points": 40
  },
  {
    "id": "px-dcb69ab112",
    "title": "ブレスト軍",
    "members": [
      "勇気ちひろ",
      "宇志海いちご"
    ],
    "points": 40
  },
  {
    "id": "px-da751320f0",
    "title": "フレフレぽんぽん",
    "members": [
      "フレン・E・ルスタリオ",
      "先斗寧"
    ],
    "points": 40
  },
  {
    "id": "px-5ea53572b8",
    "title": "フレルーナ",
    "members": [
      "不知火フレア",
      "姫森ルーナ"
    ],
    "points": 40
  },
  {
    "id": "px-3c1faefe4e",
    "title": "フレンとこ",
    "members": [
      "フレン・E・ルスタリオ",
      "戌亥とこ"
    ],
    "points": 40
  },
  {
    "id": "px-0a337f6b97",
    "title": "ふわぐさ",
    "members": [
      "不破湊",
      "三枝明那"
    ],
    "points": 40
  },
  {
    "id": "px-e2872d13b5",
    "title": "ふわとこ",
    "members": [
      "戌亥とこ",
      "不破湊"
    ],
    "points": 40
  },
  {
    "id": "px-943807f190",
    "title": "フわンとこ",
    "members": [
      "戌亥とこ",
      "不破湊",
      "フレン・E・ルスタリオ"
    ],
    "points": 60
  },
  {
    "id": "px-877cf50ce9",
    "title": "ぶんしゅぴ",
    "members": [
      "轟はじめ",
      "水宮枢"
    ],
    "points": 40
  },
  {
    "id": "px-76f649ebc0",
    "title": "ふんわり組",
    "members": [
      "夜空メル",
      "白銀ノエル",
      "姫森ルーナ"
    ],
    "points": 60
  },
  {
    "id": "px-badf84c9a2",
    "title": "フ景罪",
    "members": [
      "フミ",
      "長尾景"
    ],
    "points": 40
  },
  {
    "id": "px-445708184c",
    "title": "べーこんれたすとまと",
    "members": [
      "獅白ぼたん",
      "鷹嶺ルイ",
      "常闇トワ"
    ],
    "points": 60
  },
  {
    "id": "px-2020a79a26",
    "title": "べーこんれたすとまとさんど",
    "members": [
      "獅白ぼたん",
      "鷹嶺ルイ",
      "常闇トワ",
      "星街すいせい"
    ],
    "points": 80
  },
  {
    "id": "px-111c748146",
    "title": "ぺこヴィヴィ",
    "members": [
      "兎田ぺこら",
      "綺々羅々ヴィヴィ"
    ],
    "points": 40
  },
  {
    "id": "px-d982812478",
    "title": "ぺこすい",
    "members": [
      "兎田ぺこら",
      "星街すいせい"
    ],
    "points": 40
  },
  {
    "id": "px-5187708d18",
    "title": "ぺこスバ",
    "members": [
      "兎田ぺこら",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-1e4e8627e9",
    "title": "ぺこマリ",
    "members": [
      "兎田ぺこら",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-a86afbbe0c",
    "title": "ぺこみこ",
    "members": [
      "兎田ぺこら",
      "さくらみこ"
    ],
    "points": 40
  },
  {
    "id": "px-8358a4efa0",
    "title": "ぺこラプ",
    "members": [
      "兎田ぺこら",
      "ラプラス・ダークネス"
    ],
    "points": 40
  },
  {
    "id": "px-f196fdb3e7",
    "title": "ぺこるし",
    "members": [
      "兎田ぺこら",
      "潤羽るしあ"
    ],
    "points": 40
  },
  {
    "id": "px-8030284d2f",
    "title": "べしゃり隊",
    "members": [
      "宇佐美リト",
      "緋八マナ"
    ],
    "points": 40
  },
  {
    "id": "px-33cbe35950",
    "title": "ぺっころね",
    "members": [
      "兎田ぺこら",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-be7bddf69e",
    "title": "ぺっころめっと",
    "members": [
      "兎田ぺこら",
      "戌神ころね",
      "星街すいせい"
    ],
    "points": 60
  },
  {
    "id": "px-52ccf4e84e",
    "title": "ヘブンガールズ",
    "members": [
      "勇気ちひろ",
      "モイラ"
    ],
    "points": 40
  },
  {
    "id": "px-b4ac21a306",
    "title": "べり～はっぴ～",
    "members": [
      "先斗寧",
      "海妹四葉"
    ],
    "points": 40
  },
  {
    "id": "px-8c0153a835",
    "title": "べりがりこ",
    "members": [
      "司賀りこ",
      "早乙女ベリー"
    ],
    "points": 40
  },
  {
    "id": "px-a7415bb74f",
    "title": "べりたま",
    "members": [
      "早乙女ベリー",
      "雲母たまこ"
    ],
    "points": 40
  },
  {
    "id": "px-d766bdd20b",
    "title": "べりろこ",
    "members": [
      "鏑木ろこ",
      "早乙女ベリー"
    ],
    "points": 40
  },
  {
    "id": "px-6208d9c81e",
    "title": "ベルアン",
    "members": [
      "ベルモンド・バンデラス",
      "アンジュ・カトリーナ"
    ],
    "points": 40
  },
  {
    "id": "px-8c451af4aa",
    "title": "べるーず",
    "members": [
      "ベルモンド・バンデラス",
      "黛灰",
      "アルス・アルマル",
      "相羽ういは"
    ],
    "points": 80
  },
  {
    "id": "px-67bff2cce5",
    "title": "ヘルエスタ兄妹",
    "members": [
      "花畑チャイカ",
      "リゼ・ヘルエスタ"
    ],
    "points": 40
  },
  {
    "id": "px-2383f74033",
    "title": "へんたいぱ〜ぷる",
    "members": [
      "猫又おかゆ",
      "ラプラス・ダークネス"
    ],
    "points": 40
  },
  {
    "id": "px-fb8a0353da",
    "title": "ホークポリス",
    "members": [
      "鷹嶺ルイ",
      "百灯キョーコ"
    ],
    "points": 40
  },
  {
    "id": "px-588e507c4a",
    "title": "ぽさんけ",
    "members": [
      "天宮こころ",
      "エリー・コニファー",
      "ラトナ・プティ"
    ],
    "points": 60
  },
  {
    "id": "px-e9376a8a98",
    "title": "ほしちゃま",
    "members": [
      "星川サラ",
      "赤井はあと"
    ],
    "points": 40
  },
  {
    "id": "px-0afe1b7202",
    "title": "ホシと探偵",
    "members": [
      "星川サラ",
      "シェリン・バーガンディ"
    ],
    "points": 40
  },
  {
    "id": "px-53b04f899e",
    "title": "ほしふれんず",
    "members": [
      "星川サラ",
      "フレン・E・ルスタリオ"
    ],
    "points": 40
  },
  {
    "id": "px-c6be8577c0",
    "title": "ホシミナイト",
    "members": [
      "星川サラ",
      "不破湊"
    ],
    "points": 40
  },
  {
    "id": "px-26095c0436",
    "title": "ぼたころ",
    "members": [
      "獅白ぼたん",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-666dea0595",
    "title": "ぽっぷん・パーラー",
    "members": [
      "ぷりん・らら・もーど",
      "ぽめろ・ぱんち"
    ],
    "points": 40
  },
  {
    "id": "px-0bbe1be06a",
    "title": "ぼでぃちか",
    "members": [
      "笹木咲",
      "葛葉",
      "椎名唯華",
      "不破湊",
      "小清水透"
    ],
    "points": 100
  },
  {
    "id": "px-4b40eedbd8",
    "title": "ぽとなる",
    "members": [
      "ルイス・キャミー",
      "先斗寧",
      "立伝都々",
      "珠乃井ナナ"
    ],
    "points": 80
  },
  {
    "id": "px-1d7774dcc8",
    "title": "ほにゅやぴ",
    "members": [
      "アンジュ・カトリーナ",
      "鏑木ろこ"
    ],
    "points": 40
  },
  {
    "id": "px-bc4bff9e14",
    "title": "ぽめとわらい",
    "members": [
      "山神カルタ",
      "東堂コハク",
      "先斗寧",
      "倉持めると"
    ],
    "points": 80
  },
  {
    "id": "px-ec336723f5",
    "title": "ポルーナ",
    "members": [
      "尾丸ポルカ",
      "姫森ルーナ"
    ],
    "points": 40
  },
  {
    "id": "px-42bee87111",
    "title": "ポルカオルカ",
    "members": [
      "尾丸ポルカ",
      "沙花叉クロヱ"
    ],
    "points": 40
  },
  {
    "id": "px-70f9c3a9dc",
    "title": "ホロdbd女子会",
    "members": [
      "癒月ちょこ",
      "ロボ子さん",
      "姫森ルーナ",
      "戌神ころね"
    ],
    "points": 80
  },
  {
    "id": "px-4dbd6d2b87",
    "title": "ホロギャング",
    "members": [
      "白上フブキ",
      "さくらみこ",
      "アキ・ローゼンタール"
    ],
    "points": 60
  },
  {
    "id": "px-0476790214",
    "title": "ホロゲラ隊",
    "members": [
      "鷹嶺ルイ",
      "IRyS",
      "戌神ころね",
      "獅白ぼたん"
    ],
    "points": 80
  },
  {
    "id": "px-dba76ee973",
    "title": "ホロスターズ1期生先行組",
    "members": [
      "花咲みやび",
      "鏡見キラ",
      "奏手イヅル"
    ],
    "points": 60
  },
  {
    "id": "px-a166bec6a1",
    "title": "ホロすぽカンパニー",
    "members": [
      "ロボ子さん",
      "八雲べに",
      "猫汰つな",
      "鷹嶺ルイ"
    ],
    "points": 80
  },
  {
    "id": "px-4a018bd27b",
    "title": "ホロピンクブルー",
    "members": [
      "雪花ラミィ",
      "さくらみこ",
      "星街すいせい",
      "姫森ルーナ"
    ],
    "points": 80
  },
  {
    "id": "px-1d1bbfa72b",
    "title": "ほろふぁいぶ",
    "members": [
      "獅白ぼたん",
      "雪花ラミィ",
      "尾丸ポルカ",
      "桃鈴ねね",
      "魔乃アロエ"
    ],
    "points": 100
  },
  {
    "id": "px-7851c5e2b4",
    "title": "ホロふぉーす",
    "members": [
      "天音かなた",
      "桐生ココ",
      "角巻わため",
      "常闇トワ",
      "姫森ルーナ"
    ],
    "points": 100
  },
  {
    "id": "px-252a87457b",
    "title": "ほろべいびー",
    "members": [
      "さくらみこ",
      "姫森ルーナ"
    ],
    "points": 40
  },
  {
    "id": "px-ceef70332c",
    "title": "ホロベイビーズ",
    "members": [
      "さくらみこ",
      "宝鐘マリン",
      "姫森ルーナ"
    ],
    "points": 60
  },
  {
    "id": "px-f67e31b1d6",
    "title": "ホロホラーは突然に",
    "members": [
      "ときのそら",
      "ロボ子さん",
      "ラプラス・ダークネス",
      "鷹嶺ルイ"
    ],
    "points": 80
  },
  {
    "id": "px-663caf258c",
    "title": "ホロライブ2期生",
    "members": [
      "湊あくあ",
      "紫咲シオン",
      "百鬼あやめ",
      "癒月ちょこ",
      "大空スバル"
    ],
    "points": 100
  },
  {
    "id": "px-5f7ab880c0",
    "title": "ホロライブゲーマーズ",
    "members": [
      "白上フブキ",
      "大神ミオ",
      "戌神ころね",
      "猫又おかゆ"
    ],
    "points": 80
  },
  {
    "id": "px-99fd2e1f90",
    "title": "ホロライブサイコパス四天王",
    "members": [
      "星街すいせい",
      "夏色まつり",
      "赤井はあと",
      "戌神ころね"
    ],
    "points": 80
  },
  {
    "id": "px-a7fa4c9298",
    "title": "ホロライブたらし四天王",
    "members": [
      "鷹嶺ルイ",
      "猫又おかゆ",
      "不知火フレア",
      "紫咲シオン"
    ],
    "points": 80
  },
  {
    "id": "px-aa3f7b0768",
    "title": "ホロライブの壺",
    "members": [
      "大神ミオ",
      "さくらみこ",
      "大空スバル"
    ],
    "points": 60
  },
  {
    "id": "px-bc0c7c20a5",
    "title": "ホロライブファンタジー",
    "members": [
      "兎田ぺこら",
      "潤羽るしあ",
      "不知火フレア",
      "白銀ノエル",
      "宝鐘マリン"
    ],
    "points": 100
  },
  {
    "id": "px-4cad8830fc",
    "title": "ホロライブレジスタンス",
    "members": [
      "湊あくあ",
      "猫又おかゆ",
      "赤井はあと",
      "桐生ココ"
    ],
    "points": 80
  },
  {
    "id": "px-20529f76fe",
    "title": "ホロ料理部",
    "members": [
      "博衣こより",
      "一条莉々華",
      "赤井はあと"
    ],
    "points": 60
  },
  {
    "id": "px-42288fcac3",
    "title": "ぽんセント",
    "members": [
      "レオス・ヴィンセント",
      "先斗寧"
    ],
    "points": 40
  },
  {
    "id": "px-92e9484709",
    "title": "ぽんぴりか",
    "members": [
      "本間ひまわり",
      "五十嵐梨花"
    ],
    "points": 40
  },
  {
    "id": "px-a9a6b40421",
    "title": "ホンマフワマリ",
    "members": [
      "本間ひまわり",
      "不破湊"
    ],
    "points": 40
  },
  {
    "id": "px-7ad6882fa7",
    "title": "まいごぷろず",
    "members": [
      "雪城眞尋",
      "相羽ういは"
    ],
    "points": 40
  },
  {
    "id": "px-a5105b314f",
    "title": "まがまがーず",
    "members": [
      "桃鈴ねね",
      "雪花ラミィ"
    ],
    "points": 40
  },
  {
    "id": "px-e815eae9d0",
    "title": "マグマシスターズ",
    "members": [
      "夜牛詩乃",
      "白砂あやね"
    ],
    "points": 40
  },
  {
    "id": "px-acb79bc98e",
    "title": "マジョマリーナ",
    "members": [
      "アンジュ・カトリーナ",
      "葉山舞鈴",
      "ニュイ・ソシエール"
    ],
    "points": 60
  },
  {
    "id": "px-9415e5cbcf",
    "title": "マジョマリティ",
    "members": [
      "葉山舞鈴",
      "ニュイ・ソシエール"
    ],
    "points": 40
  },
  {
    "id": "px-2437209b27",
    "title": "まちゅみこ",
    "members": [
      "夏色まつり",
      "さくらみこ"
    ],
    "points": 40
  },
  {
    "id": "px-4972d47405",
    "title": "まちゅらでん",
    "members": [
      "夏色まつり",
      "儒烏風亭らでん"
    ],
    "points": 40
  },
  {
    "id": "px-699d663d0d",
    "title": "マツカイ団",
    "members": [
      "卯月コウ",
      "リゼ・ヘルエスタ",
      "魔使マオ",
      "フレン・E・ルスタリオ"
    ],
    "points": 80
  },
  {
    "id": "px-ba63d15d19",
    "title": "まつシオ",
    "members": [
      "夏色まつり",
      "紫咲シオン"
    ],
    "points": 40
  },
  {
    "id": "px-74243f8542",
    "title": "まつトワ",
    "members": [
      "夏色まつり",
      "常闇トワ"
    ],
    "points": 40
  },
  {
    "id": "px-692100017b",
    "title": "まつりおな",
    "members": [
      "夏色まつり",
      "響咲リオナ"
    ],
    "points": 40
  },
  {
    "id": "px-37e125592b",
    "title": "マナテツ調査隊",
    "members": [
      "佐伯イッテツ",
      "緋八マナ"
    ],
    "points": 40
  },
  {
    "id": "px-2f7db59d09",
    "title": "まひまひきゅーけいちゅー",
    "members": [
      "雪城眞尋",
      "長尾景",
      "神成きゅぴ"
    ],
    "points": 60
  },
  {
    "id": "px-75f8f4c0de",
    "title": "マヒマヒリコート&スパスパ",
    "members": [
      "雪城眞尋",
      "石神のぞみ",
      "司賀りこ",
      "五木左京"
    ],
    "points": 80
  },
  {
    "id": "px-0aa17f55f2",
    "title": "まひむゆ",
    "members": [
      "雪城眞尋",
      "天ヶ瀬むゆ"
    ],
    "points": 40
  },
  {
    "id": "px-d53d7ef2c5",
    "title": "まひるる",
    "members": [
      "雪城眞尋",
      "鈴原るる"
    ],
    "points": 40
  },
  {
    "id": "px-1d9f0f82fa",
    "title": "まぶだぶち",
    "members": [
      "ミラン・ケストレル",
      "魁星"
    ],
    "points": 40
  },
  {
    "id": "px-25624ab023",
    "title": "まめじろさん",
    "members": [
      "レオス・ヴィンセント",
      "レイン・パターソン"
    ],
    "points": 40
  },
  {
    "id": "px-99cb213627",
    "title": "まりアンジュ",
    "members": [
      "葉山舞鈴",
      "アンジュ・カトリーナ"
    ],
    "points": 40
  },
  {
    "id": "px-c0ba350b06",
    "title": "マリコロンタール",
    "members": [
      "宝鐘マリン",
      "戌神ころね",
      "アキ・ローゼンタール"
    ],
    "points": 60
  },
  {
    "id": "px-4bace3381b",
    "title": "マルサメベリースター",
    "members": [
      "アルス・アルマル",
      "レイン・パターソン",
      "先斗寧",
      "星導ショウ"
    ],
    "points": 80
  },
  {
    "id": "px-dd149409e5",
    "title": "ミオかゆ",
    "members": [
      "大神ミオ",
      "猫又おかゆ"
    ],
    "points": 40
  },
  {
    "id": "px-edd5804856",
    "title": "ミオころかゆ",
    "members": [
      "大神ミオ",
      "戌神ころね",
      "猫又おかゆ"
    ],
    "points": 60
  },
  {
    "id": "px-782ec99729",
    "title": "ミオスバ",
    "members": [
      "大神ミオ",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-f4d1122376",
    "title": "みかえる",
    "members": [
      "月ノ美兎",
      "樋口楓",
      "える"
    ],
    "points": 60
  },
  {
    "id": "px-0d2a44277c",
    "title": "みこあん",
    "members": [
      "竜胆尊",
      "アンジュ・カトリーナ"
    ],
    "points": 40
  },
  {
    "id": "px-000b469f0a",
    "title": "みこスバ",
    "members": [
      "さくらみこ",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-ab5112b5cf",
    "title": "みこったかにぇ",
    "members": [
      "さくらみこ",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-091f91475e",
    "title": "みこでび",
    "members": [
      "竜胆尊",
      "でびでび・でびる"
    ],
    "points": 40
  },
  {
    "id": "px-59ea691e36",
    "title": "みこマリ",
    "members": [
      "さくらみこ",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-7e8faa05fd",
    "title": "みたゃし団",
    "members": [
      "花畑チャイカ",
      "立伝都々",
      "栞葉るり",
      "ミラン・ケストレル"
    ],
    "points": 80
  },
  {
    "id": "px-b301d3008d",
    "title": "みたらぎ団",
    "members": [
      "ギルザレンⅢ世",
      "立伝都々",
      "ミラン・ケストレル"
    ],
    "points": 60
  },
  {
    "id": "px-843adda131",
    "title": "みたらし団",
    "members": [
      "立伝都々",
      "栞葉るり",
      "ミラン・ケストレル"
    ],
    "points": 60
  },
  {
    "id": "px-42bdfcd66e",
    "title": "みたルし団",
    "members": [
      "ルイス・キャミー",
      "立伝都々",
      "栞葉るり",
      "ミラン・ケストレル"
    ],
    "points": 80
  },
  {
    "id": "px-11a049c0eb",
    "title": "みっくすずべりぃ",
    "members": [
      "七瀬すず菜",
      "早乙女ベリー"
    ],
    "points": 40
  },
  {
    "id": "px-a64e204587",
    "title": "みっこよはあわた",
    "members": [
      "さくらみこ",
      "博衣こより",
      "赤井はあと",
      "角巻わため"
    ],
    "points": 80
  },
  {
    "id": "px-71cc7fb011",
    "title": "みっころたかぬい",
    "members": [
      "さくらみこ",
      "戌神ころね",
      "鷹嶺ルイ",
      "不知火フレア"
    ],
    "points": 80
  },
  {
    "id": "px-cbffd15a9d",
    "title": "みっころね",
    "members": [
      "さくらみこ",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-5a2a1332a6",
    "title": "みとうや",
    "members": [
      "月ノ美兎",
      "剣持刀也"
    ],
    "points": 40
  },
  {
    "id": "px-f54f65038f",
    "title": "みとリゼ",
    "members": [
      "月ノ美兎",
      "リゼ・ヘルエスタ"
    ],
    "points": 40
  },
  {
    "id": "px-eac2d28010",
    "title": "みなきり",
    "members": [
      "湊あくあ",
      "百鬼あやめ"
    ],
    "points": 40
  },
  {
    "id": "px-1f2c603644",
    "title": "みなとっしぃ",
    "members": [
      "湊あくあ",
      "椎名唯華"
    ],
    "points": 40
  },
  {
    "id": "px-33129e6152",
    "title": "みらるた",
    "members": [
      "夕陽リリ",
      "山神カルタ"
    ],
    "points": 40
  },
  {
    "id": "px-f2a99a510f",
    "title": "みれいじー",
    "members": [
      "郡道美玲",
      "童田明治"
    ],
    "points": 40
  },
  {
    "id": "px-bca7f785f7",
    "title": "みれロア",
    "members": [
      "郡道美玲",
      "夢月ロア"
    ],
    "points": 40
  },
  {
    "id": "px-aec12d074e",
    "title": "むぎたま",
    "members": [
      "家長むぎ",
      "文野環"
    ],
    "points": 40
  },
  {
    "id": "px-234cba7c76",
    "title": "ムラサキ・イーロデス",
    "members": [
      "紫咲シオン",
      "ラプラス・ダークネス"
    ],
    "points": 40
  },
  {
    "id": "px-4403d5fa1d",
    "title": "めいとババア",
    "members": [
      "童田明治",
      "花畑チャイカ"
    ],
    "points": 40
  },
  {
    "id": "px-34b83143a9",
    "title": "メイフ",
    "members": [
      "フレン・E・ルスタリオ",
      "イブラヒム"
    ],
    "points": 40
  },
  {
    "id": "px-fe6430455e",
    "title": "メイフ",
    "members": [
      "メリッサ・キンレンカ",
      "イブラヒム",
      "フレン・E・ルスタリオ"
    ],
    "points": 60
  },
  {
    "id": "px-e7666951f2",
    "title": "めいぷるてぃ",
    "members": [
      "童田明治",
      "ラトナ・プティ"
    ],
    "points": 40
  },
  {
    "id": "px-98da8632dc",
    "title": "めえぷるしろっぷう",
    "members": [
      "角巻わため",
      "白上フブキ",
      "風真いろは"
    ],
    "points": 60
  },
  {
    "id": "px-d18924208e",
    "title": "メーブレストロベア",
    "members": [
      "勇気ちひろ",
      "樋口楓",
      "宇志海いちご",
      "森中花咲"
    ],
    "points": 80
  },
  {
    "id": "px-a7235269d4",
    "title": "めちゃかわ連合",
    "members": [
      "花畑チャイカ",
      "フレン・E・ルスタリオ",
      "先斗寧",
      "五十嵐梨花"
    ],
    "points": 80
  },
  {
    "id": "px-4e9f03d5fa",
    "title": "メッシャーズ",
    "members": [
      "三枝明那",
      "黛灰",
      "不破湊"
    ],
    "points": 60
  },
  {
    "id": "px-ea81adbf1b",
    "title": "めらそぴ",
    "members": [
      "熱千めら",
      "宙科そぴあ"
    ],
    "points": 40
  },
  {
    "id": "px-56263ea76a",
    "title": "メリカル",
    "members": [
      "メリッサ・キンレンカ",
      "山神カルタ"
    ],
    "points": 40
  },
  {
    "id": "px-6e90ab5de7",
    "title": "めるしあくあ",
    "members": [
      "夜空メル",
      "潤羽るしあ",
      "湊あくあ"
    ],
    "points": 60
  },
  {
    "id": "px-be40f35445",
    "title": "めるしー",
    "members": [
      "小清水透",
      "倉持めると"
    ],
    "points": 40
  },
  {
    "id": "px-b84b8fdc48",
    "title": "メルティーキッス",
    "members": [
      "夜空メル",
      "癒月ちょこ"
    ],
    "points": 40
  },
  {
    "id": "px-ecb5095156",
    "title": "メロちょま",
    "members": [
      "ルンルン",
      "Meloco Kyoran"
    ],
    "points": 40
  },
  {
    "id": "px-942510db63",
    "title": "メロフレ",
    "members": [
      "フレン・E・ルスタリオ",
      "Meloco Kyoran"
    ],
    "points": 40
  },
  {
    "id": "px-64a6863aaa",
    "title": "もくだよ！めいぷるすたー☆",
    "members": [
      "樋口楓",
      "星川サラ",
      "叢雲カゲツ"
    ],
    "points": 60
  },
  {
    "id": "px-0cf93fe075",
    "title": "もぐっとゆず",
    "members": [
      "鈴木勝",
      "八朔ゆず"
    ],
    "points": 40
  },
  {
    "id": "px-470da900a5",
    "title": "もぐもぐオッドアイ",
    "members": [
      "戌亥とこ",
      "石神のぞみ"
    ],
    "points": 40
  },
  {
    "id": "px-d13a56a4df",
    "title": "もぐも組",
    "members": [
      "出雲霞",
      "鈴木勝"
    ],
    "points": 40
  },
  {
    "id": "px-9ce06094c7",
    "title": "もこもこドロップ",
    "members": [
      "夜見れな",
      "ルイス・キャミー",
      "梢桃音",
      "早乙女ベリー"
    ],
    "points": 80
  },
  {
    "id": "px-cc5ac05fab",
    "title": "もちがえる",
    "members": [
      "モイラ",
      "勇気ちひろ",
      "樋口楓",
      "える"
    ],
    "points": 80
  },
  {
    "id": "px-1eae13b22b",
    "title": "もちめがねチーム",
    "members": [
      "椎名唯華",
      "アルス・アルマル",
      "シェリン・バーガンディ",
      "四季凪アキラ"
    ],
    "points": 80
  },
  {
    "id": "px-ef1e76382d",
    "title": "もちもち",
    "members": [
      "剣持刀也",
      "椎名唯華"
    ],
    "points": 40
  },
  {
    "id": "px-330bdd1b7c",
    "title": "もねりこ",
    "members": [
      "司賀りこ",
      "梢桃音"
    ],
    "points": 40
  },
  {
    "id": "px-12c6c65896",
    "title": "ものとこふぁーふ",
    "members": [
      "物述有栖",
      "戌亥とこ",
      "エリー・コニファー",
      "フミ"
    ],
    "points": 80
  },
  {
    "id": "px-f8f753d45f",
    "title": "もやしば",
    "members": [
      "夢追翔",
      "黒井しば"
    ],
    "points": 40
  },
  {
    "id": "px-92e3986ae7",
    "title": "もるひま",
    "members": [
      "闇夜乃モルル",
      "本間ひまわり"
    ],
    "points": 40
  },
  {
    "id": "px-9c15d65d22",
    "title": "やかまし娘",
    "members": [
      "雪花ラミィ",
      "宝鐘マリン",
      "戌神ころね",
      "白銀ノエル"
    ],
    "points": 80
  },
  {
    "id": "px-50e4f63452",
    "title": "やしくず",
    "members": [
      "社築",
      "葛葉"
    ],
    "points": 40
  },
  {
    "id": "px-43f984485a",
    "title": "やししぃ",
    "members": [
      "社築",
      "椎名唯華"
    ],
    "points": 40
  },
  {
    "id": "px-15480caf89",
    "title": "やしろようちえん",
    "members": [
      "社築",
      "童田明治",
      "雪城眞尋",
      "魔使マオ",
      "レイン・パターソン"
    ],
    "points": 100
  },
  {
    "id": "px-0697e1341a",
    "title": "やまあこ",
    "members": [
      "山神カルタ",
      "朝日南アカネ"
    ],
    "points": 40
  },
  {
    "id": "px-66796eb29a",
    "title": "やまなつ",
    "members": [
      "山神カルタ",
      "来栖夏芽"
    ],
    "points": 40
  },
  {
    "id": "px-bd4f7a18ad",
    "title": "ヤンキー組",
    "members": [
      "樋口楓",
      "剣持刀也",
      "轟京子",
      "三枝明那",
      "久遠千歳",
      "葛葉"
    ],
    "points": 100
  },
  {
    "id": "px-5218cb613b",
    "title": "ゆうやみ",
    "members": [
      "勇気ちひろ",
      "闇夜乃モルル"
    ],
    "points": 40
  },
  {
    "id": "px-24160db0ce",
    "title": "ゆきてんぐ",
    "members": [
      "雪城眞尋",
      "山神カルタ"
    ],
    "points": 40
  },
  {
    "id": "px-4afd7f3f51",
    "title": "ゆきぼし",
    "members": [
      "雪城眞尋",
      "星川サラ"
    ],
    "points": 40
  },
  {
    "id": "px-aeebb6f92f",
    "title": "ゆずでび",
    "members": [
      "八朔ゆず",
      "でびでび・でびる"
    ],
    "points": 40
  },
  {
    "id": "px-daf8a778ab",
    "title": "ゆめぱんだ",
    "members": [
      "夢月ロア",
      "笹木咲"
    ],
    "points": 40
  },
  {
    "id": "px-e6edb4d31c",
    "title": "ゆるスタ",
    "members": [
      "花咲みやび",
      "岸堂天真",
      "アルランディス"
    ],
    "points": 60
  },
  {
    "id": "px-4ab0e6e610",
    "title": "よるみどり",
    "members": [
      "夜見れな",
      "緑仙"
    ],
    "points": 40
  },
  {
    "id": "px-238412445c",
    "title": "よんきょう",
    "members": [
      "える",
      "葉山舞鈴",
      "ルイス・キャミー",
      "レイン・パターソン"
    ],
    "points": 80
  },
  {
    "id": "px-5ad713010c",
    "title": "ラタトゥイユ焼鮭",
    "members": [
      "郡道美玲",
      "葉山舞鈴"
    ],
    "points": 40
  },
  {
    "id": "px-6ff42c7b51",
    "title": "らでそぴ",
    "members": [
      "儒烏風亭らでん",
      "宙科そぴあ"
    ],
    "points": 40
  },
  {
    "id": "px-5c200e5c0f",
    "title": "らではじ",
    "members": [
      "儒烏風亭らでん",
      "轟はじめ"
    ],
    "points": 40
  },
  {
    "id": "px-283da3b858",
    "title": "ラナキュロール",
    "members": [
      "天宮こころ",
      "ルイス・キャミー",
      "レイン・パターソン",
      "天ヶ瀬むゆ",
      "先斗寧",
      "海妹四葉"
    ],
    "points": 100
  },
  {
    "id": "px-726fa44d9a",
    "title": "らびおんっ",
    "members": [
      "獅子堂あかり",
      "ソフィア・ヴァレンタイン"
    ],
    "points": 40
  },
  {
    "id": "px-6621a92e33",
    "title": "ラプかる",
    "members": [
      "ラプラス・ダークネス",
      "赤見かるび"
    ],
    "points": 40
  },
  {
    "id": "px-745be0f731",
    "title": "ラプクロ",
    "members": [
      "ラプラス・ダークネス",
      "沙花叉クロヱ"
    ],
    "points": 40
  },
  {
    "id": "px-4a45c6cb62",
    "title": "ラプこよ",
    "members": [
      "ラプラス・ダークネス",
      "博衣こより"
    ],
    "points": 40
  },
  {
    "id": "px-85e9e69351",
    "title": "ラプさまなでなで",
    "members": [
      "ラプラス・ダークネス",
      "音乃瀬奏"
    ],
    "points": 40
  },
  {
    "id": "px-ce24706477",
    "title": "らぶスノ",
    "members": [
      "愛園愛美",
      "白雪巴"
    ],
    "points": 40
  },
  {
    "id": "px-d151fa0533",
    "title": "ラプちゃま",
    "members": [
      "ラプラス・ダークネス",
      "赤井はあと"
    ],
    "points": 40
  },
  {
    "id": "px-0a28f86f92",
    "title": "ラプトワ",
    "members": [
      "ラプラス・ダークネス",
      "常闇トワ"
    ],
    "points": 40
  },
  {
    "id": "px-ecdf855f50",
    "title": "ラプルイ",
    "members": [
      "ラプラス・ダークネス",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-3ed9bae26c",
    "title": "ラミクロ",
    "members": [
      "雪花ラミィ",
      "沙花叉クロヱ"
    ],
    "points": 40
  },
  {
    "id": "px-d5198b2d7c",
    "title": "ラミルイ",
    "members": [
      "雪花ラミィ",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-12d123fe7f",
    "title": "リオニコ",
    "members": [
      "響咲リオナ",
      "虎金妃笑虎"
    ],
    "points": 40
  },
  {
    "id": "px-a0b8f79bd9",
    "title": "りこりん",
    "members": [
      "一条莉々華",
      "虎金妃笑虎",
      "輪堂千速"
    ],
    "points": 60
  },
  {
    "id": "px-b8d56816bb",
    "title": "リゼアン",
    "members": [
      "リゼ・ヘルエスタ",
      "アンジュ・カトリーナ"
    ],
    "points": 40
  },
  {
    "id": "px-ddbb0d20b6",
    "title": "リゼるる",
    "members": [
      "リゼ・ヘルエスタ",
      "鈴原るる"
    ],
    "points": 40
  },
  {
    "id": "px-f7f72e6ae5",
    "title": "りっちしょこら",
    "members": [
      "鷹嶺ルイ",
      "癒月ちょこ"
    ],
    "points": 40
  },
  {
    "id": "px-e3a43ee619",
    "title": "リトテツ",
    "members": [
      "佐伯イッテツ",
      "宇佐美リト"
    ],
    "points": 40
  },
  {
    "id": "px-dceedc54a1",
    "title": "りねしば",
    "members": [
      "矢車りね",
      "黒井しば"
    ],
    "points": 40
  },
  {
    "id": "px-83ababd0d3",
    "title": "リベンジャーズ",
    "members": [
      "笹木咲",
      "ベルモンド・バンデラス",
      "戌亥とこ",
      "アンジュ・カトリーナ",
      "リゼ・ヘルエスタ"
    ],
    "points": 100
  },
  {
    "id": "px-540c163fc7",
    "title": "りむぱたフレンとこ",
    "members": [
      "魔界ノりりむ",
      "戌亥とこ",
      "フレン・E・ルスタリオ",
      "レイン・パターソン"
    ],
    "points": 80
  },
  {
    "id": "px-60fdf0b89b",
    "title": "りむぱた姉妹",
    "members": [
      "魔界ノりりむ",
      "レイン・パターソン"
    ],
    "points": 40
  },
  {
    "id": "px-2ff4ff6b63",
    "title": "りむみゃあ",
    "members": [
      "魔界ノりりむ",
      "鷹宮リオン"
    ],
    "points": 40
  },
  {
    "id": "px-06a0762f3c",
    "title": "リリーナ",
    "members": [
      "一条莉々華",
      "響咲リオナ"
    ],
    "points": 40
  },
  {
    "id": "px-c46387bc9d",
    "title": "りりぃろーず",
    "members": [
      "鷹宮リオン",
      "リゼ・ヘルエスタ"
    ],
    "points": 40
  },
  {
    "id": "px-47051f5579",
    "title": "リリかざ",
    "members": [
      "夕陽リリ",
      "森中花咲"
    ],
    "points": 40
  },
  {
    "id": "px-ceb62d876a",
    "title": "りりかな",
    "members": [
      "一条莉々華",
      "音乃瀬奏"
    ],
    "points": 40
  },
  {
    "id": "px-b39be82c5d",
    "title": "りりはじ",
    "members": [
      "一条莉々華",
      "轟はじめ"
    ],
    "points": 40
  },
  {
    "id": "px-85a2dc0d34",
    "title": "リリむぎ",
    "members": [
      "夕陽リリ",
      "家長むぎ"
    ],
    "points": 40
  },
  {
    "id": "px-5eef943b76",
    "title": "りりらでちゃま",
    "members": [
      "一条莉々華",
      "儒烏風亭らでん",
      "赤井はあと"
    ],
    "points": 60
  },
  {
    "id": "px-ed9071f048",
    "title": "りりらでん",
    "members": [
      "一条莉々華",
      "儒烏風亭らでん"
    ],
    "points": 40
  },
  {
    "id": "px-ae6258691a",
    "title": "りるれろちゃんズ",
    "members": [
      "鷹宮リオン",
      "栞葉るり",
      "夜見れな",
      "鏑木ろこ"
    ],
    "points": 80
  },
  {
    "id": "px-2a19b444e8",
    "title": "りんかえW",
    "members": [
      "静凛",
      "樋口楓"
    ],
    "points": 40
  },
  {
    "id": "px-382536097e",
    "title": "ルイクロ",
    "members": [
      "鷹嶺ルイ",
      "沙花叉クロヱ"
    ],
    "points": 40
  },
  {
    "id": "px-2499bae274",
    "title": "ルイころ",
    "members": [
      "鷹嶺ルイ",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-d9d108ffb5",
    "title": "ルイボット",
    "members": [
      "鷹嶺ルイ",
      "ロボ子さん"
    ],
    "points": 40
  },
  {
    "id": "px-244af78c3a",
    "title": "るいろは",
    "members": [
      "鷹嶺ルイ",
      "風真いろは"
    ],
    "points": 40
  },
  {
    "id": "px-15f993b2f5",
    "title": "レオス団",
    "members": [
      "える",
      "レオス・ヴィンセント",
      "ヤン・ナリ",
      "小清水透"
    ],
    "points": 80
  },
  {
    "id": "px-8de36b906a",
    "title": "レギュラーチーム",
    "members": [
      "剣持刀也",
      "三枝明那",
      "フレン・E・ルスタリオ",
      "獅子堂あかり"
    ],
    "points": 80
  },
  {
    "id": "px-f16be9c46f",
    "title": "れなスバ",
    "members": [
      "夜見れな",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-8c64c72fc1",
    "title": "れなろこ",
    "members": [
      "夜見れな",
      "鏑木ろこ"
    ],
    "points": 40
  },
  {
    "id": "px-cb91d048db",
    "title": "レバガチャイカダイエスタ",
    "members": [
      "笹木咲",
      "花畑チャイカ",
      "社築",
      "リゼ・ヘルエスタ"
    ],
    "points": 80
  },
  {
    "id": "px-f13c890030",
    "title": "ロアまりん",
    "members": [
      "夢月ロア",
      "葉山舞鈴"
    ],
    "points": 40
  },
  {
    "id": "px-0d2af01173",
    "title": "ろあるまりん",
    "members": [
      "夢月ロア",
      "葉山舞鈴",
      "アルス・アルマル"
    ],
    "points": 60
  },
  {
    "id": "px-939023bbd8",
    "title": "ロイヤル帝国",
    "members": [
      "樋口楓",
      "春崎エアル",
      "リゼ・ヘルエスタ"
    ],
    "points": 60
  },
  {
    "id": "px-2fffbc9bba",
    "title": "ロウマナ",
    "members": [
      "小柳ロウ",
      "緋八マナ"
    ],
    "points": 40
  },
  {
    "id": "px-fb2360bde9",
    "title": "ろこめる",
    "members": [
      "鏑木ろこ",
      "倉持めると"
    ],
    "points": 40
  },
  {
    "id": "px-afa478c2de",
    "title": "ろこめるそふぃりか",
    "members": [
      "鏑木ろこ",
      "五十嵐梨花",
      "ソフィア・ヴァレンタイン",
      "倉持めると"
    ],
    "points": 80
  },
  {
    "id": "px-b3bf48e0bd",
    "title": "ろこりこ",
    "members": [
      "鏑木ろこ",
      "司賀りこ"
    ],
    "points": 40
  },
  {
    "id": "px-69e48c2414",
    "title": "ろこるり",
    "members": [
      "鏑木ろこ",
      "栞葉るり"
    ],
    "points": 40
  },
  {
    "id": "px-4b75749332",
    "title": "ろっとろっと",
    "members": [
      "イ・ロハ",
      "立伝都々"
    ],
    "points": 40
  },
  {
    "id": "px-208a7c8c57",
    "title": "ロベルないとめあ",
    "members": [
      "夕刻ロベル",
      "神楽めあ"
    ],
    "points": 40
  },
  {
    "id": "px-6303cc5039",
    "title": "ろぼあず",
    "members": [
      "ロボ子さん",
      "AZKi"
    ],
    "points": 40
  },
  {
    "id": "px-0d3cf06d3d",
    "title": "ろぼたん",
    "members": [
      "ロボ子さん",
      "獅白ぼたん"
    ],
    "points": 40
  },
  {
    "id": "px-c495c62996",
    "title": "ろぼちゃま",
    "members": [
      "ロボ子さん",
      "赤井はあと"
    ],
    "points": 40
  },
  {
    "id": "px-021e21b5ea",
    "title": "ロボと姫",
    "members": [
      "ロボ子さん",
      "姫森ルーナ"
    ],
    "points": 40
  },
  {
    "id": "px-fd22b2c672",
    "title": "ろめじゅり",
    "members": [
      "アンジュ・カトリーナ",
      "壱百満天原サロメ"
    ],
    "points": 40
  },
  {
    "id": "px-c74c670b01",
    "title": "ロリコロール",
    "members": [
      "天宮こころ",
      "ルイス・キャミー",
      "レイン・パターソン"
    ],
    "points": 60
  },
  {
    "id": "px-ef5e0e9399",
    "title": "ロリ組",
    "members": [
      "勇気ちひろ",
      "宇志海いちご",
      "物述有栖",
      "森中花咲"
    ],
    "points": 80
  },
  {
    "id": "px-34022162e4",
    "title": "ろろめろ",
    "members": [
      "司賀りこ",
      "水宮枢"
    ],
    "points": 40
  },
  {
    "id": "px-729ac0e93b",
    "title": "ワールドアトラス",
    "members": [
      "緑仙",
      "イブラヒム",
      "海妹四葉"
    ],
    "points": 60
  },
  {
    "id": "px-12983ca1a4",
    "title": "わたくし族",
    "members": [
      "月ノ美兎",
      "加賀美ハヤト",
      "エリー・コニファー",
      "壱百満天原サロメ"
    ],
    "points": 80
  },
  {
    "id": "px-132162dbaf",
    "title": "わたスバ",
    "members": [
      "角巻わため",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-6167f46dc2",
    "title": "わたラミ",
    "members": [
      "角巻わため",
      "雪花ラミィ"
    ],
    "points": 40
  },
  {
    "id": "px-a358afde1e",
    "title": "わらいち",
    "members": [
      "竜胆尊",
      "ジョー・力一"
    ],
    "points": 40
  },
  {
    "id": "px-b3adafd966",
    "title": "んーまンボ",
    "members": [
      "物述有栖",
      "桜凛月"
    ],
    "points": 40
  },
  {
    "id": "px-921d7c83a4",
    "title": "悪魔神ノースリーブ",
    "members": [
      "神田笑一",
      "でびでび・でびる",
      "夢追翔",
      "アルス・アルマル"
    ],
    "points": 80
  },
  {
    "id": "px-80f4a0ca7a",
    "title": "悪夢組",
    "members": [
      "でびでび・でびる",
      "ジョー・力一"
    ],
    "points": 40
  },
  {
    "id": "px-dba41e10f5",
    "title": "暗殺一家",
    "members": [
      "椎名唯華",
      "不破湊"
    ],
    "points": 40
  },
  {
    "id": "px-89ab73379b",
    "title": "一夜漬け",
    "members": [
      "花畑チャイカ",
      "ローレン・イロアス",
      "ミラン・ケストレル",
      "酒寄颯馬"
    ],
    "points": 80
  },
  {
    "id": "px-1324738ba9",
    "title": "雨森久遠",
    "members": [
      "雨森小夜",
      "久遠千歳"
    ],
    "points": 40
  },
  {
    "id": "px-0983a1718c",
    "title": "雲雀と愉快な仲間たち",
    "members": [
      "戌亥とこ",
      "三枝明那",
      "不破湊",
      "渡会雲雀"
    ],
    "points": 80
  },
  {
    "id": "px-5fe1103a1d",
    "title": "雲母部",
    "members": [
      "天宮こころ",
      "七瀬すず菜",
      "雲母たまこ"
    ],
    "points": 60
  },
  {
    "id": "px-03bf540c8e",
    "title": "炎上流星群",
    "members": [
      "星川サラ",
      "郡道美玲"
    ],
    "points": 40
  },
  {
    "id": "px-bf8b91b0c5",
    "title": "塩がゆ",
    "members": [
      "紫咲シオン",
      "猫又おかゆ"
    ],
    "points": 40
  },
  {
    "id": "px-d716762d6d",
    "title": "塩シャチ",
    "members": [
      "紫咲シオン",
      "沙花叉クロヱ"
    ],
    "points": 40
  },
  {
    "id": "px-3d5fafb87c",
    "title": "塩んぱん",
    "members": [
      "紫咲シオン",
      "戌神ころね"
    ],
    "points": 40
  },
  {
    "id": "px-3eb132895e",
    "title": "汚いレレササ",
    "members": [
      "笹木咲",
      "レオス・ヴィンセント"
    ],
    "points": 40
  },
  {
    "id": "px-7352d210ae",
    "title": "音色は紫",
    "members": [
      "明楽レイ",
      "イ・ロハ"
    ],
    "points": 40
  },
  {
    "id": "px-1cb1deb600",
    "title": "加賀追ハヤル",
    "members": [
      "加賀美ハヤト",
      "夢追翔"
    ],
    "points": 40
  },
  {
    "id": "px-d2667f47ca",
    "title": "夏街すいり",
    "members": [
      "夏色まつり",
      "星街すいせい"
    ],
    "points": 40
  },
  {
    "id": "px-452250ed3c",
    "title": "夏色はあと",
    "members": [
      "夏色まつり",
      "赤井はあと"
    ],
    "points": 40
  },
  {
    "id": "px-9198f2af55",
    "title": "夏色吹雪",
    "members": [
      "夏色まつり",
      "白上フブキ"
    ],
    "points": 40
  },
  {
    "id": "px-6653766ef3",
    "title": "花ノ国",
    "members": [
      "える",
      "笹木咲",
      "ルイス・キャミー",
      "栞葉るり"
    ],
    "points": 80
  },
  {
    "id": "px-88ef861bef",
    "title": "花岸",
    "members": [
      "花咲みやび",
      "岸堂天真"
    ],
    "points": 40
  },
  {
    "id": "px-47aaafa791",
    "title": "花獣グミ",
    "members": [
      "花咲みやび",
      "影山シエン"
    ],
    "points": 40
  },
  {
    "id": "px-b2420bb752",
    "title": "解散GIG",
    "members": [
      "赤羽葉子",
      "笹木咲",
      "椎名唯華",
      "緑仙"
    ],
    "points": 80
  },
  {
    "id": "px-f81b656b55",
    "title": "海こんにゃく",
    "members": [
      "でびでび・でびる",
      "葉山舞鈴"
    ],
    "points": 40
  },
  {
    "id": "px-7da6c761b4",
    "title": "海月",
    "members": [
      "海夜叉神",
      "桜凛月"
    ],
    "points": 40
  },
  {
    "id": "px-bc50fff6ce",
    "title": "海妹部",
    "members": [
      "海妹四葉",
      "Luca Kaneshiro",
      "Sonny Brisko"
    ],
    "points": 60
  },
  {
    "id": "px-9617fcf960",
    "title": "海洋恐怖症団",
    "members": [
      "椎名唯華",
      "鷹宮リオン",
      "でびでび・でびる",
      "石神のぞみ",
      "Kotoka Torahime"
    ],
    "points": 100
  },
  {
    "id": "px-287745635f",
    "title": "角闇SDS",
    "members": [
      "角巻わため",
      "常闇トワ"
    ],
    "points": 40
  },
  {
    "id": "px-42d43a7de9",
    "title": "楽団V!VO",
    "members": [
      "エリー・コニファー",
      "鈴木勝",
      "セラフ・ダズルガーデン",
      "立伝都々",
      "えま★おうがすと"
    ],
    "points": 100
  },
  {
    "id": "px-9ae54546f3",
    "title": "楽陽",
    "members": [
      "伏見ガク",
      "夕陽リリ"
    ],
    "points": 40
  },
  {
    "id": "px-7f978c32be",
    "title": "葛神社",
    "members": [
      "葛葉",
      "神田笑一",
      "社築"
    ],
    "points": 60
  },
  {
    "id": "px-005b7bcf3f",
    "title": "騎士花イ星",
    "members": [
      "健屋花那",
      "フレン・E・ルスタリオ",
      "弦月藤士郎",
      "空星きらめ"
    ],
    "points": 80
  },
  {
    "id": "px-9077f6ce85",
    "title": "鬼門ズ",
    "members": [
      "東堂コハク",
      "北小路ヒスイ"
    ],
    "points": 40
  },
  {
    "id": "px-cc313d4d3b",
    "title": "偽ゲマズ",
    "members": [
      "白上フブキ",
      "大神ミオ",
      "戌神ころね",
      "大空スバル"
    ],
    "points": 80
  },
  {
    "id": "px-801733cceb",
    "title": "弓イカの皆さん",
    "members": [
      "桜凛月",
      "不破湊",
      "イブラヒム",
      "小柳ロウ"
    ],
    "points": 80
  },
  {
    "id": "px-43491dfda0",
    "title": "救済しナイト★",
    "members": [
      "シスター・クレア",
      "星川サラ",
      "不破湊"
    ],
    "points": 60
  },
  {
    "id": "px-013be391fc",
    "title": "狂木組",
    "members": [
      "鏑木ろこ",
      "MelocoKyoran"
    ],
    "points": 40
  },
  {
    "id": "px-b2dcb1d8d7",
    "title": "極肆姉妹",
    "members": [
      "鷹宮リオン",
      "夢追翔",
      "ニュイ・ソシエール",
      "白雪巴"
    ],
    "points": 80
  },
  {
    "id": "px-4f529b0470",
    "title": "金のバカ銀のバカ",
    "members": [
      "鷹宮リオン",
      "葉加瀬冬雪"
    ],
    "points": 40
  },
  {
    "id": "px-8f79bf0f9c",
    "title": "金銀コラボ",
    "members": [
      "音乃瀬奏",
      "轟はじめ",
      "天音かなた",
      "沙花叉クロヱ"
    ],
    "points": 80
  },
  {
    "id": "px-fe22e95d36",
    "title": "銀行",
    "members": [
      "鷹宮リオン",
      "ベルモンド・バンデラス"
    ],
    "points": 40
  },
  {
    "id": "px-2dcc1be81b",
    "title": "銀嶺の花火",
    "members": [
      "白銀ノエル",
      "鷹嶺ルイ",
      "沙花叉クロヱ",
      "不知火フレア"
    ],
    "points": 80
  },
  {
    "id": "px-3c1e114609",
    "title": "軍艦皿",
    "members": [
      "神田笑一",
      "郡道美玲",
      "星川サラ"
    ],
    "points": 60
  },
  {
    "id": "px-cb62c7e738",
    "title": "郡東つねる",
    "members": [
      "郡道美玲",
      "伊東ライフ",
      "天開司",
      "因幡はねる"
    ],
    "points": 80
  },
  {
    "id": "px-a1e29a5eef",
    "title": "血みどろコラボ",
    "members": [
      "宇志海いちご",
      "伏見ガク",
      "闇夜乃モルル",
      "本間ひまわり",
      "葛葉"
    ],
    "points": 100
  },
  {
    "id": "px-0129ac81f0",
    "title": "月下の桜",
    "members": [
      "椎名唯華",
      "鷹宮リオン",
      "郡道美玲",
      "黛灰",
      "不破湊",
      "イブラヒム"
    ],
    "points": 100
  },
  {
    "id": "px-6f3f718c0a",
    "title": "月華美人",
    "members": [
      "竜胆尊",
      "赤羽葉子",
      "椎名唯華"
    ],
    "points": 60
  },
  {
    "id": "px-97aafc1783",
    "title": "月語ル",
    "members": [
      "弦月藤士郎",
      "山神カルタ"
    ],
    "points": 40
  },
  {
    "id": "px-e7e9a0c4f1",
    "title": "月赤り",
    "members": [
      "桜凛月",
      "赤羽葉子"
    ],
    "points": 40
  },
  {
    "id": "px-57f355b151",
    "title": "犬福",
    "members": [
      "椎名唯華",
      "黒井しば"
    ],
    "points": 40
  },
  {
    "id": "px-f8b39f085c",
    "title": "幻のV卓",
    "members": [
      "夕陽リリ",
      "小野町春香",
      "奈羅花",
      "獅子堂あかり"
    ],
    "points": 80
  },
  {
    "id": "px-8c7eb99b8f",
    "title": "限界コンビ",
    "members": [
      "弦月藤士郎",
      "甲斐田晴"
    ],
    "points": 40
  },
  {
    "id": "px-7201870bb1",
    "title": "限界織姫星",
    "members": [
      "樋口楓",
      "夕陽リリ",
      "鈴木勝",
      "フミ",
      "星川サラ",
      "山神カルタ"
    ],
    "points": 100
  },
  {
    "id": "px-543ff4dce7",
    "title": "股下マナティ",
    "members": [
      "町田ちま",
      "戌亥とこ",
      "宇佐美リト",
      "魁星"
    ],
    "points": 80
  },
  {
    "id": "px-0402fa139b",
    "title": "光と闇のメンヘラ",
    "members": [
      "星川サラ",
      "北小路ヒスイ"
    ],
    "points": 40
  },
  {
    "id": "px-fe1698fbb2",
    "title": "口癖四天王",
    "members": [
      "葛葉",
      "不破湊",
      "イブラヒム",
      "ローレン・イロアス"
    ],
    "points": 80
  },
  {
    "id": "px-7bbb620d33",
    "title": "皇女さん家の寧ドラゴン",
    "members": [
      "リゼ・ヘルエスタ",
      "先斗寧"
    ],
    "points": 40
  },
  {
    "id": "px-c7aac7733f",
    "title": "皇女と騎士",
    "members": [
      "リゼ・ヘルエスタ",
      "フレン・E・ルスタリオ"
    ],
    "points": 40
  },
  {
    "id": "px-37f7c3bfa2",
    "title": "紅ズワイガニ",
    "members": [
      "三枝明那",
      "愛園愛美"
    ],
    "points": 40
  },
  {
    "id": "px-ef5c5a5305",
    "title": "紅ズワイガニぐんかん",
    "members": [
      "三枝明那",
      "愛園愛美",
      "郡道美玲",
      "神田笑一"
    ],
    "points": 80
  },
  {
    "id": "px-b2916916f0",
    "title": "紅のライヘンバッハ",
    "members": [
      "シェリン・バーガンディ",
      "ルイス・キャミー"
    ],
    "points": 40
  },
  {
    "id": "px-a53b9fa32d",
    "title": "紅白アホ合戦",
    "members": [
      "童田明治",
      "久遠千歳"
    ],
    "points": 40
  },
  {
    "id": "px-e14e2cbe30",
    "title": "紅白饅頭",
    "members": [
      "夢月ロア",
      "三枝明那",
      "葉加瀬冬雪",
      "アルス・アルマル"
    ],
    "points": 80
  },
  {
    "id": "px-aa692932db",
    "title": "豪運仕立て海老の雪どけフレンチ",
    "members": [
      "ベルモンド・バンデラス",
      "雪城眞尋",
      "エクス・アルビオ",
      "フレン・E・ルスタリオ"
    ],
    "points": 80
  },
  {
    "id": "px-5af3991b01",
    "title": "黒夢町",
    "members": [
      "黒井しば",
      "夢追翔",
      "町田ちま"
    ],
    "points": 60
  },
  {
    "id": "px-4de7fe44f1",
    "title": "今宵、××と夢を見る。",
    "members": [
      "十河ののは",
      "夜牛詩乃",
      "蝸堂みかる",
      "猫屋敷美紅"
    ],
    "points": 80
  },
  {
    "id": "px-89c8f219ab",
    "title": "今宵、ヘルエスタと夢を見る。",
    "members": [
      "リゼ・ヘルエスタ",
      "魁星",
      "早乙女ベリー"
    ],
    "points": 60
  },
  {
    "id": "px-064597ef50",
    "title": "今年はカニハンコが豊作らしいですよ!",
    "members": [
      "空星きらめ",
      "北小路ヒスイ",
      "セラフ・ダズルガーデン",
      "緋八マナ"
    ],
    "points": 80
  },
  {
    "id": "px-d77071f6e9",
    "title": "混沌組",
    "members": [
      "笹木咲",
      "エクス・アルビオ",
      "ニュイ・ソシエール"
    ],
    "points": 60
  },
  {
    "id": "px-5a7ce727cb",
    "title": "佐バポン",
    "members": [
      "佐伯イッテツ",
      "オリバー・エバンス"
    ],
    "points": 40
  },
  {
    "id": "px-7f03b4cd16",
    "title": "桜琥春嵐",
    "members": [
      "春崎エアル",
      "桜凛月",
      "東堂コハク",
      "五十嵐梨花"
    ],
    "points": 80
  },
  {
    "id": "px-535ebd8968",
    "title": "雑キープ",
    "members": [
      "花畑チャイカ",
      "社築",
      "加賀美ハヤト"
    ],
    "points": 60
  },
  {
    "id": "px-6af7af66cc",
    "title": "三ミ一体",
    "members": [
      "伏見ガク",
      "宇佐美リト",
      "北見遊征"
    ],
    "points": 60
  },
  {
    "id": "px-a8ae976ab2",
    "title": "三者面団",
    "members": [
      "ベルモンド・バンデラス",
      "郡道美玲",
      "夢月ロア"
    ],
    "points": 60
  },
  {
    "id": "px-a329ac1f55",
    "title": "山手線組",
    "members": [
      "渋谷ハジメ",
      "神田笑一"
    ],
    "points": 40
  },
  {
    "id": "px-04ecffc917",
    "title": "枝毛シスターズ",
    "members": [
      "月ノ美兎",
      "壱百満天原サロメ"
    ],
    "points": 40
  },
  {
    "id": "px-49a04dd0a5",
    "title": "獅白ぼたんを怖がらせ隊",
    "members": [
      "獅白ぼたん",
      "戌神ころね",
      "鷹嶺ルイ"
    ],
    "points": 60
  },
  {
    "id": "px-4aa1f5bce2",
    "title": "飼育員とレッサーパンダ",
    "members": [
      "ラトナ・プティ",
      "早瀬走"
    ],
    "points": 40
  },
  {
    "id": "px-ab236e1cf1",
    "title": "社長番長口八丁",
    "members": [
      "一条莉々華",
      "儒烏風亭らでん",
      "轟はじめ"
    ],
    "points": 60
  },
  {
    "id": "px-9fc071f517",
    "title": "若お神",
    "members": [
      "小野町春香",
      "フミ"
    ],
    "points": 40
  },
  {
    "id": "px-093e836e74",
    "title": "酒かすべいびーず",
    "members": [
      "えま★おうがすと",
      "ルイス・キャミー"
    ],
    "points": 40
  },
  {
    "id": "px-63bbb4b540",
    "title": "酒と紅茶",
    "members": [
      "でびでび・でびる",
      "エリー・コニファー"
    ],
    "points": 40
  },
  {
    "id": "px-29f8b229ba",
    "title": "酒飲みPON",
    "members": [
      "白銀ノエル",
      "雪花ラミィ",
      "鷹嶺ルイ"
    ],
    "points": 60
  },
  {
    "id": "px-16940e37dd",
    "title": "渋谷兄弟",
    "members": [
      "渋谷ハジメ",
      "渋谷ハル"
    ],
    "points": 40
  },
  {
    "id": "px-b9cdac25ca",
    "title": "渋谷大ガク",
    "members": [
      "渋谷ハジメ",
      "伏見ガク"
    ],
    "points": 40
  },
  {
    "id": "px-34b5cd0663",
    "title": "春一番",
    "members": [
      "渋谷ハジメ",
      "甲斐田晴"
    ],
    "points": 40
  },
  {
    "id": "px-6932659f7c",
    "title": "春夏秋冬",
    "members": [
      "樋口楓",
      "葉加瀬冬雪",
      "えま★おうがすと",
      "甲斐田晴"
    ],
    "points": 80
  },
  {
    "id": "px-e1729f3a9f",
    "title": "女の嫌なところ",
    "members": [
      "笹木咲",
      "椎名唯華",
      "郡道美玲",
      "御伽原江良"
    ],
    "points": 80
  },
  {
    "id": "px-2d90778b4f",
    "title": "女王と会長",
    "members": [
      "白雪巴",
      "来栖夏芽"
    ],
    "points": 40
  },
  {
    "id": "px-a8ff9d4b71",
    "title": "女子騎士祓魔師鑑定士",
    "members": [
      "フレン・E・ルスタリオ",
      "長尾景",
      "先斗寧",
      "星導ショウ"
    ],
    "points": 80
  },
  {
    "id": "px-df1e99a51c",
    "title": "女子校花畑",
    "members": [
      "ジョー・力一",
      "椎名唯華",
      "卯月コウ",
      "花畑チャイカ"
    ],
    "points": 80
  },
  {
    "id": "px-6d255f9407",
    "title": "小5組",
    "members": [
      "小清水透",
      "五十嵐梨花"
    ],
    "points": 40
  },
  {
    "id": "px-f4b4dbcee1",
    "title": "小顔マジック",
    "members": [
      "椎名唯華",
      "夜見れな",
      "アルス・アルマル"
    ],
    "points": 60
  },
  {
    "id": "px-2af7ed698d",
    "title": "嬢K組",
    "members": [
      "月ノ美兎",
      "樋口楓",
      "静凛",
      "壱百満天原サロメ"
    ],
    "points": 80
  },
  {
    "id": "px-bbaaa6aa83",
    "title": "常MOS",
    "members": [
      "常闇トワ",
      "大神ミオ",
      "猫又おかゆ",
      "大空スバル"
    ],
    "points": 80
  },
  {
    "id": "px-2403930c04",
    "title": "織姫星",
    "members": [
      "フミ",
      "星川サラ",
      "山神カルタ"
    ],
    "points": 60
  },
  {
    "id": "px-ef85cf87ae",
    "title": "新総部",
    "members": [
      "沙花叉クロヱ",
      "ラプラス・ダークネス",
      "鷹嶺ルイ"
    ],
    "points": 60
  },
  {
    "id": "px-0fb071fb49",
    "title": "森枝",
    "members": [
      "森中花咲",
      "三枝明那"
    ],
    "points": 40
  },
  {
    "id": "px-f2854bcff6",
    "title": "深夜ふれんず。",
    "members": [
      "葉山舞鈴",
      "夜見れな",
      "アルス・アルマル"
    ],
    "points": 60
  },
  {
    "id": "px-61fe63d9a1",
    "title": "深夜警察24痔",
    "members": [
      "舞元啓介",
      "夜見れな",
      "アルス・アルマル",
      "栞葉るり"
    ],
    "points": 80
  },
  {
    "id": "px-333f7b16ec",
    "title": "神岡家",
    "members": [
      "猫又おかゆ",
      "椎名唯華"
    ],
    "points": 40
  },
  {
    "id": "px-a057e8e539",
    "title": "世怜音演劇同好会",
    "members": [
      "周央サンゴ",
      "東堂コハク",
      "北小路ヒスイ",
      "西園チグサ"
    ],
    "points": 80
  },
  {
    "id": "px-ecf61e7cb0",
    "title": "世怜音演劇同好会",
    "members": [
      "朝日南アカネ",
      "周央サンゴ",
      "東堂コハク",
      "北小路ヒスイ",
      "西園チグサ"
    ],
    "points": 100
  },
  {
    "id": "px-374f9c7fbe",
    "title": "星エビ",
    "members": [
      "星川サラ",
      "エクス・アルビオ"
    ],
    "points": 40
  },
  {
    "id": "px-4017e7f95b",
    "title": "星のシスターズ",
    "members": [
      "星川サラ",
      "シスター・クレア"
    ],
    "points": 40
  },
  {
    "id": "px-db1326a973",
    "title": "星の彼方",
    "members": [
      "星街すいせい",
      "天音かなた"
    ],
    "points": 40
  },
  {
    "id": "px-55e5ca339b",
    "title": "星色組",
    "members": [
      "夏色まつり",
      "星川サラ"
    ],
    "points": 40
  },
  {
    "id": "px-c705d4e2a2",
    "title": "晴レぼぴ",
    "members": [
      "甲斐田晴",
      "海妹四葉"
    ],
    "points": 40
  },
  {
    "id": "px-2ea72b6e14",
    "title": "晴レ星",
    "members": [
      "甲斐田晴",
      "星川サラ"
    ],
    "points": 40
  },
  {
    "id": "px-fbf801fb8a",
    "title": "晴星フ景",
    "members": [
      "フミ",
      "星川サラ",
      "長尾景",
      "甲斐田晴"
    ],
    "points": 80
  },
  {
    "id": "px-81f8f54efe",
    "title": "生き残り隊",
    "members": [
      "奏手イヅル",
      "岸堂天真",
      "夕刻ロベル"
    ],
    "points": 60
  },
  {
    "id": "px-1476445e79",
    "title": "青かな",
    "members": [
      "火威青",
      "音乃瀬奏"
    ],
    "points": 40
  },
  {
    "id": "px-b028a817a7",
    "title": "青マリ",
    "members": [
      "火威青",
      "宝鐘マリン"
    ],
    "points": 40
  },
  {
    "id": "px-0f3a02cea2",
    "title": "石子持家族",
    "members": [
      "石神のぞみ",
      "獅子堂あかり",
      "倉持めると"
    ],
    "points": 60
  },
  {
    "id": "px-4a0ecfc730",
    "title": "赤の組織",
    "members": [
      "えま★おうがすと",
      "ルイス・キャミー",
      "魔使マオ"
    ],
    "points": 60
  },
  {
    "id": "px-28d0253922",
    "title": "赤はしご食堂",
    "members": [
      "椎名唯華",
      "葉加瀬冬雪",
      "五十嵐梨花",
      "赤城ウェン"
    ],
    "points": 80
  },
  {
    "id": "px-467db7deed",
    "title": "赤髪JK美少女アンマリ",
    "members": [
      "宝鐘マリン",
      "アンジュ・カトリーナ"
    ],
    "points": 40
  },
  {
    "id": "px-3bc5fd7433",
    "title": "雪月シスターズ",
    "members": [
      "シスター・クレア",
      "白雪巴",
      "弦月藤士郎",
      "海妹四葉"
    ],
    "points": 80
  },
  {
    "id": "px-a8d9751409",
    "title": "雪灯篭",
    "members": [
      "雪花ラミィ",
      "不知火フレア"
    ],
    "points": 40
  },
  {
    "id": "px-8f52af519e",
    "title": "雪美大福",
    "members": [
      "雪汝",
      "椎名唯華"
    ],
    "points": 40
  },
  {
    "id": "px-84b4673bd5",
    "title": "先輩勝たせてください",
    "members": [
      "白上フブキ",
      "戌神ころね",
      "不知火フレア",
      "沙花叉クロヱ"
    ],
    "points": 80
  },
  {
    "id": "px-a65f1ab60b",
    "title": "素DT",
    "members": [
      "三枝明那",
      "甲斐田晴"
    ],
    "points": 40
  },
  {
    "id": "px-77770a73a4",
    "title": "双龍会",
    "members": [
      "リゼ・ヘルエスタ",
      "加賀美ハヤト"
    ],
    "points": 40
  },
  {
    "id": "px-450c154a53",
    "title": "早足組",
    "members": [
      "戌亥とこ",
      "フレン・E・ルスタリオ",
      "セフィナ",
      "Alban Knox"
    ],
    "points": 80
  },
  {
    "id": "px-62308d18c9",
    "title": "騒音姉妹",
    "members": [
      "赤羽葉子",
      "郡道美玲"
    ],
    "points": 40
  },
  {
    "id": "px-1dd0532b77",
    "title": "太陽組",
    "members": [
      "北見遊征",
      "風楽奏斗",
      "渡会雲雀"
    ],
    "points": 60
  },
  {
    "id": "px-6a11b3a63d",
    "title": "大空家",
    "members": [
      "舞元啓介",
      "大空スバル",
      "しぐれうい"
    ],
    "points": 60
  },
  {
    "id": "px-040d196077",
    "title": "大空建設",
    "members": [
      "夏色まつり",
      "大空スバル",
      "癒月ちょこ",
      "姫森ルーナ"
    ],
    "points": 80
  },
  {
    "id": "px-abe23fa9a7",
    "title": "鷹偽タイガー",
    "members": [
      "虎金妃笑虎",
      "鷹嶺ルイ"
    ],
    "points": 40
  },
  {
    "id": "px-a3fd2287da",
    "title": "鷹匠",
    "members": [
      "鷹宮リオン",
      "ジョー・力一"
    ],
    "points": 40
  },
  {
    "id": "px-3de605f75a",
    "title": "探偵と助手",
    "members": [
      "シェリン・バーガンディ",
      "三枝明那"
    ],
    "points": 40
  },
  {
    "id": "px-6be7e4cd30",
    "title": "暖色組",
    "members": [
      "鈴鳴つづり",
      "百灯キョーコ"
    ],
    "points": 40
  },
  {
    "id": "px-e7cbb6aa88",
    "title": "超ハイパーULTRRRRRA C",
    "members": [
      "轟京子",
      "鏑木ろこ",
      "立伝都々",
      "Meloco Kyoran",
      "Zeal Ginjoka"
    ],
    "points": 100
  },
  {
    "id": "px-fde1604326",
    "title": "痛面組",
    "members": [
      "桜凛月",
      "三枝明那",
      "黛灰"
    ],
    "points": 60
  },
  {
    "id": "px-f07006dbdf",
    "title": "泥棒建設",
    "members": [
      "猫又おかゆ",
      "大神ミオ",
      "白上フブキ",
      "鷹嶺ルイ",
      "ラプラス・ダークネス",
      "戌神ころね"
    ],
    "points": 100
  },
  {
    "id": "px-b31a46f444",
    "title": "適当スペシャルズ",
    "members": [
      "笹木咲",
      "フレン・E・ルスタリオ",
      "長尾景",
      "東堂コハク"
    ],
    "points": 80
  },
  {
    "id": "px-87353e8b96",
    "title": "天下統一",
    "members": [
      "紫咲シオン",
      "兎田ぺこら"
    ],
    "points": 40
  },
  {
    "id": "px-fd9f9d069f",
    "title": "天鷹コラボ3姉妹",
    "members": [
      "白上フブキ",
      "白銀ノエル",
      "鷹嶺ルイ"
    ],
    "points": 60
  },
  {
    "id": "px-5f0ff782cf",
    "title": "伝説ーズ",
    "members": [
      "不破湊",
      "イブラヒム"
    ],
    "points": 40
  },
  {
    "id": "px-d9bc3ac949",
    "title": "刀える",
    "members": [
      "剣持刀也",
      "える"
    ],
    "points": 40
  },
  {
    "id": "px-c9a60ed591",
    "title": "刀リリ",
    "members": [
      "剣持刀也",
      "夕陽リリ"
    ],
    "points": 40
  },
  {
    "id": "px-6ba8c14d4f",
    "title": "唐揚げレモン",
    "members": [
      "える",
      "郡道美玲"
    ],
    "points": 40
  },
  {
    "id": "px-e3c8ac0c96",
    "title": "桃サンゴ",
    "members": [
      "安土桃",
      "周央サンゴ"
    ],
    "points": 40
  },
  {
    "id": "px-ad868bc339",
    "title": "桃色音楽教室",
    "members": [
      "郡道美玲",
      "鈴鹿詩子"
    ],
    "points": 40
  },
  {
    "id": "px-9293ce7df2",
    "title": "桃色冷蔵庫",
    "members": [
      "宇志海いちご",
      "夕陽リリ"
    ],
    "points": 40
  },
  {
    "id": "px-f473e9aa44",
    "title": "桃鈴家",
    "members": [
      "桃鈴ねね",
      "さくらみこ",
      "夜空メル"
    ],
    "points": 60
  },
  {
    "id": "px-baa4d39583",
    "title": "桃鈴姉妹",
    "members": [
      "さくらみこ",
      "桃鈴ねね"
    ],
    "points": 40
  },
  {
    "id": "px-ea0ddc8276",
    "title": "頭ピンク組",
    "members": [
      "宝鐘マリン",
      "博衣こより"
    ],
    "points": 40
  },
  {
    "id": "px-ad91b493a8",
    "title": "同居ーず",
    "members": [
      "桐生ココ",
      "天音かなた",
      "星街すいせい"
    ],
    "points": 60
  },
  {
    "id": "px-03e7e98c53",
    "title": "童話組",
    "members": [
      "物述有栖",
      "童田明治",
      "御伽原江良"
    ],
    "points": 60
  },
  {
    "id": "px-7ca26ea2af",
    "title": "特攻4姉妹",
    "members": [
      "星街すいせい",
      "アキ・ローゼンタール",
      "獅白ぼたん",
      "鷹嶺ルイ"
    ],
    "points": 80
  },
  {
    "id": "px-7455c11cc9",
    "title": "内股ガニ股",
    "members": [
      "花畑チャイカ",
      "社築"
    ],
    "points": 40
  },
  {
    "id": "px-ed8098ea07",
    "title": "謎いつメン",
    "members": [
      "社築",
      "黒井しば",
      "アンジュ・カトリーナ",
      "周央サンゴ"
    ],
    "points": 80
  },
  {
    "id": "px-a02359df4a",
    "title": "肉natioN",
    "members": [
      "ラトナ・プティ",
      "イブラヒム",
      "獅子堂あかり",
      "五十嵐梨花",
      "Shu Yamino"
    ],
    "points": 100
  },
  {
    "id": "px-ee922bff4d",
    "title": "猫しか勝たん",
    "members": [
      "文野環",
      "葉山舞鈴",
      "ニュイ・ソシエール",
      "シェリン・バーガンディ"
    ],
    "points": 80
  },
  {
    "id": "px-e092081389",
    "title": "農嬢",
    "members": [
      "舞元啓介",
      "鷹宮リオン"
    ],
    "points": 40
  },
  {
    "id": "px-9acc2f632d",
    "title": "白亜紀",
    "members": [
      "白上フブキ",
      "アキ・ローゼンタール"
    ],
    "points": 40
  },
  {
    "id": "px-2170dbe869",
    "title": "白厨夢",
    "members": [
      "白百合リリィ",
      "夢追翔"
    ],
    "points": 40
  },
  {
    "id": "px-f2e174a75f",
    "title": "白茶",
    "members": [
      "加賀美ハヤト",
      "レオス・ヴィンセント"
    ],
    "points": 40
  },
  {
    "id": "px-249ae93274",
    "title": "爆乳組",
    "members": [
      "アンジュ・カトリーナ",
      "愛園愛美",
      "ニュイ・ソシエール"
    ],
    "points": 60
  },
  {
    "id": "px-f798dee215",
    "title": "秘密結社holoX",
    "members": [
      "ラプラス・ダークネス",
      "鷹嶺ルイ",
      "博衣こより",
      "沙花叉クロヱ",
      "風真いろは"
    ],
    "points": 100
  },
  {
    "id": "px-0ac710f634",
    "title": "百科捜研",
    "members": [
      "百灯キョーコ",
      "宙科そぴあ"
    ],
    "points": 40
  },
  {
    "id": "px-16902001e1",
    "title": "不知火建設",
    "members": [
      "不知火フレア",
      "尾丸ポルカ",
      "さくらみこ",
      "星街すいせい",
      "白銀ノエル"
    ],
    "points": 100
  },
  {
    "id": "px-bdcf64bb89",
    "title": "不良不死",
    "members": [
      "緑仙",
      "久遠千歳"
    ],
    "points": 40
  },
  {
    "id": "px-54bc90767e",
    "title": "富・名声・力",
    "members": [
      "笹木咲",
      "フミ",
      "フレン・E・ルスタリオ",
      "アクシア・クローネ"
    ],
    "points": 80
  },
  {
    "id": "px-edb71950fc",
    "title": "舞スバ",
    "members": [
      "舞元啓介",
      "大空スバル"
    ],
    "points": 40
  },
  {
    "id": "px-dc78d98483",
    "title": "舞ちぐ",
    "members": [
      "舞元啓介",
      "西園チグサ"
    ],
    "points": 40
  },
  {
    "id": "px-714b140164",
    "title": "舞元力一",
    "members": [
      "舞元啓介",
      "ジョー・力一"
    ],
    "points": 40
  },
  {
    "id": "px-5c6e9500e5",
    "title": "楓と美兎",
    "members": [
      "樋口楓",
      "月ノ美兎"
    ],
    "points": 40
  },
  {
    "id": "px-1e93bb85a1",
    "title": "風紀委員",
    "members": [
      "樋口楓",
      "社築",
      "リゼ・ヘルエスタ",
      "イブラヒム",
      "緋八マナ"
    ],
    "points": 100
  },
  {
    "id": "px-cf4cfc4f92",
    "title": "変態ジェントルマン",
    "members": [
      "響咲リオナ",
      "虎金妃笑虎",
      "輪堂千速"
    ],
    "points": 60
  },
  {
    "id": "px-e9d0862637",
    "title": "片目隠れズ",
    "members": [
      "健屋花那",
      "弦月藤士郎"
    ],
    "points": 40
  },
  {
    "id": "px-7048ffc688",
    "title": "保健室組",
    "members": [
      "緑仙",
      "黛灰"
    ],
    "points": 40
  },
  {
    "id": "px-7615c46e02",
    "title": "放課後ぎるてぃーず",
    "members": [
      "獅子堂あかり",
      "鏑木ろこ",
      "五十嵐梨花",
      "ソフィア・ヴァレンタイン"
    ],
    "points": 80
  },
  {
    "id": "px-1a3c69daeb",
    "title": "本間ノ葛也",
    "members": [
      "本間ひまわり",
      "月ノ美兎",
      "葛葉",
      "剣持刀也"
    ],
    "points": 80
  },
  {
    "id": "px-bde66b0b8f",
    "title": "本日中まで",
    "members": [
      "渋谷ハジメ",
      "葛葉",
      "不破湊",
      "天ヶ瀬むゆ",
      "小清水透"
    ],
    "points": 100
  },
  {
    "id": "px-f01c05f533",
    "title": "魔王と三従者",
    "members": [
      "三枝明那",
      "グウェル・オス・ガール",
      "ヤン・ナリ",
      "レオス・ヴィンセント"
    ],
    "points": 80
  },
  {
    "id": "px-94e96fe562",
    "title": "魔武天",
    "members": [
      "本間ひまわり",
      "加賀美ハヤト",
      "アルス・アルマル",
      "天宮こころ",
      "シェリン・バーガンディ",
      "不破湊",
      "甲斐田晴"
    ],
    "points": 100
  },
  {
    "id": "px-aa78521459",
    "title": "魔法少女ホロウィッチ!",
    "members": [
      "紫咲シオン",
      "沙花叉クロヱ",
      "宝鐘マリン",
      "さくらみこ",
      "天音かなた",
      "姫森ルーナ",
      "白上フブキ",
      "雪花ラミィ"
    ],
    "points": 100
  },
  {
    "id": "px-8272a486cb",
    "title": "満身創痍ズ",
    "members": [
      "珠乃井ナナ",
      "ルンルン"
    ],
    "points": 40
  },
  {
    "id": "px-38c96f3c9a",
    "title": "夢月星",
    "members": [
      "桜凛月",
      "ベルモンド・バンデラス",
      "弦月藤士郎",
      "空星きらめ"
    ],
    "points": 80
  },
  {
    "id": "px-9da02a49dd",
    "title": "夢見月",
    "members": [
      "ベルモンド・バンデラス",
      "夢月ロア"
    ],
    "points": 40
  },
  {
    "id": "px-3e3afc0f09",
    "title": "夢星家",
    "members": [
      "夢追翔",
      "星川サラ"
    ],
    "points": 40
  },
  {
    "id": "px-7832c28f48",
    "title": "無様ゲーミング部",
    "members": [
      "周央サンゴ",
      "石神のぞみ",
      "栞葉るり",
      "梢桃音"
    ],
    "points": 80
  },
  {
    "id": "px-18af48bcf9",
    "title": "名前のない組",
    "members": [
      "える",
      "ドーラ",
      "シスター・クレア",
      "花畑チャイカ"
    ],
    "points": 80
  },
  {
    "id": "px-af19012e2e",
    "title": "明るいともだち",
    "members": [
      "倉持めると",
      "司賀りこ",
      "綺沙良",
      "早乙女ベリー"
    ],
    "points": 80
  },
  {
    "id": "px-251be19ae8",
    "title": "明日晴れる花那",
    "members": [
      "甲斐田晴",
      "健屋花那"
    ],
    "points": 40
  },
  {
    "id": "px-7afb0c8418",
    "title": "夜王国",
    "members": [
      "不破湊",
      "白雪巴"
    ],
    "points": 40
  },
  {
    "id": "px-6c99c3229e",
    "title": "夜王国",
    "members": [
      "不破湊",
      "白雪巴",
      "グウェル・オス・ガール"
    ],
    "points": 60
  },
  {
    "id": "px-d262a36c25",
    "title": "夜猫部",
    "members": [
      "夜牛詩乃",
      "猫屋敷美紅"
    ],
    "points": 40
  },
  {
    "id": "px-6bbca62b9a",
    "title": "油飯屋",
    "members": [
      "三枝明那",
      "黛灰",
      "不破湊",
      "イブラヒム"
    ],
    "points": 80
  },
  {
    "id": "px-f81ca4f4bb",
    "title": "妖花水月",
    "members": [
      "奈羅花",
      "小清水透",
      "八神ツクモ"
    ],
    "points": 60
  },
  {
    "id": "px-7bdfe8642e",
    "title": "葉海安",
    "members": [
      "葛葉",
      "安土桃",
      "海妹四葉"
    ],
    "points": 60
  },
  {
    "id": "px-d5fa2ca7c5",
    "title": "陽キャーズ",
    "members": [
      "社築",
      "エクス・アルビオ",
      "夜見れな",
      "星川サラ"
    ],
    "points": 80
  },
  {
    "id": "px-4c91e62e21",
    "title": "翌日タンバリン倶楽部",
    "members": [
      "潤羽るしあ",
      "角巻わため"
    ],
    "points": 40
  },
  {
    "id": "px-5a81438d1d",
    "title": "龍ノ羽音",
    "members": [
      "桐生ココ",
      "白銀ノエル",
      "潤羽るしあ",
      "天音かなた"
    ],
    "points": 80
  },
  {
    "id": "px-2a8de5f4c7",
    "title": "両手にガキ",
    "members": [
      "音乃瀬奏",
      "一条莉々華",
      "轟はじめ"
    ],
    "points": 60
  },
  {
    "id": "px-29ace8aa1c",
    "title": "輪廻心中",
    "members": [
      "宇志海いちご",
      "矢車りね"
    ],
    "points": 40
  },
  {
    "id": "px-c3b1b8d7b2",
    "title": "乖離",
    "members": [
      "黛灰",
      "夕陽リリ"
    ],
    "points": 40
  },
  {
    "id": "px-0c3c0dfa8b",
    "title": "卍組",
    "members": [
      "湊あくあ",
      "紫咲シオン",
      "百鬼あやめ"
    ],
    "points": 60
  },
  {
    "id": "px-6b66d02bdb",
    "title": "祓魔王",
    "members": [
      "えま★おうがすと",
      "長尾景"
    ],
    "points": 40
  }
];
