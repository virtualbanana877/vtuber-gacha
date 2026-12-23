// 活動中かどうかの判定(2026-12-23 組み替え)。
// 以前は Holodex / Taiwan の「活動中」申告が最終投稿日より優先され、
// 最終投稿が何年前でも活動中になっていた。申告trueは最終投稿日を上書きしない。
//
// 休止(false)になる条件は次のどちらか:
//   1. 卒業・休止の申告がある(Holodex inactive / 1B INACTIVE / Taiwan graduate /
//      申請でfalse / Holodex補助に休止として保管されている)
//   2. 最終投稿日を確認できていて、2年(730日)以上前か、投稿が1本もない
// どちらでもなければ活動中。最終投稿日が新しくても、卒業申告があれば休止のまま
// (卒業後に動画が上がることはあるため)。
// overrides.json で isActive を指定した場合は、そちらが最後に勝つ(build側で上書き)。
const LIMIT_MS = 730 * 86400000; // 最終投稿が2年以上前なら「活動中ではない」扱い(緩めに判定する方針)

export function resolveIsActive(parts, now = Date.now()) {
  const declaredInactive = ["holodex", "1b", "taiwan", "submission", "holodexfb"]
    .some((s) => parts[s]?.isActive === false);
  if (declaredInactive) return false;
  // 最終投稿日は、発見経路(accepted の lastUpload)と、
  // 発見経路外の人向けに集めた保管(lastUploads、ytlu)の両方を見る。
  // 確認日時(checkedAt)が無いものは未確認として扱い、休止にはしない。
  const checked = [parts.ytlu, parts.youtube]
    .filter((p) => p?.checkedAt)
    .sort((a, b) => Date.parse(b.checkedAt) - Date.parse(a.checkedAt))[0];
  if (checked) {
    if (!checked.lastUpload) return false; // 確認できて投稿が無い
    return Date.parse(checked.lastUpload) > now - LIMIT_MS;
  }
  // 最終投稿日をまだ誰も持っていない人は、従来通り申告・既定値で活動中扱い。
  // discover-youtube.mjs が1日2,000ユニット上限で少しずつ集める。
  return true;
}
