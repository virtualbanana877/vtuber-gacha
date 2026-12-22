// Twitch登録者の概要を公式API(Helix users)で取得し、scripts/sources/descriptions-twitch.json に落とす (Node 18+)
// 全登録者精査(Gemini一次分け)の材料用。YouTube分は従来のaboutページ取得で足りるため、ここでは取らない。
// 手動ワークフロー fetch-descriptions-twitch から回す想定で、定期実行(update-data)とは分けてある。
// サイトの表示には使わないので、訪問者の通信は増えない。
//
//   TWITCH_CLIENT_ID=<...> TWITCH_CLIENT_SECRET=<...> node scripts/fetch-descriptions-twitch.mjs
//   --force  前回の取得結果を使わず、全員を取り直す
//
// 枠の見込み: Helix users は100件/回で、Twitch約8,953人なら約90回。
//
// 出力の形:
//   { fetchedAt, sourceCount, counts: { ok, empty, missing, failed },
//     descriptions: { "tw:<login>": "<概要>" },  // 概要があった人だけ
//     empty:   ["tw:<login>", ...],  // APIに居たが概要が空だった人
//     missing: ["tw:<login>", ...],  // APIの返答に居なかった人(削除・改名など)
//     failed:  ["tw:<login>", ...] } // 取得そのものが失敗した人(通信エラー等。再実行で取り直せる)
//
// 途中失敗で壊れないよう、書き込みは一時ファイル経由の置き換えで、一定間隔で途中保存する。
// 再実行時は前回 ok/empty だった人を飛ばし、missing/failed と新規だけ取る(--force で全員取り直し)。
import { readFileSync, writeFileSync, renameSync, mkdirSync } from "node:fs";

const DATA = new URL("../public/data/vtubers.json", import.meta.url);
const OUT = new URL("./sources/descriptions-twitch.json", import.meta.url);
const OUT_TMP = new URL("./sources/descriptions-twitch.json.tmp", import.meta.url);
const FORCE = process.argv.includes("--force");
const TW_CID = process.env.TWITCH_CLIENT_ID;
const TW_SECRET = process.env["TWITCH_CLIENT_" + "SECRET"];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chunks = (arr, n) => { const out = []; for (let i = 0; i < arr.length; i += n) out.push(arr.slice(i, i + n)); return out; };

// ---- 母数(Twitchだけ)と前回結果 ----
const all = JSON.parse(readFileSync(DATA, "utf-8"));
const twIds = all.filter((v) => v.id && v.id.startsWith("tw:")).map((v) => v.id);
console.log(`母数 Twitch ${twIds.length}人${FORCE ? " --force: 全員取り直し" : ""}`);

const state = { descriptions: {}, empty: new Set(), missing: new Set(), failed: new Set() };
if (!FORCE) {
  try {
    const prev = JSON.parse(readFileSync(OUT, "utf-8"));
    const alive = new Set(twIds);
    for (const [id, desc] of Object.entries(prev.descriptions ?? {}))
      if (alive.has(id) && typeof desc === "string" && desc) state.descriptions[id] = desc;
    for (const id of prev.empty ?? []) if (alive.has(id)) state.empty.add(id);
    const kept = Object.keys(state.descriptions).length + state.empty.size;
    if (kept) console.log(`前回分を引き継ぎ: ${kept}人 (概要あり ${Object.keys(state.descriptions).length} / 空 ${state.empty.size})`);
  } catch { /* 初回 */ }
}
const done = (id) => id in state.descriptions || state.empty.has(id);

function save(final = false) {
  const counts = {
    ok: Object.keys(state.descriptions).length,
    empty: state.empty.size,
    missing: state.missing.size,
    failed: state.failed.size,
  };
  mkdirSync(new URL("./sources/", import.meta.url), { recursive: true });
  writeFileSync(OUT_TMP, JSON.stringify({
    fetchedAt: new Date().toISOString(),
    sourceCount: twIds.length,
    counts,
    descriptions: state.descriptions,
    empty: [...state.empty],
    missing: [...state.missing],
    failed: [...state.failed],
  }));
  renameSync(OUT_TMP, OUT);
  if (final) console.log(`保存: 概要あり ${counts.ok} / 空 ${counts.empty} / APIに居ない ${counts.missing} / 失敗 ${counts.failed}`);
  return counts;
}

// 並列に回しつつ、一定バッチごとに途中保存する
async function runBatches(batches, worker, label) {
  let i = 0, finished = 0;
  const lanes = Array.from({ length: 5 }, async () => {
    while (i < batches.length) {
      const batch = batches[i++];
      await worker(batch);
      finished++;
      if (finished % 50 === 0) {
        save();
        console.log(`${label}: ${finished}/${batches.length} バッチ (途中保存済み)`);
      }
    }
  });
  await Promise.all(lanes);
}

// 一時的な失敗(429/5xx/通信)は少し待って再試行する。確定エラーは投げて呼び出し側で failed に入れる
async function fetchRetry(url, options) {
  let lastErr;
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const r = await fetch(url, options);
      if (r.ok) return r;
      const body = (await r.text()).slice(0, 200);
      lastErr = new Error(`HTTP ${r.status} ${body}`);
      if (r.status !== 429 && r.status < 500) throw lastErr;
    } catch (e) {
      if (e === lastErr) throw e;
      lastErr = e;
    }
    await sleep(1000 * 2 ** attempt);
  }
  throw lastErr;
}

// ---- Twitch: Helix users, 100件/回。id は tw:<login> ----
async function fetchTwitch() {
  const todo = twIds.filter((id) => !done(id));
  if (!todo.length) { console.log("Twitch: 取る分なし"); return; }
  if (!TW_CID || !TW_SECRET) {
    console.log("TWITCH_CLIENT_ID / TWITCH_CLIENT_SECRET が未設定なので、全員を失敗として記録します");
    todo.forEach((id) => state.failed.add(id));
    return;
  }
  let token;
  try {
    const tokenRes = await fetchRetry("https://id.twitch.tv/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: TW_CID, client_secret: TW_SECRET, grant_type: "client_credentials" }),
    });
    token = (await tokenRes.json()).access_token;
  } catch (e) {
    console.log(`Twitch トークン取得に失敗: ${e.message}`);
    todo.forEach((id) => state.failed.add(id));
    return;
  }
  const batches = chunks(todo, 100);
  console.log(`Twitch: ${todo.length}人を ${batches.length}回で取得`);
  await runBatches(batches, async (batch) => {
    // login は複数指定。URLSearchParams では繰り返しキーを表現しにくいのでクエリを手で組み立てる
    const qs = batch.map((id) => `login=${encodeURIComponent(id.slice(3))}`).join("&");
    let users;
    try {
      const r = await fetchRetry(`https://api.twitch.tv/helix/users?${qs}`, {
        headers: { "Client-Id": TW_CID, Authorization: `Bearer ${token}` },
      });
      users = (await r.json()).data ?? [];
    } catch (e) {
      console.log(`Twitch バッチ失敗 (${batch.length}人): ${e.message}`);
      batch.forEach((id) => state.failed.add(id));
      return;
    }
    const byLogin = new Map(users.map((u) => [u.login.toLowerCase(), u]));
    for (const id of batch) {
      const u = byLogin.get(id.slice(3).toLowerCase());
      if (!u) { state.missing.add(id); continue; }
      if (u.description) state.descriptions[id] = u.description; else state.empty.add(id);
    }
  }, "Twitch");
}

await fetchTwitch();
const counts = save(true);
if (counts.failed > 0) {
  console.log(`失敗が ${counts.failed}人残っています。結果は保存済みなので、再実行すればその分だけ取り直します`);
  process.exit(1);
}
console.log("完了");
