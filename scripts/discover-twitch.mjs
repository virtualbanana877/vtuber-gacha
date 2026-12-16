// Twitch API で「Twitch のみの Vtuber」を探して scripts/sources/discovered-twitch.json に貯める (Node 18+)
//   TWITCH_CLIENT_ID=<...> TWITCH_CLIENT_SECRET=<...> node scripts/discover-twitch.mjs
// 鍵は https://dev.twitch.tv/console でアプリを登録するともらえる(無料)。未設定なら何もせず終了する。
//
// Twitch API には「Vtuber の一覧」という機能はないので、やれるのはここまで:
//   - チャンネル検索(search/channels)に「vtuber」「バーチャル」などを投げて候補を集める
//   - 候補のタグ・配信タイトル・チャンネル説明に Vtuber らしい語があれば採用する
//   - 採用した人は、アイコン画像(users)とフォロワー総数(channels/followers)を取っておく
// ライブ配信中の人しか検索に強く出ない、等の偏りはある。それでも vdb の22人よりは増やせる。
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const CACHE = new URL("./sources/discovered-twitch.json", import.meta.url);
const DATA = new URL("../public/data/vtubers.json", import.meta.url);
const CID = process.env.TWITCH_CLIENT_ID;
const SECRET = process.env["TWITCH_CLIENT_" + "SECRET"];
if (!CID || !SECRET) {
  console.log("TWITCH_CLIENT_ID / TWITCH_CLIENT_SECRET が未設定なので、Twitch の探索はスキップします");
  process.exit(0);
}
const arg = (name, def) => { const v = process.argv.find((a) => a.startsWith(`--${name}=`)); return v ? Number(v.split("=")[1]) : def; };
const DAY = 86400000;
const PAGES = arg("pages", 5); // 検索1語あたりのページ数(1ページ100件)
const FOLLOWER_CALLS = arg("follower-calls", 1000); // フォロワー総数を取る件数の上限/回

let cache = { accepted: {}, rejected: [] };
try { cache = { accepted: {}, rejected: [], ...JSON.parse(readFileSync(CACHE, "utf-8")) }; } catch { /* 初回 */ }
// v1 のキャッシュには「YouTube側にいるから」という理由で落ちた人も rejected に入っている。両方許容に変えたので、一度だけ rejected を空にして判定し直す
if (cache.version !== 2) { cache.rejected = []; cache.version = 2; }
const rejected = new Set(cache.rejected);

// すでにTwitchの人として入っているログイン名(その人自身の再採用を避ける)。YouTubeと両方ある人は、Twitchの人として別に許容する
let knownLogins = new Set();
try {
  const cur = JSON.parse(readFileSync(DATA, "utf-8"));
  for (const v of cur) {
    if (v.id?.startsWith("tw:")) knownLogins.add(v.id.slice(3));
  }
} catch { /* データが無ければ素通り */ }

const tokenRes = await fetch("https://id.twitch.tv/oauth2/token", {
  method: "POST",
  headers: { "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ client_id: CID, client_secret: SECRET, grant_type: "client_credentials" }),
});
if (!tokenRes.ok) throw new Error(`トークン取得に失敗: HTTP ${tokenRes.status}`);
const TOKEN = (await tokenRes.json()).access_token;

async function api(path, params = {}) {
  const qs = new URLSearchParams(params).toString();
  const r = await fetch(`https://api.twitch.tv/helix/${path}${qs ? `?${qs}` : ""}`, {
    headers: { "Client-Id": CID, Authorization: `Bearer ${TOKEN}` },
  });
  if (!r.ok) throw new Error(`Twitch API ${path}: HTTP ${r.status} ${(await r.text()).slice(0, 120)}`);
  return r.json();
}
const chunks = (arr, n) => { const out = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; };
const VT_RE = /vtuber|v-tuber|v[\s-]?streamer|Vストリーマー|バーチャルストリーマー|Vライバー|バーチャルライバー|vliver|v[\s-]?singer|Vシンガー|バーチャルシンガー|バーチャルユーチューバー|virtual\s?(youtuber|streamer|singer|liver)|虚拟主播|虛擬主播|虚拟UP主|버튜버|วีทูบเบอร์|витубер/i; // 「バーチャル」単独はバーチャルライブ等の告知で誤採用になるため外した(2026-12-16)

async function followersTotal(broadcasterId) {
  try {
    const r = await api("channels/followers", { broadcaster_id: broadcasterId, first: 1 });
    return typeof r.total === "number" ? r.total : undefined; // 権限がなくても総数だけは返る
  } catch { return undefined; }
}

let added = 0, followerCalls = 0;
try {
  // 1) 検索で候補を集める
  const cand = new Map(); // login -> search result
  for (const q of ["vtuber", "バーチャル", "vtube", "virtualyoutuber", "バーチャルユーチューバー", "vstreamer", "Vストリーマー", "Vライバー", "vliver", "vsinger", "Vシンガー", "버튜버", "虚拟主播", "虛擬主播", "วีทูบเบอร์", "витубер"]) {
    let cursor;
    for (let p = 0; p < PAGES; p++) {
      const r = await api("search/channels", { query: q, first: 100, ...(cursor ? { after: cursor } : {}) });
      for (const c of r.data ?? []) if (!cand.has(c.broadcaster_login)) cand.set(c.broadcaster_login, c);
      cursor = r.pagination?.cursor;
      if (!cursor) break;
    }
  }
  console.log(`検索の候補: ${cand.size}件`);

  // 1.5) 配信中チャンネルのタグ巡回: Twitchに「VTuberカテゴリ」は無く、あるのはタグだけ。
  //      公式APIで取れる配信一覧(視聴者数の多い順)をめくり、VTuber系タグが付いた人を候補にする。
  //      タグは本人の申告とみなし、この経路の候補はテキスト判定を免除する
  const catLogins = new Set();
  try {
    let cursor; let scanned = 0;
    for (let pg = 0; pg < 50; pg++) { // 上位5,000件まで見る(小さいチャンネルにも届かせるため)
      const r = await api("streams", { first: 100, ...(cursor ? { after: cursor } : {}) });
      for (const st of r.data ?? []) {
        scanned++;
        const tags = st.tags ?? [];
        if (!tags.some((t) => VT_RE.test(t))) continue;
        catLogins.add(st.user_login.toLowerCase());
        if (!cand.has(st.user_login)) cand.set(st.user_login, { id: st.user_id, broadcaster_login: st.user_login, display_name: st.user_name, title: st.title, tags, broadcaster_language: st.language });
      }
      cursor = r.pagination?.cursor;
      if (!cursor) break;
    }
    console.log(`タグ巡回: ${scanned}件の配信を見て、VTuber系タグの候補 ${catLogins.size}件 / 候補合計: ${cand.size}件`);
  } catch (e) {
    console.log(`タグ巡回でエラー(続行): ${e.message}`);
  }

  // 2) チャンネル説明をまとめて取り、タグ・タイトル・説明で判定する
  //    (channels は broadcaster_id を複数指定できる。URLSearchParams では表現できないのでクエリを手で組み立てる)
  const acceptedLower = new Set(Object.keys(cache.accepted).map((l) => l.toLowerCase()));
  const knownLower = new Set([...knownLogins].map((l) => l.toLowerCase()));
  const fresh = [...cand.values()].filter((c) => !acceptedLower.has(c.broadcaster_login.toLowerCase()) && !rejected.has(c.broadcaster_login) && !knownLower.has(c.broadcaster_login.toLowerCase()));
  const infoById = new Map();
  for (const part of chunks(fresh, 100)) {
    const qs = part.map((c) => `broadcaster_id=${encodeURIComponent(c.id)}`).join("&");
    const r = await fetch(`https://api.twitch.tv/helix/channels?${qs}`, { headers: { "Client-Id": CID, Authorization: `Bearer ${TOKEN}` } });
    if (!r.ok) throw new Error(`Twitch API channels: HTTP ${r.status}`);
    const j = await r.json();
    for (const it of j.data ?? []) infoById.set(it.broadcaster_id, it);
  }
  const judged = fresh.filter((c) => {
    const info = infoById.get(c.id);
    const hay = [c.title ?? "", info?.title ?? "", info?.description ?? "", ...(c.tags ?? [])].join("\n");
    return catLogins.has(c.broadcaster_login.toLowerCase()) || VT_RE.test(hay);
  });
  console.log(`判定で残った候補: ${judged.length}件`);

  // 3) アイコン画像を取って採用する
  const usersByLogin = new Map();
  for (const part of chunks(judged, 100)) {
    const qs = part.map((c) => `login=${encodeURIComponent(c.broadcaster_login)}`).join("&");
    const r = await fetch(`https://api.twitch.tv/helix/users?${qs}`, { headers: { "Client-Id": CID, Authorization: `Bearer ${TOKEN}` } });
    if (!r.ok) throw new Error(`Twitch API users: HTTP ${r.status}`);
    const j = await r.json();
    for (const u of j.data ?? []) usersByLogin.set(u.login, u);
  }
  for (const c of judged) {
    const u = usersByLogin.get(c.broadcaster_login);
    if (!u) { rejected.add(c.broadcaster_login); continue; }
    let followers;
    if (followerCalls < FOLLOWER_CALLS) { followers = await followersTotal(c.id); followerCalls++; }
    cache.accepted[c.broadcaster_login] = {
      login: c.broadcaster_login, twitchId: c.id, name: u.display_name || c.display_name,
      thumbnail: u.profile_image_url || undefined, followers, lang: c.broadcaster_language || undefined,
      checkedAt: new Date().toISOString(),
    };
    added++;
  }
  for (const c of fresh) if (!cache.accepted[c.broadcaster_login]) rejected.add(c.broadcaster_login);

  // 3.5) すでにデータに載っているTwitchの人(vdb経由など)で、こちらで掴めていない人のアイコン・フォロワー総数を補う。
  //      すでにVtuberとして載っている前提なので判定はせず、情報だけ取る(これが無いと画像・登録者数がずっと空欄になる)
  const acceptedKeysLower = new Set(Object.keys(cache.accepted).map((l) => l.toLowerCase()));
  const missingKnown = [...knownLogins].filter((l) => !acceptedKeysLower.has(l.toLowerCase()) && !rejected.has(l));
  let filled = 0;
  for (const part of chunks(missingKnown, 100)) {
    const qs = part.map((l) => `login=${encodeURIComponent(l)}`).join("&");
    const r = await fetch(`https://api.twitch.tv/helix/users?${qs}`, { headers: { "Client-Id": CID, Authorization: `Bearer ${TOKEN}` } });
    if (!r.ok) continue;
    const j = await r.json();
    const byLower = new Map((j.data ?? []).map((u) => [u.login.toLowerCase(), u]));
    for (const login of part) {
      const u = byLower.get(login.toLowerCase());
      if (!u) continue;
      let followers;
      if (followerCalls < FOLLOWER_CALLS) { followers = await followersTotal(u.id); followerCalls++; }
      // キーはデータ側の表記(vdbのID)のままにする。APIの小文字表記で入れると、統合時に別人に分かれてしまうため
      cache.accepted[login] = {
        login, twitchId: u.id, name: u.display_name,
        thumbnail: u.profile_image_url || undefined, followers,
        checkedAt: new Date().toISOString(),
      };
      filled++;
    }
  }
  if (missingKnown.length) console.log(`既知のTwitchの人の補完: ${filled}件`);

  // 4) 採用済みの再確認(30日ごと): アイコンとフォロワー総数を取り直し、消えた人は外す
  // フォロワー数が取れていない人は、30日を待たずに毎回取り直す(採用時に上限へ当たって空欄になった人など)
  const stale = Object.values(cache.accepted).filter((r) => !r.checkedAt || r.followers == null || Date.now() - Date.parse(r.checkedAt) > 30 * DAY);
  for (const part of chunks(stale, 100)) {
    const qs = part.map((r) => `id=${encodeURIComponent(r.twitchId)}`).join("&");
    const res = await fetch(`https://api.twitch.tv/helix/users?${qs}`, { headers: { "Client-Id": CID, Authorization: `Bearer ${TOKEN}` } });
    if (!res.ok) continue;
    const j = await res.json();
    const alive = new Map((j.data ?? []).map((u) => [u.id, u]));
    for (const r of part) {
      const u = alive.get(r.twitchId);
      if (!u) { delete cache.accepted[r.login]; continue; }
      r.name = u.display_name || r.name;
      r.thumbnail = u.profile_image_url || r.thumbnail;
      if (followerCalls < FOLLOWER_CALLS) { const f = await followersTotal(r.twitchId); if (f != null) r.followers = f; followerCalls++; }
      r.checkedAt = new Date().toISOString();
    }
  }
  console.log(`今回の追加: ${added}件 / 採用済み合計: ${Object.keys(cache.accepted).length}件`);
} finally {
  mkdirSync(new URL("./sources/", import.meta.url), { recursive: true });
  writeFileSync(CACHE, JSON.stringify({ updatedAt: new Date().toISOString(), version: cache.version, accepted: cache.accepted, rejected: [...rejected] }, null, 1));
}
