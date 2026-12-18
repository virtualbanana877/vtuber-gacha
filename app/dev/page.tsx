"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { VTuber } from "@/lib/types";
import { channelUrlOf, thumbSm } from "@/lib/types";
import { fetchData } from "@/lib/data";
import { ICON_REVIEW_IDS } from "@/lib/iconReview";

// 開発用: 登録データを表(Excel風)で確認・修正するページ。サイト内からはリンクしない。
// 修正はこのブラウザ(localStorage)に貯まり、「上書きファイルを作る」で現在の overrides.json と
// 合体した全文をコピー/ダウンロードできる。それを GitHub の scripts/overrides.json に貼って
// コミットすると、次回のデータ更新(build-vtubers.mjs が overrides を最優先で反映)で直る。
// ※ 登録者数とアイコンは build 側で「データが無い人の穴埋め」としてだけ効く(自動取得優先)ので固定化しない。

const PAGE = 200;
const LANG_OPTIONS = ["jp", "en", "cn", "kr", "id", "th", "vi", "es", "pt", "fr", "de", "ru", "it", "ar", "tr", "other"];
const LANG_LABELS: Record<string, string> = { jp: "日本語", en: "英語", cn: "中国語", kr: "韓国語", id: "インドネシア語", th: "タイ語", vi: "ベトナム語", es: "スペイン語", pt: "ポルトガル語", fr: "フランス語", de: "ドイツ語", ru: "ロシア語", it: "イタリア語", ar: "アラビア語", tr: "トルコ語", other: "その他" };
const LS_KEY = "dev-pending-overrides";
const OVR_URL = "https://raw.githubusercontent.com/virtualbanana877/vtuber-gacha/main/scripts/overrides.json";
const REQ_URL = "https://raw.githubusercontent.com/virtualbanana877/vtuber-gacha/main/scripts/sources/removal-requests.json";
type RemovalReq = { id: string; name: string; url?: string; reason?: string; contact?: string; at?: string; status?: string };
type CorrectionReq = { id: string; name?: string; group?: string; url?: string; field?: string; value?: string; contact?: string; at?: string; status?: string };
type SortKey = "name" | "subs" | "group";
type Edit = Partial<Pick<VTuber, "name" | "nameEn" | "group" | "language" | "subscriberCount" | "thumbnail" | "isActive">> & { exclude?: boolean };

function problemsOf(v: VTuber): string[] {
  const ps: string[] = [];
  if (!v.thumbnail) ps.push("画像なし");
  if (v.subscriberCount == null) ps.push("登録者数なし");
  if (!v.language || v.language.length === 0) ps.push("言語なし");
  return ps;
}

// 公式チャンネル・別物っぽい名前を拾う(自動で消すのではなく、確認用に印を付けるだけ)
const ORG_EXACT = ["ホロライブ", "ホロライブプロダクション", "にじさんじ", "VSPO!", "ぶいすぽっ!", "Phase Connect", "Mythos", "EIEN Project", "IZIGENIA", "Aegis-Link", "KoMETA Virtual Live", "VAllure", "Stellar Verse Pro"];
// 辿り採用(viaLinks)の人。discovered.json を読んで印を付ける(実写等の誤採用を追えるように)
let VIA_LINKS: Record<string, { at?: string; word?: string; seeds?: string[] }> = {};
function reviewOf(v: VTuber): string[] {
  const rs: string[] = [];
  const name = (v.name ?? "").trim();
  const group = (v.group ?? "").trim();
  if (/^(archived|archive)$/i.test(name)) rs.push("汎用語の名前");
  else if (/shorts/i.test(name) || /vod/i.test(name) || /アーカイブ|archive/i.test(name)) rs.push("保管庫・切り抜き系かも");
  if (group && group !== "Independent" && name === group) rs.push("グループ名と同じ");
  if (ORG_EXACT.includes(name)) rs.push("事務所名そのもの");
  if (/公式/.test(name) || /official/i.test(name)) rs.push("公式っぽい");
  if (ICON_REVIEW_IDS.has(v.id)) rs.push("アイコンが実写かも");
  const li = VIA_LINKS[v.id];
  if (li) rs.push(`辿り採用${li.word ? `(${li.word})` : ""}`);
  return rs;
}

export default function DevPage() {
  const [list, setList] = useState<VTuber[] | null>(null);
  const [q, setQ] = useState("");
  const [pf, setPf] = useState<string[]>([]);
  const [langF, setLangF] = useState("");
  const [groupF, setGroupF] = useState("");
  const [active, setActive] = useState("");
  const [problemsOnly, setProblemsOnly] = useState(false);
  const [reviewOnly, setReviewOnly] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("subs");
  const [sortDir, setSortDir] = useState<1 | -1>(-1);
  const [limit, setLimit] = useState(PAGE);
  const [edits, setEdits] = useState<Record<string, Edit>>({});
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<{ name: string; nameEn: string; group: string; language: string[]; subs: string; thumbnail: string; active: string; exclude: boolean } | null>(null);
  const [output, setOutput] = useState<string | null>(null);
  const [pw, setPw] = useState("");
  const [pwInput, setPwInput] = useState("");
  const [writeMsg, setWriteMsg] = useState("");
  const [writing, setWriting] = useState(false);
  const [outMsg, setOutMsg] = useState("");
  const [removals, setRemovals] = useState<RemovalReq[]>([]);
  const [reqBusy, setReqBusy] = useState("");
  const [reqOpen, setReqOpen] = useState(false);
  const [reqShowAll, setReqShowAll] = useState(false);
  const [reqMsg, setReqMsg] = useState("");
  const [corrections, setCorrections] = useState<CorrectionReq[]>([]);
  const [corBusy, setCorBusy] = useState("");
  const [corOpen, setCorOpen] = useState(false);
  const [corShowAll, setCorShowAll] = useState(false);
  const [corMsg, setCorMsg] = useState("");
  const [, setViaLoaded] = useState(0); // 辿り採用情報が読めたら再描画する

  useEffect(() => {
    fetchData<VTuber[]>("vtubers.json")
      .then((d: VTuber[]) => setList(d))
      .catch(() => setList([]));
    // 辿り採用の印用。公開データには入れず、管理ページだけが discovered.json を読む
    fetch("https://raw.githubusercontent.com/virtualbanana877/vtuber-gacha/main/scripts/sources/discovered.json?t=" + Date.now(), { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { accepted?: Record<string, { viaLinks?: boolean; linkInfo?: { at?: string; word?: string; seeds?: string[] } }> } | null) => {
        if (!d?.accepted) return;
        const m: typeof VIA_LINKS = {};
        for (const [id, r] of Object.entries(d.accepted)) if (r.viaLinks) m[id] = r.linkInfo ?? {};
        VIA_LINKS = m;
        setViaLoaded((n) => n + 1);
      })
      .catch(() => { /* 読めなければ印なし */ });
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setEdits(JSON.parse(raw));
    } catch { /* 読めなければ空で始める */ }
    fetch("/api/dev-removals", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => {
        if (j.code === "ok" && Array.isArray(j.list)) { setRemovals(j.list as RemovalReq[]); return; }
        throw new Error("api");
      })
      .catch(() =>
        fetch(REQ_URL + "?t=" + Date.now(), { cache: "no-store" })
          .then((r) => (r.ok ? r.json() : []))
          .then((d: RemovalReq[]) => setRemovals(Array.isArray(d) ? d : []))
          .catch(() => setRemovals([])),
      );
    fetch("/api/dev-corrections", { cache: "no-store" })
      .then((r) => r.json())
      .then((j) => { if (j.code === "ok" && Array.isArray(j.list)) setCorrections(j.list as CorrectionReq[]); })
      .catch(() => setCorrections([]));
    try {
      const saved = sessionStorage.getItem("dev-pw");
      if (saved) setPw(saved);
    } catch { /* 無視 */ }
  }, []);

  const saveEdits = (next: Record<string, Edit>) => {
    setEdits(next);
    try { localStorage.setItem(LS_KEY, JSON.stringify(next)); } catch { /* 保存できなくても画面上は続ける */ }
  };

  // 削除依頼を閉じる(却下/対応済み)。GitHub の依頼ファイルに即時コミットする
  const closeRequest = async (r: RemovalReq, status: "rejected" | "done") => {
    if (!pw) { setReqMsg("先にパスワードでロック解除してください"); return; }
    const key = r.id + (r.at ?? "");
    setReqBusy(key);
    try {
      const res = await fetch("/api/dev-removals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw, id: r.id, at: r.at, status }),
      });
      const j = await res.json().catch(() => ({}));
      if (j.code === "ok") {
        setRemovals((prev) => prev.map((x) => (x.id === r.id && x.at === r.at ? { ...x, status } : x)));
        setReqMsg(status === "rejected" ? "依頼を却下しました（保留を取り消しました）" : "対応済みにしました");
      } else if (j.code === "wrong_password") setReqMsg("パスワードが違います");
      else setReqMsg("失敗しました");
    } catch { setReqMsg("失敗しました"); }
    setReqBusy("");
  };

  // 修正依頼を処理する。apply は overrides へ書き込んでデータ更新を起動し、対応済みに閉じる
  const actCorrection = async (r: CorrectionReq, action: "apply" | "rejected") => {
    if (!pw) { setCorMsg("先にパスワードでロック解除してください"); return; }
    const key = r.id + (r.at ?? "");
    setCorBusy(key);
    try {
      const res = await fetch("/api/dev-corrections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw, id: r.id, at: r.at, action }),
      });
      const j = await res.json().catch(() => ({}));
      if (j.code === "ok") {
        setCorrections((prev) => prev.map((x) => (x.id === r.id && x.at === r.at ? { ...x, status: action === "apply" ? "done" : "rejected" } : x)));
        setCorMsg(action === "apply"
          ? `適用しました。${j.triggered ? "データ更新も起動したので、15分くらいで反映されます。" : "次回のデータ更新で反映されます。"}`
          : "依頼を却下しました（保留を取り消しました）");
      } else if (j.code === "wrong_password") setCorMsg("パスワードが違います");
      else setCorMsg("失敗しました");
    } catch { setCorMsg("失敗しました"); }
    setCorBusy("");
  };

  // すでに対象がデータにいない依頼を、まとめて対応済みに閉じる
  const closeGoneBulk = async () => {
    const gone = removals.filter((r) => r.status === "pending" && !(list ?? []).some((v) => v.id === r.id));
    for (const r of gone) await closeRequest(r, "done");
    if (gone.length) setReqMsg(`データにいない ${gone.length} 件を対応済みにしました`);
  };

  // 表示用: 元データに未反映の修正を重ねたもの
  const effective = useMemo(() => {
    if (!list) return null;
    return list.map((v) => {
      const e = edits[v.id];
      return e ? { ...v, ...e } : v;
    });
  }, [list, edits]);

  const langOpts = useMemo(() => {
    const m = new Map<string, number>();
    for (const v of effective ?? []) for (const l of v.language ?? []) m.set(l, (m.get(l) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [effective]);

  const groupOpts = useMemo(() => {
    const m = new Map<string, number>();
    for (const v of effective ?? []) { const g = v.group ?? "Independent"; m.set(g, (m.get(g) ?? 0) + 1); }
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [effective]);

  const stats = useMemo(() => {
    const s = { thumb: 0, subs: 0, lang: 0, any: 0, review: 0 };
    for (const v of effective ?? []) {
      const ps = problemsOf(v);
      if (ps.includes("画像なし")) s.thumb++;
      if (ps.includes("登録者数なし")) s.subs++;
      if (ps.includes("言語なし")) s.lang++;
      if (ps.length) s.any++;
      if (reviewOf(v).length) s.review++;
    }
    return s;
  }, [effective]);

  const rows = useMemo(() => {
    let rs = effective ?? [];
    const needle = q.trim().toLowerCase();
    if (needle)
      rs = rs.filter((v) =>
        [v.name, v.nameEn ?? "", v.nameJp ?? "", v.group ?? "", v.id].some((x) => x.toLowerCase().includes(needle)),
      );
    if (pf.length) rs = rs.filter((v) => pf.includes(v.platform ?? "youtube"));
    if (langF) rs = rs.filter((v) => v.language?.includes(langF));
    if (groupF) rs = rs.filter((v) => (v.group ?? "Independent") === groupF);
    if (active === "active") rs = rs.filter((v) => v.isActive);
    if (active === "inactive") rs = rs.filter((v) => !v.isActive);
    if (problemsOnly) rs = rs.filter((v) => problemsOf(v).length > 0);
    if (reviewOnly) rs = rs.filter((v) => reviewOf(v).length > 0);
    const dir = sortDir;
    rs = [...rs].sort((a, b) => {
      if (sortKey === "subs") return ((a.subscriberCount ?? -1) - (b.subscriberCount ?? -1)) * dir;
      if (sortKey === "name") return a.name.localeCompare(b.name, "ja") * dir;
      return (a.group ?? "").localeCompare(b.group ?? "", "ja") * dir;
    });
    return rs;
  }, [effective, q, pf, langF, groupF, active, problemsOnly, sortKey, sortDir]);

  const togglePf = (x: string) => {
    setPf((cur) => (cur.includes(x) ? cur.filter((y) => y !== x) : [...cur, x]));
    setLimit(PAGE);
  };
  const toggleSort = (k: SortKey) => {
    if (sortKey === k) setSortDir((d) => (d === 1 ? -1 : 1));
    else {
      setSortKey(k);
      setSortDir(k === "subs" ? -1 : 1);
    }
  };
  const sortMark = (k: SortKey) => (sortKey === k ? (sortDir === 1 ? " ↑" : " ↓") : "");

  const openEdit = (v: VTuber) => {
    const orig = list?.find((x) => x.id === v.id) ?? v;
    const e = edits[v.id] ?? {};
    const m = { ...orig, ...e };
    setEditingId(v.id);
    setForm({
      name: m.name ?? "", nameEn: m.nameEn ?? "", group: m.group ?? "",
      language: [...(m.language ?? [])], subs: m.subscriberCount != null ? String(m.subscriberCount) : "",
      thumbnail: m.thumbnail ?? "", active: e.isActive === undefined ? "" : e.isActive ? "active" : "inactive",
      exclude: !!e.exclude,
    });
    setOutput(null); setOutMsg("");
  };

  const saveEdit = () => {
    if (!editingId || !form || !list) return;
    const orig = list.find((x) => x.id === editingId);
    if (!orig) return;
    const diff: Edit = {};
    const name = form.name.trim();
    if (name && name !== orig.name) diff.name = name;
    const nameEn = form.nameEn.trim();
    if (nameEn !== (orig.nameEn ?? "")) diff.nameEn = nameEn;
    const group = form.group.trim();
    if (group && group !== (orig.group ?? "")) diff.group = group;
    const langs = [...form.language].sort();
    if (langs.join(",") !== [...(orig.language ?? [])].sort().join(",")) diff.language = langs;
    const subs = form.subs.trim() === "" ? null : Number(form.subs);
    if (subs !== (orig.subscriberCount ?? null) && subs !== null && Number.isFinite(subs)) diff.subscriberCount = subs;
    const thumb = form.thumbnail.trim();
    if (thumb !== (orig.thumbnail ?? "")) diff.thumbnail = thumb;
    if (form.active === "active") diff.isActive = true;
    if (form.active === "inactive") diff.isActive = false;
    if (form.exclude) diff.exclude = true;
    const next = { ...edits };
    if (Object.keys(diff).length === 0) delete next[editingId];
    else next[editingId] = diff;
    saveEdits(next);
    setEditingId(null); setForm(null);
  };

  const removeEdit = (id: string) => {
    const next = { ...edits };
    delete next[id];
    saveEdits(next);
    if (editingId === id) { setEditingId(null); setForm(null); }
  };

  const unlock = () => {
    const v = pwInput.trim();
    if (!v) return;
    setPw(v);
    try { sessionStorage.setItem("dev-pw", v); } catch { /* 無視 */ }
    setPwInput("");
    setWriteMsg("");
  };
  const lock = () => {
    setPw("");
    try { sessionStorage.removeItem("dev-pw"); } catch { /* 無視 */ }
    setEditingId(null); setForm(null);
  };
  const writeToGithub = async () => {
    if (!pw || writing) return;
    setWriting(true);
    setWriteMsg("GitHubに書き込み中…");
    try {
      const r = await fetch("/api/dev-overrides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pw, edits }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.ok && j.code === "ok") {
        saveEdits({});
        setOutput(null);
        setWriteMsg(`書き込みました（${j.count}件）。${j.triggered ? "データ更新も起動したので、15分くらいで反映されます。" : "次回のデータ更新（毎朝6時）で反映されます。"}`);
      } else if (j.code === "wrong_password") {
        lock();
        setWriteMsg("パスワードが違いました。もう一度入力してください。");
      } else if (j.code === "invalid") {
        setWriteMsg("送った修正データが空か、形が合わなかったみたいです。「修正をすべて消す」をしてから、もう一度直してみてください。");
      } else if (j.code === "not_configured") {
        setWriteMsg("サーバー側の設定がまだです。Vercelの環境変数に DEV_PASSWORD を入れて、再デプロイしてください。");
      } else {
        setWriteMsg("書き込みに失敗しました。時間をおいてもう一度試してください。");
      }
    } catch {
      setWriteMsg("書き込みに失敗しました。通信環境を確認してください。");
    } finally {
      setWriting(false);
    }
  };

  const buildOutput = async () => {
    setOutMsg("現在の overrides.json を GitHub から取得中…");
    let current: Record<string, Edit> = {};
    try {
      const r = await fetch(OVR_URL);
      if (r.ok) current = await r.json();
      else setOutMsg("取得できなかったため、空の状態から作りました。");
    } catch { setOutMsg("取得できなかったため、空の状態から作りました。"); }
    const merged: Record<string, Edit> = { ...current };
    for (const [id, e] of Object.entries(edits)) merged[id] = { ...(merged[id] ?? {}), ...e };
    setOutput(JSON.stringify(merged, null, 2));
    if (!outMsg) setOutMsg("");
  };

  const copyOutput = async () => {
    if (!output) return;
    try { await navigator.clipboard.writeText(output); setOutMsg("コピーしました。GitHub の scripts/overrides.json に貼ってコミットしてください。"); }
    catch { setOutMsg("コピーできませんでした。下の枠から手でコピーしてください。"); }
  };

  const downloadOutput = () => {
    if (!output) return;
    const blob = new Blob([output], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "overrides.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const exportCsv = () => {
    const head = "id,name,nameEn,nameJp,platform,group,language,subscriberCount,isActive,channelUrl,problems";
    const esc = (x: string) => `"${x.replace(/"/g, '""')}"`;
    const lines = rows.map((v) =>
      [
        v.id, v.name, v.nameEn ?? "", v.nameJp ?? "", v.platform ?? "youtube", v.group ?? "",
        (v.language ?? []).join("/"), v.subscriberCount ?? "", v.isActive ? "active" : "inactive",
        channelUrlOf(v), [...problemsOf(v), ...reviewOf(v).map((r) => `要確認:${r}`)].join("/"),
      ].map((x) => esc(String(x))).join(","),
    );
    const blob = new Blob(["\uFEFF" + head + "\n" + lines.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "vtubers-check.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const sel = "min-w-0 rounded-lg border border-[#3a3a4c] bg-[#12121a] px-2 py-2 text-sm";
  const inp = "w-full rounded-lg border border-[#3a3a4c] bg-[#12121a] px-2 py-2 text-sm";
  const miss = "bg-red-500/15 text-red-300";
  const thBtn = "cursor-pointer select-none whitespace-nowrap px-2 py-2 text-left font-semibold hover:text-white";
  const editCount = Object.keys(edits).length;
  const editingRow = editingId ? rows.find((v) => v.id === editingId) ?? effective?.find((v) => v.id === editingId) : undefined;

  return (
    <main className="mx-auto w-full max-w-6xl px-3 py-6">
      <Link prefetch={false} href="/" className="text-sm text-[#9a9aae]">← UNMEI V GACHA</Link>
      <h1 className="mt-2 text-xl font-bold">データ確認・修正（開発用）</h1>
      <p className="mt-1 text-xs leading-relaxed text-[#9a9aae]">
        登録データを表で確認し、その場で直せるページです。修正はこのブラウザに保存され、
        「上書きファイルを作る」で GitHub の scripts/overrides.json 用の全文が出ます。
        それを貼ってコミットすると、次回のデータ更新で反映されます（上書きは自動取得より優先されます）。
      </p>

      {list === null ? (
        <p className="mt-6 text-sm text-[#9a9aae]">読み込み中…</p>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border border-[#3a3a4c] px-2.5 py-1">全 {list.length.toLocaleString()} 件</span>
            <span className="rounded-full border border-[#3a3a4c] px-2.5 py-1">不備あり {stats.any.toLocaleString()} 件</span>
            <span className="rounded-full border border-red-900 px-2.5 py-1 text-red-300">画像なし {stats.thumb.toLocaleString()}</span>
            <span className="rounded-full border border-red-900 px-2.5 py-1 text-red-300">登録者数なし {stats.subs.toLocaleString()}</span>
            <span className="rounded-full border border-red-900 px-2.5 py-1 text-red-300">言語なし {stats.lang.toLocaleString()}</span>
            <span className="rounded-full border border-amber-700 px-2.5 py-1 text-amber-300">要確認 {stats.review.toLocaleString()}</span>
            {editCount > 0 && <span className="rounded-full border border-[#5ff2ff] px-2.5 py-1 text-[#5ff2ff]">未反映の修正 {editCount} 件</span>}
          </div>

          {(() => {
            const pending = removals
              .filter((r) => r.status === "pending")
              .sort((a, b) => String(b.at ?? "").localeCompare(String(a.at ?? "")));
            if (!pending.length) return null;
            const gone = pending.filter((r) => !list.some((v) => v.id === r.id));
            const shown = reqShowAll ? pending : pending.slice(0, 5);
            return (
              <div className="mt-4 rounded-2xl border border-pink-500/40 bg-pink-500/5 p-3">
                <button onClick={() => setReqOpen(!reqOpen)} className="flex min-h-[36px] w-full items-center text-left">
                  <span className="text-sm font-bold text-pink-200">削除依頼（保留中）{pending.length} 件</span>
                  <span className="ml-auto text-xs text-[#9a9aae]">{reqOpen ? "閉じる ▲" : "開く ▼"}</span>
                </button>
                {reqMsg && <p className="mt-1 text-xs text-amber-300">{reqMsg}</p>}
                {reqOpen && (
                  <>
                    <p className="mt-1 text-xs text-[#9a9aae]">「除外に追加」→ 上の「GitHubに書き込む」で overrides に反映されると、次回のデータ更新でその人が消えます。閉じた依頼はこの一覧から消えます（記録はファイルに残ります）。</p>
                    {gone.length >= 2 && (
                      <button onClick={closeGoneBulk} className="mt-2 min-h-[36px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-xs">
                        データにいない {gone.length} 件をまとめて対応済みに
                      </button>
                    )}
                    <div className="mt-2 space-y-2">
                      {shown.map((r) => {
                        const stillListed = list.some((v) => v.id === r.id);
                        const added = !!edits[r.id]?.exclude;
                        return (
                          <div key={r.id + r.at} className="rounded-xl border border-[#3a3a4c] bg-black/20 p-2.5 text-sm">
                            <p className="font-bold">{r.name} <span className="text-xs font-normal text-[#9a9aae]">{r.id}</span></p>
                            <p className="mt-0.5 text-xs text-[#b4b4c6]">理由: {r.reason || "—"}</p>
                            {r.contact && <p className="text-xs text-[#b4b4c6]">連絡先: {r.contact}</p>}
                            <p className="text-xs text-[#9a9aae]">{r.at ? new Date(r.at).toLocaleString("ja-JP") : ""}{r.url ? <> ・ <a href={r.url} target="_blank" rel="noreferrer" className="underline">チャンネル</a></> : null}</p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-2">
                              {!stillListed ? (
                                <>
                                  <span className="text-xs text-[#5ff2ff]">すでにデータにいません（対応済みの可能性）</span>
                                  <button
                                    onClick={() => closeRequest(r, "done")}
                                    disabled={reqBusy === r.id + (r.at ?? "")}
                                    className="min-h-[36px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-xs disabled:opacity-50"
                                  >
                                    対応済みとして閉じる
                                  </button>
                                </>
                              ) : added ? (
                                <span className="text-xs text-[#5ff2ff]">除外に追加済み（未反映）</span>
                              ) : (
                                <button
                                  onClick={() => saveEdits({ ...edits, [r.id]: { ...(edits[r.id] ?? {}), exclude: true } })}
                                  className="min-h-[36px] rounded-lg bg-pink-500/80 px-3 text-xs font-bold text-white"
                                >
                                  除外に追加
                                </button>
                              )}
                              <button
                                onClick={() => closeRequest(r, "rejected")}
                                disabled={reqBusy === r.id + (r.at ?? "")}
                                className="min-h-[36px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-xs disabled:opacity-50"
                              >
                                却下する（保留を取り消す）
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {!reqShowAll && pending.length > 5 && (
                      <button onClick={() => setReqShowAll(true)} className="mt-2 min-h-[36px] text-xs text-[#9a9aae] underline">
                        残り {pending.length - 5} 件を表示
                      </button>
                    )}
                  </>
                )}
              </div>
            );
          })()}

          {(() => {
            const pending = corrections
              .filter((r) => r.status === "pending")
              .sort((a, b) => String(b.at ?? "").localeCompare(String(a.at ?? "")));
            if (!pending.length) return null;
            const shown = corShowAll ? pending : pending.slice(0, 5);
            return (
              <div className="mt-4 rounded-2xl border border-cyan-500/40 bg-cyan-500/5 p-3">
                <button onClick={() => setCorOpen(!corOpen)} className="flex min-h-[36px] w-full items-center text-left">
                  <span className="text-sm font-bold text-cyan-200">修正依頼（保留中）{pending.length} 件</span>
                  <span className="ml-auto text-xs text-[#9a9aae]">{corOpen ? "閉じる ▲" : "開く ▼"}</span>
                </button>
                {corMsg && <p className="mt-1 text-xs text-amber-300">{corMsg}</p>}
                {corOpen && (
                  <>
                    <p className="mt-1 text-xs text-[#9a9aae]">「適用する」で overrides に書き込まれ、データ更新が起動します。次回のデータ更新で表示が直ります。閉じた依頼はこの一覧から消えます（記録はファイルに残ります）。</p>
                    <div className="mt-2 space-y-2">
                      {shown.map((r) => {
                        const cur = list.find((v) => v.id === r.id);
                        const fieldLabel = r.field === "group" ? "事務所名" : "名前の表記";
                        const current = r.field === "group" ? (cur?.group ?? r.group ?? "Independent") : (cur?.name ?? r.name ?? "");
                        return (
                          <div key={r.id + r.at} className="rounded-xl border border-[#3a3a4c] bg-black/20 p-2.5 text-sm">
                            <p className="font-bold">{cur?.name ?? r.name} <span className="text-xs font-normal text-[#9a9aae]">{r.id}</span></p>
                            <p className="mt-0.5 text-xs text-[#b4b4c6]">現在の表示: 名前「{cur?.name ?? r.name ?? "—"}」/ 事務所「{cur?.group ?? r.group ?? "Independent"}」{cur ? "" : "（現在データにいません）"}</p>
                            <p className="text-xs text-[#b4b4c6]">依頼: {fieldLabel}を「{current}」→「{r.value}」に</p>
                            {r.contact && <p className="text-xs text-[#b4b4c6]">連絡先: {r.contact}</p>}
                            <p className="text-xs text-[#9a9aae]">{r.at ? new Date(r.at).toLocaleString("ja-JP") : ""}{r.url ? <> ・ <a href={r.url} target="_blank" rel="noreferrer" className="underline">チャンネル</a></> : null}</p>
                            <div className="mt-1.5 flex flex-wrap items-center gap-2">
                              <button
                                onClick={() => actCorrection(r, "apply")}
                                disabled={corBusy === r.id + (r.at ?? "")}
                                className="min-h-[36px] rounded-lg bg-cyan-500/80 px-3 text-xs font-bold text-white disabled:opacity-50"
                              >
                                適用する
                              </button>
                              <button
                                onClick={() => actCorrection(r, "rejected")}
                                disabled={corBusy === r.id + (r.at ?? "")}
                                className="min-h-[36px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-xs disabled:opacity-50"
                              >
                                却下する（保留を取り消す）
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    {!corShowAll && pending.length > 5 && (
                      <button onClick={() => setCorShowAll(true)} className="mt-2 min-h-[36px] text-xs text-[#9a9aae] underline">
                        残り {pending.length - 5} 件を表示
                      </button>
                    )}
                  </>
                )}
              </div>
            );
          })()}

          {!pw ? (
            <div className="mt-4 rounded-2xl border border-[#2c2c3c] bg-white/[.03] p-3">
              <p className="text-sm">編集するにはパスワードが必要です。</p>
              <div className="mt-2 flex gap-2">
                <input type="password" value={pwInput} onChange={(e) => setPwInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") unlock(); }}
                  placeholder="パスワード" className="min-w-0 flex-1 rounded-lg border border-[#3a3a4c] bg-[#12121a] px-3 py-2 text-sm" />
                <button onClick={unlock} className="min-h-[40px] shrink-0 rounded-lg bg-[#5ff2ff] px-4 text-sm font-bold text-black">ロック解除</button>
              </div>
              {writeMsg && <p className="mt-2 text-xs text-amber-300">{writeMsg}</p>}
            </div>
          ) : (
            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#5ff2ff]/40 bg-[#5ff2ff]/5 p-3">
              <p className="text-sm">編集モード中（パスワード解除済み）</p>
              <button onClick={lock} className="ml-auto min-h-[36px] shrink-0 rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-sm">ロックする</button>
            </div>
          )}

          <div className="mt-4 rounded-2xl border border-[#2c2c3c] bg-white/[.03] p-3">
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }}
              placeholder="名前 / 英語名 / 事務所 / ID で検索"
              className="w-full rounded-lg border border-[#3a3a4c] bg-[#12121a] px-3 py-2 text-sm"
            />
            <div className="mt-3 flex gap-2">
              <select value={langF} onChange={(e) => { setLangF(e.target.value); setLimit(PAGE); }} className={`${sel} flex-1`}>
                <option value="">すべての言語</option>
                {langOpts.map(([c, n]) => (
                  <option key={c} value={c}>{c} ({n})</option>
                ))}
              </select>
              <select value={active} onChange={(e) => { setActive(e.target.value); setLimit(PAGE); }} className={`${sel} flex-1`}>
                <option value="">活動状態すべて</option>
                <option value="active">活動中のみ</option>
                <option value="inactive">休止・卒業のみ</option>
              </select>
              <select value={groupF} onChange={(e) => { setGroupF(e.target.value); setLimit(PAGE); }} className={`${sel} flex-1`}>
                <option value="">すべての事務所</option>
                {groupOpts.map(([g, n]) => (
                  <option key={g} value={g}>{g === "Independent" ? "個人勢" : g} ({n})</option>
                ))}
              </select>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="text-sm text-[#9a9aae]">プラットフォーム</span>
              {[["youtube", "YouTube"], ["twitch", "Twitch"]].map(([x, label]) => (
                <label key={x} className="flex min-h-[36px] cursor-pointer items-center gap-1.5 text-sm">
                  <input type="checkbox" checked={pf.includes(x)} onChange={() => togglePf(x)} className="h-5 w-5" />
                  {label}
                </label>
              ))}
              <label className="flex min-h-[36px] cursor-pointer items-center gap-1.5 text-sm">
                <input type="checkbox" checked={problemsOnly} onChange={(e) => { setProblemsOnly(e.target.checked); setLimit(PAGE); }} className="h-5 w-5" />
                不備ありのみ
              </label>
              <label className="flex min-h-[36px] cursor-pointer items-center gap-1.5 text-sm">
                <input type="checkbox" checked={reviewOnly} onChange={(e) => { setReviewOnly(e.target.checked); setLimit(PAGE); }} className="h-5 w-5" />
                要確認のみ
              </label>
              <button onClick={exportCsv} className="ml-auto min-h-[36px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-sm">
                CSVで出す（{rows.length.toLocaleString()} 件）
              </button>
            </div>
          </div>

          {editCount > 0 && (
            <div className="mt-3 rounded-2xl border border-[#5ff2ff]/40 bg-[#5ff2ff]/5 p-3">
              <p className="text-sm">未反映の修正が {editCount} 件あります（このブラウザに保存中）。</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {pw && <button onClick={writeToGithub} disabled={writing} className="min-h-[40px] rounded-lg bg-[#5ff2ff] px-3 text-sm font-bold text-black disabled:opacity-50">GitHubに書き込む</button>}
                <button onClick={buildOutput} className="min-h-[40px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-sm">上書きファイルを作る（手動用）</button>
                <button onClick={() => { if (confirm("未反映の修正をすべて消しますか？")) saveEdits({}); }} className="min-h-[40px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-sm">修正をすべて消す</button>
              </div>
              {writeMsg && <p className="mt-2 text-xs text-amber-300">{writeMsg}</p>}
              {outMsg && <p className="mt-2 text-xs text-[#b4b4c6]">{outMsg}</p>}
              {output && (
                <div className="mt-2">
                  <textarea readOnly value={output} rows={10} className="w-full rounded-lg border border-[#3a3a4c] bg-[#0a0a10] p-2 font-mono text-xs" />
                  <div className="mt-2 flex flex-wrap gap-2">
                    <button onClick={copyOutput} className="min-h-[40px] rounded-lg bg-[#5ff2ff] px-3 text-sm font-bold text-black">コピーする</button>
                    <button onClick={downloadOutput} className="min-h-[40px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-sm">overrides.json をダウンロード</button>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#9a9aae]">
                    手順: GitHub の vtuber-gacha リポジトリ → scripts/overrides.json → 鉛筆マークで編集 → 全文をこれに置き換えてコミット。
                    次回のデータ更新（毎朝6時 / 手動実行）で反映されます。反映を確認したら「修正をすべて消す」で大丈夫です。
                  </p>
                </div>
              )}
            </div>
          )}

          <p className="mt-3 text-sm text-[#9a9aae]">{rows.length.toLocaleString()} 件（{Math.min(limit, rows.length).toLocaleString()} 件まで表示）</p>

          <div className="mt-2 overflow-x-auto rounded-xl border border-[#2c2c3c]">
            <table className="w-full border-collapse text-xs">
              <thead className="sticky top-0 bg-[#12121a] text-[#b4b4c6]">
                <tr>
                  <th className="px-2 py-2 text-right font-semibold">#</th>
                  <th className="px-2 py-2 text-left font-semibold">画像</th>
                  <th className={thBtn} onClick={() => toggleSort("name")}>名前{sortMark("name")}</th>
                  <th className="px-2 py-2 text-left font-semibold">英語名</th>
                  <th className="px-2 py-2 text-left font-semibold">ID</th>
                  <th className="px-2 py-2 text-left font-semibold">PF</th>
                  <th className={thBtn} onClick={() => toggleSort("group")}>グループ{sortMark("group")}</th>
                  <th className="px-2 py-2 text-left font-semibold">言語</th>
                  <th className={thBtn} onClick={() => toggleSort("subs")}>登録者数{sortMark("subs")}</th>
                  <th className="px-2 py-2 text-left font-semibold">活動</th>
                  <th className="px-2 py-2 text-left font-semibold">操作</th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, limit).map((v, i) => {
                  const ps = problemsOf(v);
                  const rv = reviewOf(v);
                  const e = edits[v.id];
                  return (
                    <tr key={v.id} className="border-t border-[#23232f] odd:bg-white/[.02]">
                      <td className="px-2 py-1.5 text-right text-[#9a9aae]">{i + 1}</td>
                      <td className={`px-2 py-1.5 ${!v.thumbnail ? miss : ""}`}>
                        {v.thumbnail ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={thumbSm(v.thumbnail, 48)} alt="" className="h-8 w-8 rounded-full object-cover" loading="lazy" />
                        ) : "なし"}
                      </td>
                      <td className={`max-w-[220px] px-2 py-1.5 font-medium ${e?.exclude ? "text-red-300 line-through" : ""}`}>
                        {v.name}
                        {e && <span className="ml-1 rounded bg-[#5ff2ff]/20 px-1 text-[10px] text-[#5ff2ff]">{e.exclude ? "除外予定" : "修正あり"}</span>}
                        {rv.length > 0 && <div className="text-[10px] font-normal text-amber-300">要確認：{rv.join("・")}</div>}
                      </td>
                      <td className="max-w-[180px] truncate px-2 py-1.5 text-[#b4b4c6]">{v.nameEn ?? v.nameJp ?? ""}</td>
                      <td className="max-w-[150px] truncate px-2 py-1.5 text-[#9a9aae]">{v.id}</td>
                      <td className="px-2 py-1.5">{v.platform ?? "youtube"}</td>
                      <td className="max-w-[140px] truncate px-2 py-1.5">{v.group ?? ""}</td>
                      <td className={`px-2 py-1.5 ${!v.language?.length ? miss : ""}`}>{v.language?.length ? v.language.join("/") : "なし"}</td>
                      <td className={`px-2 py-1.5 text-right ${v.subscriberCount == null ? miss : ""}`}>
                        {v.subscriberCount != null ? v.subscriberCount.toLocaleString() : "なし"}
                      </td>
                      <td className="px-2 py-1.5">{v.isActive ? "活動中" : "休止"}</td>
                      <td className="whitespace-nowrap px-2 py-1.5">
                        <a href={channelUrlOf(v)} target="_blank" rel="noreferrer" className="text-[#5ff2ff] underline">開く</a>
                        {pw && <button onClick={() => openEdit(v)} className="ml-2 rounded border border-[#3a3a4c] bg-white/5 px-2 py-1">編集</button>}
                        {ps.length > 0 && <span className="ml-1 text-red-300">⚠{ps.length}</span>}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {limit < rows.length && (
            <button onClick={() => setLimit((l) => l + PAGE)} className="mt-4 min-h-[44px] w-full rounded-xl border border-[#3a3a4c] bg-white/5 text-sm">
              もっと見る（あと {(rows.length - limit).toLocaleString()} 件）
            </button>
          )}

          {editingId && form && (
            <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 sm:items-center" onClick={() => { setEditingId(null); setForm(null); }}>
              <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-[#3a3a4c] bg-[#12121a] p-4" onClick={(ev) => ev.stopPropagation()}>
                <h2 className="text-base font-bold">データを直す</h2>
                <p className="mt-1 break-all text-xs text-[#9a9aae]">{editingRow?.name}（{editingId}）</p>
                <div className="mt-3 grid gap-3">
                  <label className="grid gap-1 text-xs text-[#b4b4c6]">名前
                    <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inp} />
                  </label>
                  <label className="grid gap-1 text-xs text-[#b4b4c6]">英語名
                    <input value={form.nameEn} onChange={(e) => setForm({ ...form, nameEn: e.target.value })} className={inp} />
                  </label>
                  <label className="grid gap-1 text-xs text-[#b4b4c6]">グループ（個人勢は Independent）
                    <input value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value })} className={inp} />
                  </label>
                  <div>
                    <div className="grid gap-1 text-xs text-[#b4b4c6]">言語（複数えらべます）
                      <div className="flex flex-wrap gap-x-3 gap-y-1 rounded-lg border border-[#3a3a4c] bg-[#12121a] px-2 py-2">
                        {LANG_OPTIONS.map((code) => (
                          <label key={code} className="flex cursor-pointer items-center gap-1 text-sm text-white">
                            <input type="checkbox" checked={form.language.includes(code)}
                              onChange={(e) => setForm({ ...form, language: e.target.checked ? [...form.language, code] : form.language.filter((x) => x !== code) })}
                              className="h-4 w-4" />
                            {code}（{LANG_LABELS[code] ?? code}）
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                  <label className="grid gap-1 text-xs text-[#b4b4c6]">登録者数（データが無い人だけに効きます。取れている人は自動取得が優先）
                    <input value={form.subs} onChange={(e) => setForm({ ...form, subs: e.target.value })} inputMode="numeric" className={inp} />
                  </label>
                  <label className="grid gap-1 text-xs text-[#b4b4c6]">アイコン画像URL（データが無い人だけに効きます。取れている人は自動取得が優先）
                    <input value={form.thumbnail} onChange={(e) => setForm({ ...form, thumbnail: e.target.value })} className={inp} />
                  </label>
                  <label className="grid gap-1 text-xs text-[#b4b4c6]">活動状態
                    <select value={form.active} onChange={(e) => setForm({ ...form, active: e.target.value })} className={inp}>
                      <option value="">指定しない（自動判定のまま）</option>
                      <option value="active">活動中にする</option>
                      <option value="inactive">休止・卒業にする</option>
                    </select>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-red-300">
                    <input type="checkbox" checked={form.exclude} onChange={(e) => setForm({ ...form, exclude: e.target.checked })} className="h-5 w-5" />
                    この人を除外する（VTuberではない等）
                  </label>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button onClick={saveEdit} className="min-h-[44px] flex-1 rounded-lg bg-[#5ff2ff] px-3 font-bold text-black">修正を保存</button>
                  <button onClick={() => { setEditingId(null); setForm(null); }} className="min-h-[44px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3">やめる</button>
                  {edits[editingId] && (
                    <button onClick={() => removeEdit(editingId)} className="min-h-[44px] rounded-lg border border-red-900 bg-red-500/10 px-3 text-red-300">この人の修正を取り消す</button>
                  )}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#9a9aae]">保存した修正はこのブラウザに貯まります。上の「上書きファイルを作る」で overrides.json を作って GitHub に貼ると、次回のデータ更新で実際に反映されます。</p>
              </div>
            </div>
          )}
        </>
      )}
    </main>
  );
}
