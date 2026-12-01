// カップリング/グループ実績の定義リスト。scripts/build-pairs.mjs で生成した(手で直す場合は再生成で消える点に注意)。
// 出典: ピクシブ百科事典「ホロライブのコンビ・グループタグ一覧」(生成日 2026-12-01、解析 450 件中メンバー全員が登録データにいた 386 件を採用)。
// メンバー全員を集めると実績解除になる。手動で足す場合は PAIRS の後ろに同じ形式で追加する。
export type PairDef = {
  id: string;
  title: string; // 実績名(そのまま表示される)
  members: string[];
  points?: number; // 省略時は 40 pt
};

export const PAIRS: PairDef[] = [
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
    "id": "px-d92585155d",
    "title": "AS_tar",
    "members": [
      "AZKi",
      "星街すいせい"
    ],
    "points": 40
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
    "id": "px-ab145820e0",
    "title": "meaqua",
    "members": [
      "神楽めあ",
      "湊あくあ"
    ],
    "points": 40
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
    "id": "px-88dd68f2d1",
    "title": "O'riends",
    "members": [
      "桃鈴ねね",
      "小鳥遊キアラ"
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
    "id": "px-773e930525",
    "title": "あっぷれあ",
    "members": [
      "アキ・ローゼンタール",
      "不知火フレア"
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
    "id": "px-0cafcf1786",
    "title": "イカロスジェットコースター",
    "members": [
      "大空スバル",
      "常闇トワ"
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
    "id": "px-d84fc35a4f",
    "title": "ういござ",
    "members": [
      "しぐれうい",
      "風真いろは"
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
    "id": "px-55616786dd",
    "title": "エターナルイ",
    "members": [
      "常闇トワ",
      "鷹嶺ルイ"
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
    "id": "px-a04276ff27",
    "title": "エンジェルヘヴン",
    "members": [
      "大空スバル",
      "アキ・ローゼンタール"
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
    "id": "px-9772f62366",
    "title": "かーにゃび",
    "members": [
      "猫又おかゆ",
      "輪堂千速"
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
    "id": "px-b8e5b18531",
    "title": "キアラでん",
    "members": [
      "小鳥遊キアラ",
      "儒烏風亭らでん"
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
    "id": "px-dfebde571c",
    "title": "ケミカルサイエンス",
    "members": [
      "博衣こより",
      "宙科そぴあ"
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
    "id": "px-1dfbd666a7",
    "title": "しゃちいぬ",
    "members": [
      "沙花叉クロヱ",
      "戌神ころね"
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
    "id": "px-adcc122880",
    "title": "ジョ烏風亭",
    "members": [
      "ジョー・力一",
      "儒烏風亭らでん"
    ],
    "points": 40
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
    "id": "px-1cadfab06d",
    "title": "たかマリ",
    "members": [
      "宝鐘マリン",
      "鷹嶺ルイ"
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
    "id": "px-40ba12ca17",
    "title": "ちょこスバ",
    "members": [
      "癒月ちょこ",
      "大空スバル"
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
    "id": "px-008c9c2a44",
    "title": "デカマンダー",
    "members": [
      "熱千めら",
      "百灯キョーコ"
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
    "id": "px-400b4d3d46",
    "title": "でび様と鷹女",
    "members": [
      "でびでび・でびる",
      "鷹嶺ルイ"
    ],
    "points": 40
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
    "id": "px-57a15beec4",
    "title": "なのらとぺこら",
    "members": [
      "姫森ルーナ",
      "兎田ぺこら"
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
    "id": "px-cc077bd386",
    "title": "ぴぎゃしゅわ",
    "members": [
      "虎金妃笑虎",
      "水宮枢"
    ],
    "points": 40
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
    "id": "px-5ea53572b8",
    "title": "フレルーナ",
    "members": [
      "不知火フレア",
      "姫森ルーナ"
    ],
    "points": 40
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
    "id": "px-e9376a8a98",
    "title": "ほしちゃま",
    "members": [
      "星川サラ",
      "赤井はあと"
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
    "id": "px-a5105b314f",
    "title": "まがまがーず",
    "members": [
      "桃鈴ねね",
      "雪花ラミィ"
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
    "id": "px-59ea691e36",
    "title": "みこマリ",
    "members": [
      "さくらみこ",
      "宝鐘マリン"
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
    "id": "px-234cba7c76",
    "title": "ムラサキ・イーロデス",
    "members": [
      "紫咲シオン",
      "ラプラス・ダークネス"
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
    "id": "px-ea81adbf1b",
    "title": "めらそぴ",
    "members": [
      "熱千めら",
      "宙科そぴあ"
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
    "id": "px-b84b8fdc48",
    "title": "メルティーキッス",
    "members": [
      "夜空メル",
      "癒月ちょこ"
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
    "id": "px-f7f72e6ae5",
    "title": "りっちしょこら",
    "members": [
      "鷹嶺ルイ",
      "癒月ちょこ"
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
    "id": "px-f16be9c46f",
    "title": "れなスバ",
    "members": [
      "夜見れな",
      "大空スバル"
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
    "id": "px-34022162e4",
    "title": "ろろめろ",
    "members": [
      "司賀りこ",
      "水宮枢"
    ],
    "points": 40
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
    "id": "px-287745635f",
    "title": "角闇SDS",
    "members": [
      "角巻わため",
      "常闇トワ"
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
    "id": "px-333f7b16ec",
    "title": "神岡家",
    "members": [
      "猫又おかゆ",
      "椎名唯華"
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
    "id": "px-467db7deed",
    "title": "赤髪JK美少女アンマリ",
    "members": [
      "宝鐘マリン",
      "アンジュ・カトリーナ"
    ],
    "points": 40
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
    "id": "px-6be7e4cd30",
    "title": "暖色組",
    "members": [
      "鈴鳴つづり",
      "百灯キョーコ"
    ],
    "points": 40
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
    "id": "px-9acc2f632d",
    "title": "白亜紀",
    "members": [
      "白上フブキ",
      "アキ・ローゼンタール"
    ],
    "points": 40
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
    "id": "px-edb71950fc",
    "title": "舞スバ",
    "members": [
      "舞元啓介",
      "大空スバル"
    ],
    "points": 40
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
    "id": "px-0c3c0dfa8b",
    "title": "卍組",
    "members": [
      "湊あくあ",
      "紫咲シオン",
      "百鬼あやめ"
    ],
    "points": 60
  }
];
