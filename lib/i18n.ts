export type Lang = "ja" | "en" | "ko" | "zh";
export const LANGS: { code: Lang; label: string }[] = [
  { code: "ja", label: "日本語" },
  { code: "en", label: "English" },
  { code: "ko", label: "한국어" },
  { code: "zh", label: "繁體中文" },
];

const ja = {
  siteLang: "表示言語",
  tagline: "カプセルを開けて、運命の1人に出会おう", statsTotal: "登録V {n}人", pickup: "ピックアップ",
  searching: "運命のVを探しています...",
  noMatch: "条件に合うVがいません。絞り込みを変えてください",
  loadError: "データを読み込めませんでした。時間をおいて再読み込みしてください。",
  roll: "ガチャを回す", rollAgain: "もう一度まわす", daily: "今日の運命のV", dailyLabel: "今日の運命のV",
  cardHint: "カードを押すとチャンネルに行けます", tenHint: "カードを押すと大きく見られます", watch: "YouTubeで会いに行く", watchTwitch: "Twitchで会いに行く", watchBilibili: "bilibiliで会いに行く", share: "結果をシェア",
  shareRoll: "運命のV「{name}」に出会ったよ！ #運命のVガチャ",
  shareDaily: "今日の運命のVは「{name}」！ #運命のVガチャ",
  filtersTitle: "絞り込み(対象 {n}人)",
  group: "事務所", any: "指定なし", indie: "個人勢", otherGroups: "その他の事務所",
  language: "言語", subs: "登録者数", activeOnly: "活動中のみ", reset: "条件をリセット",
  country: "国", countryAll: "すべての国", platform: "プラットフォーム", countryUnknown: "不明", langAll: "すべての言語", langUnknown: "言語不明",
  history: "履歴", historyTitle: "履歴({n})", aboutLink: "出典・免責",
  navGacha: "ガチャ", navSearch: "調べる", navGoals: "実績",
  zukan: "図鑑", zukanTitle: "図鑑({x}/{y}人)", zukanEmpty: "まだ引いたVがいません。ガチャを回すと、ここに集まります。",
  deckTitle: "デッキ編成", deckCreate: "デッキを作る", deckEmpty: "まだデッキがありません。手持ちのVで編成を作れます。", deckNamePh: "デッキ名", deckCount: "{x}人選択中（最大12人）", deckAutoGroup: "同じ事務所で自動編成", deckAutoLang: "同じ言語で自動編成", deckSave: "保存する", deckCancel: "やめる", deckShare: "Xでシェア", deckDelete: "削除", deckHint: "カードをタップで選ぶ・外す", deckSize: "{x}人", backupTitle: "データのバックアップ", backupDesc: "図鑑・デッキ・実績をファイルに保存できます。機種変更やデータ消失の備えに。読み込むと今の図鑑に合流します（消えません）。", backupSave: "ファイルに保存", backupLoad: "ファイルから読み込む", backupDone: "{x}人を図鑑に加えました（合計{y}人）", backupError: "読み込めませんでした。バックアップファイルか確認してください。",
  zukanSearch: "名前で探す", zukanShowMissing: "未入手も表示", zukanMissing: "未入手", zukanBack: "ガチャに戻る",
  zukanSortRecent: "最近引いた順", zukanSortName: "名前順", zukanSortSubs: "登録者数順",
  showMore: "もっと見る", ownedLabel: "入手済み",
  submitLink: "いないVを教える", submitTitle: "いないVを教える",
  removeLink: "掲載の削除依頼", removeTitle: "掲載の削除依頼",
  removeDesc: "このサイトに掲載されているご自身(または所属タレント)の情報の削除を希望される場合は、こちらから依頼できます。配信者ご本人だけでなく、モデルやアイコンの絵師(イラストレーター)の方、所属事務所など関係者の方からの依頼も受け付けています。運営が内容を確認してから削除します(即時には消えません)。本人確認のため、追加の連絡をお願いする場合があります。",
  removeUrl: "チャンネルのURL(YouTube / Twitch)", removeReason: "削除を希望する理由", removeContact: "連絡先(任意。メールアドレスやXのアカウントなど)",
  removeButton: "削除を依頼する", removeSending: "送信中…",
  removeOk: "削除依頼を受け付けました。運営が確認してから削除します。",
  removeNotFound: "そのチャンネルは、このサイトに掲載されていませんでした。",
  removeAlreadyReq: "そのチャンネルは、すでに削除依頼を受け付けています。",
  removeInvalid: "URLを確認してください。YouTubeかTwitchのチャンネルURLを入れてください。",
  removeNeedReason: "削除を希望する理由を書いてください。",
  removeError: "送信できませんでした。時間をおいてもう一度試してください。",
  submitDesc: "ガチャに出てこないVがいたら、YouTubeチャンネルのURLか、TwitchのチャンネルURLを貼ってください。確認できたら一覧に自動で追加されます。",
  submitPlaceholder: "https://www.youtube.com/@... または https://www.twitch.tv/...",
  submitButton: "追加する", submitSending: "確認中...",
  submitOk: "「{name}」を追加しました。サイトへの反映は、データ更新が走ったあとになります。",
  submitQueued: "いま確認が混み合っているため、予約として受け付けました。確認が取れ次第、追加されます。",
  submitAlready: "「{name}」はすでに一覧にいます。",
  submitNotVtuber: "Vのチャンネルか確認できませんでした。チャンネルの説明に「Vtuber」「バーチャル」などの記載があるか確認してください。",
  submitInvalid: "チャンネルのURLとして読み取れませんでした。YouTubeの@ハンドルのURLか /channel/UC... のURL、またはTwitchのチャンネルURLを貼ってください。",
  submitError: "うまくいきませんでした。時間をおいてもう一度試してください。",
  submitNotConfigured: "まだ投稿の受け付け設定が終わっていません。管理者の設定が必要です。",
  submitPrivacy: "投稿されたチャンネルの公開情報(名前・アイコン・登録者数など)は、このアプリのデータとして公開されます。",
  dbLink: "登録されているVを調べる", dbTitle: "登録Vを調べる",
  dbDesc: "このアプリに登録されているVを、名前で探せます。自分が登録されているかの確認にもどうぞ。1日1回、狙ったVを直接引くこともできます。",
  dbCount: "{n}人が登録されています", dbFound: "{n}件見つかりました",
  dbNotFound: "見つかりませんでした。まだ登録されていないようです。よければ下のリンクから教えてください。",
  dbAllCountries: "すべての国",
  dbDraw: "このVを引く（1日1回まで）", targetUsed: "今日の指名引きはもう使ったよ（1日1回まで）", dbDrawn: "図鑑に登録しました", dbClose: "閉じる",
  tenPull: "10連ガチャを回す", openAll: "全部開ける", backToTen: "10連の結果に戻る",
  noNewLeft: "この条件では、まだ持ってない人はいません",
  goalPopup: "実績解除!", goalMore: "ほか{n}件", goalsTitle: "図鑑の実績",
  goalTotal: "{n}人集める",
  goalGroupHalf: "{group} の半分を集める", goalGroupAll: "{group} をコンプリート",
  goalLang: "{lang} の人を{n}人集める",
  goalDual: "同じ人をYouTubeとTwitchの両方で引く（{n}人）",
  goalGroupLang: "{group}（{lang}）の人を{n}人集める",
  goalLangSet: "日本語・英語・中国語の人を各{n}人集める",
  allGroups: "すべての事務所", goalsLink: "実績",
  subsFmt: "{n}人", followersFmt: "{n}人",
  pickerTitle: "どの言語のVを探しますか?", pickerDesc: "複数選べます。あとから絞り込みでいつでも変えられます。",
  noticeTitle: "運命のVガチャへようこそ",
  noticeText: "このサイトは、知らないVに出会うためのサイトです。\n\nYouTube・Twitchの公式で用意されたAPIを用いた、\n正規の方法で公開情報を表示しています。\n\n掲載を希望されない方（ご本人・絵師の方・関係者）は、\n削除依頼フォームからいつでもご連絡ください。", noticeStart: "ガチャをはじめる",
  pickerOk: "はじめる", pickerAll: "すべての言語",
  band0: "指定なし", band1: "〜1万", band2: "1万〜10万", band3: "10万〜",
};
export type Dict = typeof ja;

const en: Dict = {
  siteLang: "Language",
  tagline: "Open a capsule and meet your destined V", statsTotal: "{n} Vs registered", pickup: "Featured",
  searching: "Finding your destined V...",
  noMatch: "No Vs match. Try changing the filters.",
  loadError: "Couldn't load the data. Please reload later.",
  roll: "Spin the gacha", rollAgain: "Spin again", daily: "Today's Destiny V", dailyLabel: "Today's Destiny V",
  cardHint: "Tap the card to visit their channel", tenHint: "Tap a card to see it big", watch: "Meet them on YouTube", watchTwitch: "Meet them on Twitch", watchBilibili: "Meet them on bilibili", share: "Share result",
  shareRoll: "I met my destined V: {name}! #DestinyVGacha",
  shareDaily: "My Destiny V of the day is {name}! #DestinyVGacha",
  filtersTitle: "Filters ({n} Vs)",
  group: "Agency", any: "Any", indie: "Independent", otherGroups: "Other agencies",
  language: "Language", subs: "Subscribers", activeOnly: "Active only", reset: "Reset filters",
  country: "Country", countryAll: "All countries", platform: "Platform", countryUnknown: "Unknown", langAll: "All languages", langUnknown: "Unknown language",
  history: "History", historyTitle: "History ({n})", aboutLink: "Sources & disclaimer",
  navGacha: "Gacha", navSearch: "Browse", navGoals: "Goals",
  zukan: "Collection", zukanTitle: "Collection ({x}/{y})", zukanEmpty: "No Vs yet. Spin the gacha and they will gather here.",
  deckTitle: "Deck Builder", deckCreate: "Build a deck", deckEmpty: "No decks yet. Build one from the Vs you own.", deckNamePh: "Deck name", deckCount: "{x} selected (max 12)", deckAutoGroup: "Auto-build: same agency", deckAutoLang: "Auto-build: same language", deckSave: "Save", deckCancel: "Cancel", deckShare: "Share on X", deckDelete: "Delete", deckHint: "Tap cards to add or remove", deckSize: "{x} members", backupTitle: "Data backup", backupDesc: "Save your collection, decks and achievements to a file — handy for a new device or data loss. Importing merges into your current collection (nothing is erased).", backupSave: "Save to file", backupLoad: "Import from file", backupDone: "Added {x} to your collection ({y} total)", backupError: "Could not import. Please check the file.",
  zukanSearch: "Search by name", zukanShowMissing: "Show not collected too", zukanMissing: "Not collected", zukanBack: "Back to gacha",
  zukanSortRecent: "Recently drawn", zukanSortName: "Name", zukanSortSubs: "Subscribers",
  showMore: "Show more", ownedLabel: "Collected",
  submitLink: "Tell us a missing V", submitTitle: "Tell us a missing V",
  removeLink: "Request removal", removeTitle: "Request removal",
  removeDesc: "If you would like your own (or your talent's) listing removed from this site, you can request it here. Requests are also accepted from illustrators who created the model or icon artwork, agencies, and other related parties. The operator reviews each request before removing anything (it will not disappear immediately). We may contact you to verify identity.",
  removeUrl: "Channel URL (YouTube / Twitch)", removeReason: "Reason for removal", removeContact: "Contact (optional — email, X account, etc.)",
  removeButton: "Send removal request", removeSending: "Sending…",
  removeOk: "Your removal request has been received. The operator will review it before removing the listing.",
  removeNotFound: "That channel is not listed on this site.",
  removeAlreadyReq: "A removal request for that channel has already been received.",
  removeInvalid: "Please check the URL. Enter a YouTube or Twitch channel URL.",
  removeNeedReason: "Please write the reason for removal.",
  removeError: "Could not send. Please try again later.",
  submitDesc: "If a V never shows up in the gacha, paste their YouTube channel URL or Twitch channel URL. Once verified, they are added to the list automatically.",
  submitPlaceholder: "https://www.youtube.com/@... or https://www.twitch.tv/...",
  submitButton: "Add", submitSending: "Checking...",
  submitOk: "Added {name}. It will appear on the site after the next data update runs.",
  submitQueued: "Verification is busy right now, so your request was saved as a reservation. It will be added once verified.",
  submitAlready: "{name} is already in the list.",
  submitNotVtuber: "Couldn't confirm this is a V channel. Please check that the channel description mentions V or similar.",
  submitInvalid: "Couldn't read that as a channel URL. Paste a YouTube @handle or /channel/UC... URL, or a Twitch channel URL.",
  submitError: "Something went wrong. Please try again later.",
  submitNotConfigured: "Submissions are not set up yet. The site admin needs to configure it.",
  submitPrivacy: "The channel's public info (name, icon, subscriber count, etc.) will be published as part of this app's data.",
  dbLink: "Check registered Vs", dbTitle: "Check registered Vs",
  dbDesc: "Search Vs registered in this app by name. You can also check whether you are registered yourself. You can also draw a specific V directly, free once a day.",
  dbCount: "{n} Vs registered", dbFound: "{n} found",
  dbNotFound: "Not found. They may not be registered yet. If so, please tell us via the link below.",
  dbAllCountries: "All countries",
  dbDraw: "Draw this V (once a day)", targetUsed: "You have already used today's pick (once a day)", dbDrawn: "Added to your collection", dbClose: "Close",
  tenPull: "Spin a 10-pull", openAll: "Open all", backToTen: "Back to the 10-pull results",
  noNewLeft: "No one new left in this selection",
  goalPopup: "Achievement unlocked!", goalMore: "+{n} more", goalsTitle: "Collection achievements",
  goalTotal: "Collect {n} Vs",
  goalGroupHalf: "Collect half of {group}", goalGroupAll: "Complete {group}",
  goalLang: "Collect {n} Vs in {lang}",
  goalDual: "Draw the same V on both YouTube and Twitch ({n})",
  goalGroupLang: "Collect {n} Vs from {group} ({lang})",
  goalLangSet: "Collect {n} Vs each in Japanese, English and Chinese",
  allGroups: "All agencies", goalsLink: "Achievements",
  subsFmt: "{n} subscribers", followersFmt: "{n} followers",
  pickerTitle: "Which language's Vs do you want to find?", pickerDesc: "You can pick more than one. You can change this anytime in the filters.",
  noticeTitle: "Welcome to Unmei V Gacha",
  noticeText: "This site is a place to meet VTubers you don't know yet.\n\nUsing the APIs officially provided by YouTube and Twitch,\nwe display public information through legitimate methods.\n\nIf you would rather not be listed (as the streamer, the illustrator, or another related party),\nplease contact us anytime through the removal request form.", noticeStart: "Start the gacha",
  pickerOk: "Start", pickerAll: "All languages",
  band0: "Any", band1: "Under 10K", band2: "10K–100K", band3: "100K+",
};

const ko: Dict = {
  siteLang: "언어",
  tagline: "캡슐을 열어 운명의 V를 만나보세요", statsTotal: "등록 V {n}명", pickup: "픽업",
  searching: "운명의 V를 찾고 있어요...",
  noMatch: "조건에 맞는 V가 없어요. 필터를 바꿔 보세요.",
  loadError: "데이터를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.",
  roll: "뽑기 돌리기", rollAgain: "다시 돌리기", daily: "오늘의 운명의 V", dailyLabel: "오늘의 운명의 V",
  cardHint: "카드를 누르면 채널로 이동해요", tenHint: "카드를 누르면 크게 볼 수 있어요", watch: "YouTube에서 만나러 가기", watchTwitch: "Twitch에서 만나러 가기", watchBilibili: "bilibili에서 만나러 가기", share: "결과 공유",
  shareRoll: "운명의 V 「{name}」을(를) 만났어요! #운명의V가챠",
  shareDaily: "오늘의 운명의 V는 「{name}」! #운명의V가챠",
  filtersTitle: "필터 (대상 {n}명)",
  group: "소속사", any: "상관없음", indie: "개인·무소속", otherGroups: "기타 소속사",
  language: "언어", subs: "구독자 수", activeOnly: "활동 중만", reset: "조건 초기화",
  country: "국가", countryAll: "모든 국가", platform: "플랫폼", countryUnknown: "알 수 없음", langAll: "모든 언어", langUnknown: "언어 알 수 없음",
  history: "기록", historyTitle: "기록 ({n})", aboutLink: "출처·면책",
  navGacha: "뽑기", navSearch: "검색", navGoals: "업적",
  zukan: "도감", zukanTitle: "도감 ({x}/{y}명)", zukanEmpty: "아직 뽑은 V가 없어요. 뽑기를 돌리면 여기에 모여요.",
  deckTitle: "덱 편성", deckCreate: "덱 만들기", deckEmpty: "아직 덱이 없어요. 가진 V로 편성할 수 있어요.", deckNamePh: "덱 이름", deckCount: "{x}명 선택 중 (최대 12명)", deckAutoGroup: "같은 소속으로 자동 편성", deckAutoLang: "같은 언어로 자동 편성", deckSave: "저장", deckCancel: "취소", deckShare: "X에 공유", deckDelete: "삭제", deckHint: "카드를 탭해서 선택·해제", deckSize: "{x}명", backupTitle: "데이터 백업", backupDesc: "도감·덱·실적을 파일로 저장할 수 있어요. 기기 변경이나 데이터 손실에 대비하세요. 불러오면 지금 도감에 합쳐져요(사라지지 않아요).", backupSave: "파일로 저장", backupLoad: "파일에서 불러오기", backupDone: "{x}명을 도감에 추가했어요(총 {y}명)", backupError: "불러오지 못했어요. 백업 파일인지 확인해 주세요.",
  zukanSearch: "이름으로 찾기", zukanShowMissing: "미획득도 표시", zukanMissing: "미획득", zukanBack: "뽑기로 돌아가기",
  zukanSortRecent: "최근 뽑은 순", zukanSortName: "이름순", zukanSortSubs: "구독자순",
  showMore: "더 보기", ownedLabel: "수집 완료",
  submitLink: "없는 V 알려주기", submitTitle: "없는 V 알려주기",
  removeLink: "게재 삭제 요청", removeTitle: "게재 삭제 요청",
  removeDesc: "이 사이트에 게재된 본인(또는 소속 탤런트)의 정보 삭제를 원하시면 여기서 요청할 수 있습니다. 스트리머 본인뿐만 아니라 모델이나 아이콘을 그린 일러스트레이터, 소속사 등 관계자분들의 요청도 받고 있습니다. 운영자가 내용을 확인한 뒤 삭제합니다(즉시 사라지지 않습니다). 본인 확인을 위해 추가로 연락드릴 수 있습니다.",
  removeUrl: "채널 URL (YouTube / Twitch)", removeReason: "삭제를 원하는 이유", removeContact: "연락처 (선택. 이메일이나 X 계정 등)",
  removeButton: "삭제 요청 보내기", removeSending: "보내는 중…",
  removeOk: "삭제 요청을 접수했습니다. 운영자가 확인한 뒤 삭제합니다.",
  removeNotFound: "그 채널은 이 사이트에 게재되어 있지 않습니다.",
  removeAlreadyReq: "그 채널은 이미 삭제 요청이 접수되어 있습니다.",
  removeInvalid: "URL을 확인해 주세요. YouTube나 Twitch 채널 URL을 입력해 주세요.",
  removeNeedReason: "삭제를 원하는 이유를 적어 주세요.",
  removeError: "보내지 못했습니다. 시간을 두고 다시 시도해 주세요.",
  submitDesc: "뽑기에 나오지 않는 V가 있으면 YouTube 채널 URL이나 Twitch 채널 URL을 붙여 넣어 주세요. 확인되면 목록에 자동으로 추가돼요.",
  submitPlaceholder: "https://www.youtube.com/@... 또는 https://www.twitch.tv/...",
  submitButton: "추가하기", submitSending: "확인 중...",
  submitOk: "「{name}」을(를) 추가했어요. 데이터 업데이트가 돌면 사이트에 반영돼요.",
  submitQueued: "지금 확인이 몰려 있어 예약으로 접수했어요. 확인이 끝나면 추가돼요.",
  submitAlready: "「{name}」은(는) 이미 목록에 있어요.",
  submitNotVtuber: "V 채널인지 확인하지 못했어요. 채널 설명에 V 등의 표기가 있는지 확인해 주세요.",
  submitInvalid: "채널 URL로 읽지 못했어요. YouTube @핸들 URL이나 /channel/UC... URL, 또는 Twitch 채널 URL을 붙여 넣어 주세요.",
  submitError: "잘되지 않았어요. 잠시 후 다시 시도해 주세요.",
  submitNotConfigured: "아직 접수 설정이 끝나지 않았어요. 관리자 설정이 필요해요.",
  submitPrivacy: "알려주신 채널의 공개 정보(이름, 아이콘, 구독자 수 등)는 이 앱의 데이터로 공개돼요.",
  dbLink: "등록된 V 확인하기", dbTitle: "등록된 V 확인하기",
  dbDesc: "이 앱에 등록된 V를 이름으로 찾을 수 있어요. 본인이 등록되어 있는지도 확인할 수 있어요. 하루에 한 번, 원하는 V를 직접 뽑을 수도 있어요.",
  dbCount: "{n}명이 등록되어 있어요", dbFound: "{n}명 찾았어요",
  dbNotFound: "찾지 못했어요. 아직 등록되지 않은 것 같아요. 아래 링크로 알려 주세요.",
  dbAllCountries: "모든 국가",
  dbDraw: "이 V 뽑기 (하루 1회)", targetUsed: "오늘의 지명 뽑기는 이미 썼어요 (하루 1회)", dbDrawn: "도감에 등록했어요", dbClose: "닫기",
  tenPull: "10연속 뽑기 돌리기", openAll: "전부 열기", backToTen: "10연속 결과로 돌아가기",
  noNewLeft: "이 조건에서는 아직 없는 사람이 없어요",
  goalPopup: "업적 달성!", goalMore: "외 {n}개", goalsTitle: "도감 업적",
  goalTotal: "{n}명 모으기",
  goalGroupHalf: "{group}의 절반 모으기", goalGroupAll: "{group} 컴플리트",
  goalLang: "{lang}의 V {n}명 모으기",
  goalDual: "같은 사람을 YouTube와 Twitch 양쪽에서 뽑기 ({n}명)",
  goalGroupLang: "{group}({lang})의 V {n}명 모으기",
  goalLangSet: "일본어·영어·중국어의 V를 각 {n}명 모으기",
  allGroups: "모든 소속", goalsLink: "업적",
  subsFmt: "구독자 {n}명", followersFmt: "팔로워 {n}명",
  pickerTitle: "어느 언어의 V를 찾고 싶나요?", pickerDesc: "여러 곳을 고를 수 있어요. 필터에서 언제든 바꿀 수 있어요.",
  noticeTitle: "운명의 V 가챠에 오신 것을 환영합니다",
  noticeText: "이 사이트는 아직 모르는 V와 만나기 위한 사이트입니다.\n\nYouTube와 Twitch가 공식으로 제공하는 API를 이용한,\n정규적인 방법으로 공개 정보를 표시하고 있습니다.\n\n게재를 원하지 않으시는 분(본인, 일러스트레이터, 관계자)은,\n삭제 요청 양식으로 언제든지 연락해 주세요.", noticeStart: "가챠 시작하기",
  pickerOk: "시작", pickerAll: "모든 언어",
  band0: "상관없음", band1: "1만 미만", band2: "1만~10만", band3: "10만 이상",
};

const zh: Dict = {
  siteLang: "介面語言",
  tagline: "打開膠囊，遇見命運中的 V", statsTotal: "已登記 V {n} 人", pickup: "精選",
  searching: "正在尋找命運中的 V...",
  noMatch: "沒有符合條件的 V，請調整篩選條件",
  loadError: "無法載入資料，請稍後再重新整理。",
  roll: "轉扭蛋", rollAgain: "再轉一次", daily: "今日命運的 V", dailyLabel: "今日命運的 V",
  cardHint: "點按卡片即可前往頻道", tenHint: "點按卡片可以看大圖", watch: "前往 YouTube 見面", watchTwitch: "前往 Twitch 見面", watchBilibili: "前往 bilibili 見面", share: "分享結果",
  shareRoll: "我遇見了命運中的 V「{name}」！ #命運V扭蛋",
  shareDaily: "今日命運的 V 是「{name}」！ #命運V扭蛋",
  filtersTitle: "篩選（共 {n} 位）",
  group: "經紀公司", any: "不限", indie: "個人勢／無所屬", otherGroups: "其他經紀公司",
  language: "語言", subs: "訂閱人數", activeOnly: "僅活動中", reset: "重設條件",
  country: "國家／地區", countryAll: "所有國家／地區", platform: "平台", countryUnknown: "不明", langAll: "所有語言", langUnknown: "語言不明",
  history: "紀錄", historyTitle: "紀錄（{n}）", aboutLink: "來源與免責聲明",
  navGacha: "扭蛋", navSearch: "查詢", navGoals: "成就",
  zukan: "圖鑑", zukanTitle: "圖鑑（{x}/{y}位）", zukanEmpty: "還沒有抽到的 V。轉扭蛋後就會收集在這裡。",
  deckTitle: "牌組編成", deckCreate: "建立牌組", deckEmpty: "還沒有牌組。可以用已擁有的 V 來編成。", deckNamePh: "牌組名稱", deckCount: "已選 {x} 人（最多12人）", deckAutoGroup: "以同事務所自動編成", deckAutoLang: "以同語言自動編成", deckSave: "儲存", deckCancel: "取消", deckShare: "在 X 分享", deckDelete: "刪除", deckHint: "點按卡片來選擇・取消", deckSize: "{x}人", backupTitle: "資料備份", backupDesc: "可以把圖鑑・牌組・成就存成檔案，方便換裝置或預防資料遺失。讀入時會與目前的圖鑑合併（不會消失）。", backupSave: "儲存為檔案", backupLoad: "從檔案讀入", backupDone: "已將 {x} 人加入圖鑑（共 {y} 人）", backupError: "讀入失敗，請確認檔案是否正確。",
  zukanSearch: "以名稱搜尋", zukanShowMissing: "也顯示未入手", zukanMissing: "未入手", zukanBack: "返回扭蛋",
  zukanSortRecent: "最近抽到", zukanSortName: "名稱", zukanSortSubs: "訂閱人數",
  showMore: "顯示更多", ownedLabel: "已收集",
  submitLink: "告訴我們缺少的 V", submitTitle: "告訴我們缺少的 V",
  removeLink: "申請移除刊登", removeTitle: "申請移除刊登",
  removeDesc: "如果您希望移除本站刊登的您本人(或所屬藝人)的資訊,可以在此申請。本站也受理繪師(模型或頭像的創作者)、所屬事務所等相關人士的申請。營運方確認內容後才會移除(不會立即消失)。為了確認身分,可能會另外與您聯絡。",
  removeUrl: "頻道 URL(YouTube / Twitch)", removeReason: "希望移除的理由", removeContact: "聯絡方式(選填。電子郵件或 X 帳號等)",
  removeButton: "送出移除申請", removeSending: "傳送中…",
  removeOk: "已收到移除申請。營運方確認後會進行移除。",
  removeNotFound: "該頻道並未刊登在本站。",
  removeAlreadyReq: "該頻道已經有移除申請在處理中。",
  removeInvalid: "請確認 URL。請輸入 YouTube 或 Twitch 的頻道 URL。",
  removeNeedReason: "請填寫希望移除的理由。",
  removeError: "無法傳送。請稍後再試一次。",
  submitDesc: "如果有 V 從未在扭蛋中出現，請貼上其 YouTube 頻道網址或 Twitch 頻道網址。確認後會自動加入清單。",
  submitPlaceholder: "https://www.youtube.com/@... 或 https://www.twitch.tv/...",
  submitButton: "加入", submitSending: "確認中...",
  submitOk: "已加入「{name}」。資料更新執行後就會出現在網站上。",
  submitQueued: "目前確認較忙，已先以預約方式受理。確認完成後就會加入。",
  submitAlready: "「{name}」已經在清單中。",
  submitNotVtuber: "無法確認這是 V 頻道。請確認頻道說明中有 V 等字樣。",
  submitInvalid: "無法辨識為頻道網址。請貼上 YouTube 的 @帳號網址或 /channel/UC... 網址，或 Twitch 頻道網址。",
  submitError: "發生問題，請稍後再試。",
  submitNotConfigured: "尚未完成投稿設定，需要管理員先設定。",
  submitPrivacy: "投稿頻道的公開資訊（名稱、圖示、訂閱人數等）將作為本應用程式的資料公開。",
  dbLink: "查詢已註冊的 V", dbTitle: "查詢已註冊的 V",
  dbDesc: "可以用名字搜尋已註冊在本應用程式的 V，也可以確認自己是否已註冊。每天也可以免費直接抽一位想要的 V 一次。",
  dbCount: "已註冊 {n} 人", dbFound: "找到 {n} 筆",
  dbNotFound: "找不到，可能尚未註冊。歡迎透過下方連結告訴我們。",
  dbAllCountries: "所有國家",
  dbDraw: "抽這位 V（1天1次）", targetUsed: "今天的指定抽已經用過了（1天1次）", dbDrawn: "已登記到圖鑑", dbClose: "關閉",
  tenPull: "轉10連抽", openAll: "全部打開", backToTen: "回到10連結果",
  noNewLeft: "這個條件下沒有尚未擁有的人了",
  goalPopup: "成就達成!", goalMore: "還有{n}項", goalsTitle: "圖鑑成就",
  goalTotal: "收集 {n} 人",
  goalGroupHalf: "收集 {group} 的一半", goalGroupAll: "完成 {group} 全收集",
  goalLang: "收集 {lang} 的 {n} 人",
  goalDual: "同一個人在 YouTube 與 Twitch 都抽到（{n} 人）",
  goalGroupLang: "收集 {group}（{lang}）的 {n} 人",
  goalLangSet: "日語、英語、中文的 V 各收集 {n} 人",
  allGroups: "所有事務所", goalsLink: "成就",
  subsFmt: "{n} 位訂閱", followersFmt: "{n} 位追隨",
  pickerTitle: "想尋找哪種語言的 V？", pickerDesc: "可以複選，之後也能在篩選中隨時更改。",
  noticeTitle: "歡迎來到命運 V 扭蛋",
  noticeText: "這個網站是為了與還不認識的 V 相遇而做的。\n\n我們使用 YouTube 與 Twitch 官方提供的 API，\n以正規的方式顯示公開資訊。\n\n如果您不希望被刊登（本人、繪師或相關人士），\n可以隨時透過刪除申請表單與我們聯絡。", noticeStart: "開始轉扭蛋",
  pickerOk: "開始", pickerAll: "所有語言",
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

// 所属の表示名。データ上の "Independent" 系の表記は、言語ごとに読み替える(日本語は「個人勢」)
const INDIE_LABEL: Record<Lang, string> = { ja: "個人勢", en: "Independent", ko: "개인세", zh: "個人勢" };
export function groupLabel(group: string | undefined, ui: Lang): string {
  if (!group) return "";
  return /independent/i.test(group) ? INDIE_LABEL[ui] : group;
}

// YouTube以外(Twitch / bilibili)のみの人の表示ラベル
export function platformLabel(platform?: string): string {
  return platform === "twitch" ? "Twitch" : platform === "bilibili" ? "bilibili" : "";
}
