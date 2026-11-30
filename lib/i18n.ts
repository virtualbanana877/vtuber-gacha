export type Lang = "ja" | "en" | "ko" | "zh";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" },
  { code: "ko", label: "한국어" },
  { code: "zh", label: "繁體中文" },
];

const ja = {
  siteLang: "表示言語",
  tagline: "カプセルを開けて、運命の1人に出会おう",
  searching: "運命のVtuberを探しています...",
  noMatch: "条件に合うVtuberがいません。絞り込みを変えてください",
  loadError: "データを読み込めませんでした。時間をおいて再読み込みしてください。",
  roll: "ガチャを回す", rollAgain: "もう一度まわす", daily: "今日の運命", dailyLabel: "今日の運命のVtuber",
  watch: "YouTubeで会いに行く", share: "結果をシェア",
  shareRoll: "運命のVtuber「{name}」に出会ったよ！ #Vtuberガチャ",
  shareDaily: "今日の運命のVtuberは「{name}」！ #Vtuberガチャ",
  filtersTitle: "絞り込み(対象 {n}人)",
  group: "事務所", any: "指定なし", indie: "Independent(個人・無所属)", otherGroups: "その他の事務所",
  language: "言語", subs: "登録者数", activeOnly: "活動中のみ", reset: "条件をリセット",
  country: "国", countryAll: "すべての国", countryUnknown: "不明",
  history: "履歴", historyTitle: "履歴({n})", unofficial: "非公式アプリです。", aboutLink: "出典・免責",
  subsFmt: "{n}人",
  pickerTitle: "どの国のVtuberを探しますか?", pickerDesc: "複数選べます。あとから絞り込みでいつでも変えられます。",
  pickerOk: "はじめる", pickerAll: "すべての国",
  band0: "指定なし", band1: "〜1万", band2: "1万〜10万", band3: "10万〜",
};
export type Dict = typeof ja;

const en: Dict = {
  siteLang: "Language",
  tagline: "Open a capsule and meet your destined VTuber",
  searching: "Finding your destined VTuber...",
  noMatch: "No VTubers match. Try changing the filters.",
  loadError: "Couldn't load the data. Please reload later.",
  roll: "Spin the gacha", rollAgain: "Spin again", daily: "Today's destiny", dailyLabel: "Today's destined VTuber",
  watch: "Meet them on YouTube", share: "Share result",
  shareRoll: "I met my destined VTuber: {name}! #VtuberGacha",
  shareDaily: "My VTuber of the day is {name}! #VtuberGacha",
  filtersTitle: "Filters ({n} VTubers)",
  group: "Agency", any: "Any", indie: "Independent", otherGroups: "Other agencies",
  language: "Language", subs: "Subscribers", activeOnly: "Active only", reset: "Reset filters",
  country: "Country", countryAll: "All countries", countryUnknown: "Unknown",
  history: "History", historyTitle: "History ({n})", unofficial: "Unofficial fan site.", aboutLink: "Sources & disclaimer",
  subsFmt: "{n} subscribers",
  pickerTitle: "Which country's VTubers do you want to find?", pickerDesc: "You can pick more than one. You can change this anytime in the filters.",
  pickerOk: "Start", pickerAll: "All countries",
  band0: "Any", band1: "Under 10K", band2: "10K–100K", band3: "100K+",
};

const ko: Dict = {
  siteLang: "언어",
  tagline: "캡슐을 열어 운명의 버튜버를 만나보세요",
  searching: "운명의 버튜버를 찾고 있어요...",
  noMatch: "조건에 맞는 버튜버가 없어요. 필터를 바꿔 보세요.",
  loadError: "데이터를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.",
  roll: "뽑기 돌리기", rollAgain: "다시 돌리기", daily: "오늘의 운명", dailyLabel: "오늘의 운명의 버튜버",
  watch: "YouTube에서 만나러 가기", share: "결과 공유",
  shareRoll: "운명의 버튜버 「{name}」을(를) 만났어요! #버튜버가챠",
  shareDaily: "오늘의 운명의 버튜버는 「{name}」! #버튜버가챠",
  filtersTitle: "필터 (대상 {n}명)",
  group: "소속사", any: "상관없음", indie: "개인·무소속", otherGroups: "기타 소속사",
  language: "언어", subs: "구독자 수", activeOnly: "활동 중만", reset: "조건 초기화",
  country: "국가", countryAll: "모든 국가", countryUnknown: "알 수 없음",
  history: "기록", historyTitle: "기록 ({n})", unofficial: "비공식 팬 사이트입니다.", aboutLink: "출처·면책",
  subsFmt: "구독자 {n}명",
  pickerTitle: "어느 나라의 버튜버를 찾고 싶나요?", pickerDesc: "여러 곳을 고를 수 있어요. 필터에서 언제든 바꿀 수 있어요.",
  pickerOk: "시작", pickerAll: "모든 국가",
  band0: "상관없음", band1: "1만 미만", band2: "1만~10만", band3: "10만 이상",
};

const zh: Dict = {
  siteLang: "介面語言",
  tagline: "打開膠囊，遇見命運中的 VTuber",
  searching: "正在尋找命運中的 VTuber...",
  noMatch: "沒有符合條件的 VTuber，請調整篩選條件",
  loadError: "無法載入資料，請稍後再重新整理。",
  roll: "轉扭蛋", rollAgain: "再轉一次", daily: "今日命運", dailyLabel: "今日命運的 VTuber",
  watch: "前往 YouTube 見面", share: "分享結果",
  shareRoll: "我遇見了命運中的 VTuber「{name}」！ #VTuber扭蛋",
  shareDaily: "今日命運的 VTuber 是「{name}」！ #VTuber扭蛋",
  filtersTitle: "篩選（共 {n} 位）",
  group: "經紀公司", any: "不限", indie: "個人勢／無所屬", otherGroups: "其他經紀公司",
  language: "語言", subs: "訂閱人數", activeOnly: "僅活動中", reset: "重設條件",
  country: "國家／地區", countryAll: "所有國家／地區", countryUnknown: "不明",
  history: "紀錄", historyTitle: "紀錄（{n}）", unofficial: "非官方粉絲網站。", aboutLink: "來源與免責聲明",
  subsFmt: "{n} 位訂閱",
  pickerTitle: "想尋找哪個國家／地區的 VTuber？", pickerDesc: "可以複選，之後也能在篩選中隨時更改。",
  pickerOk: "開始", pickerAll: "所有國家／地區",
  band0: "不限", band1: "1 萬以下", band2: "1 萬～10 萬", band3: "10 萬以上",
};

export const dict: Record<Lang, Dict> = { ja, en, ko, zh };

export const fmt = (s: string, v: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k: string) => String(v[k] ?? ""));
const uiLocale = (l: Lang) => (l === "zh" ? "zh-Hant" : l);

export function detectLang(): Lang {
  const n = (navigator.language || "en").toLowerCase();
  if (n.startsWith("ja")) return "ja";
  if (n.startsWith("ko")) return "ko";
  if (n.startsWith("zh")) return "zh";
  return "en";
}

// ブラウザの言語設定に国が入っているときだけ、その国を初期選択にする(en だけなら選ばない)
export function guessCountry(): string | undefined {
  try {
    const loc = new Intl.Locale(navigator.language);
    if (loc.region) return loc.region;
    return ({ ja: "JP", ko: "KR", id: "ID", th: "TH", vi: "VN" } as Record<string, string>)[loc.language];
  } catch {
    return undefined;
  }
}

const flag = (code: string) => String.fromCodePoint(...Array.from(code.toUpperCase()).map((c) => 0x1f1a5 + c.charCodeAt(0)));
export function countryLabel(code: string, ui: Lang, unknown: string): string {
  if (!code) return unknown;
  let name = code;
  try { name = new Intl.DisplayNames([uiLocale(ui)], { type: "region" }).of(code) ?? code; } catch { /* コードのまま */ }
  return `${/^[A-Za-z]{2}$/.test(code) ? flag(code) + " " : ""}${name}`;
}

const LCODE: Record<string, string> = { jp: "ja", cn: "zh", kr: "ko" };
export function langName(code: string, ui: Lang): string {
  try { return new Intl.DisplayNames([uiLocale(ui)], { type: "language" }).of(LCODE[code] ?? code) ?? code.toUpperCase(); } catch { return code.toUpperCase(); }
}
