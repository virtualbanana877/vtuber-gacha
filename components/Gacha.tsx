"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { channelUrlOf, thumbSm, type VTuber } from "@/lib/types";
import { dailyPick } from "@/lib/gacha";
import { DEFAULT_FILTERS, filterList, langStats, type Filters } from "@/lib/filter";
import { fmt, groupLabel, platformLabel } from "@/lib/i18n";
import { addManyToCollection, addToCollection, loadCollection } from "@/lib/collection";
import { checkAndGrant, goalText, loadPoints, spend, COST_NEW_ONE, COST_NEW_TEN } from "@/lib/points";
import { isMuted, setMuted, playSpin, playPop, playReveal, playTen, playFanfare } from "@/lib/sound";
import FilterPanel from "./Filters";
import HoloCard from "./HoloCard";
import LanguagePicker from "./LanguagePicker";
import { LangSwitch, useLang } from "./LangProvider";

const LANG_KEY = "vg-langs";
type Phase = "idle" | "shake" | "open" | "result" | "ten";

const float = { y: [0, -6, 0], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } };
const shake = { rotate: [-7, 7, -7, 7, -3, 0], transition: { duration: 1.2 } };

export default function Gacha({ initialId }: { initialId?: string }) {
  const { t, lang } = useLang();
  const [needPick, setNeedPick] = useState(false);
  const [list, setList] = useState<VTuber[]>([]);
  const [error, setError] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [current, setCurrent] = useState<VTuber | null>(null);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [daily, setDaily] = useState(false);
  const [collectedCount, setCollectedCount] = useState(0);
  const [pts, setPts] = useState(0);
  const [notice, setNotice] = useState("");
  const [ten, setTen] = useState<VTuber[]>([]);
  const [muted, setMutedState] = useState(false);
  const toggleMute = () => { const m = !muted; setMuted(m); setMutedState(m); };
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flash = (msg: string) => {
    setNotice(msg);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    noticeTimer.current = setTimeout(() => setNotice(""), 5000);
  };
  const pool = useMemo(() => filterList(list, filters), [list, filters]);
  const lstats = useMemo(() => langStats(list), [list]);
  // トップの統計ラインとピックアップ帯は、本データ(約3.5MB)の読み込みを待つと表示が遅れるため、
  // 小さな meta.json を先に読んで表示する。本データが届いたらそちらの値に切り替える。
  type Meta = { count: number; yt: number; tw: number };
  const [meta, setMeta] = useState<Meta | null>(null);
  useEffect(() => {
    fetch("/data/meta.json").then((r) => r.json()).then((m) => { if (m && typeof m.count === "number") setMeta(m); }).catch(() => { /* 取れなければ本データの表示を待つ */ });
  }, []);
  const platCounts = useMemo(() => (list.length ? {
    yt: list.filter((v) => (v.platform ?? "youtube") === "youtube").length,
    tw: list.filter((v) => v.platform === "twitch").length,
  } : { yt: meta?.yt ?? 0, tw: meta?.tw ?? 0 }), [list, meta]);

  // 選んだ国は端末に保存して、次回からの初期値にする
  const changeFilters = (f: Filters) => {
    setFilters(f);
    try { localStorage.setItem(LANG_KEY, JSON.stringify(f.langs)); } catch { /* 無視 */ }
  };
  useEffect(() => {
    let stored: string[] | null = null;
    try {
      const s = localStorage.getItem(LANG_KEY);
      const parsed = s ? JSON.parse(s) : null;
      if (Array.isArray(parsed)) stored = parsed;
    } catch { /* 無視 */ }
    if (stored) { const st = stored; setFilters((f) => ({ ...f, langs: st })); }
    else if (!initialId) setNeedPick(true); // シェアされたURLから来た人には、最初に聞かない
  }, [initialId]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    setCollectedCount(Object.keys(loadCollection()).length);
    setPts(loadPoints().balance);
    setMutedState(isMuted());
  }, []);

  // ゴール達成チェック。達成していたらポイントを加算して知らせる
  const grantCheck = (fullList: VTuber[]) => {
    if (!fullList.length) return;
    const { state, granted } = checkAndGrant(fullList, loadCollection());
    setPts(state.balance);
    if (granted.length) {
      playFanfare();
      const head = fmt(t.goalPopup, { n: granted.reduce((s, g) => s + g.points, 0) });
      const names = granted.slice(0, 3).map((g) => `「${goalText(g, t, lang)}」`);
      if (granted.length > 3) names.push(fmt(t.goalMore, { n: granted.length - 3 }));
      flash([head, ...names].join("\n"));
    }
  };

  const collect = (v: VTuber) => {
    const col = addToCollection(v);
    setCollectedCount(Object.keys(col).length);
    grantCheck(list);
  };

  const show = (v: VTuber, isDaily = false) => {
    timers.current.forEach(clearTimeout);
    playReveal();
    setDaily(isDaily);
    setCurrent(v);
    setPhase("result");
    window.history.replaceState(null, "", `?id=${v.id}`);
    // 保存と実績チェックは重いので、カードを描いた後に回す
    setTimeout(() => collect(v), 80);
  };

  useEffect(() => {
    fetch("/data/vtubers.json")
      .then((r) => r.json())
      .then((d: VTuber[]) => {
        setList(d);
        const { state } = checkAndGrant(d, loadCollection());
        setPts(state.balance);
        const hit = initialId ? d.find((v) => v.id === initialId) : undefined;
        if (hit) { setCurrent(hit); setPhase("result"); }
      })
      .catch(() => setError(true));
    return () => timers.current.forEach(clearTimeout);
  }, [initialId]);

  const busy = phase === "shake" || phase === "open";

  const startRoll = (next: VTuber) => {
    setDaily(false);
    setCurrent(null);
    setPhase("shake");
    playSpin();
    // 結果の画像は揺れている間に先読みしておく(結果が出た瞬間に読み込み始めると表示が遅れるため)
    if (next.thumbnail) { const im = new Image(); im.src = next.thumbnail; }
    timers.current = [
      setTimeout(() => { setCurrent(next); setPhase("open"); playPop(); }, 1200),
      setTimeout(() => {
        playReveal();
        setPhase("result");
        window.history.replaceState(null, "", `?id=${next.id}`);
        // 保存と実績チェックは重いので、カードを描いた後に回す
        setTimeout(() => collect(next), 80);
      }, 1550),
    ];
  };

  const roll = () => {
    if (!pool.length || busy) return;
    const others = pool.filter((v) => v.id !== current?.id);
    const cand = others.length ? others : pool;
    startRoll(cand[Math.floor(Math.random() * cand.length)]);
  };

  const pickN = (src: VTuber[], n: number) => {
    const arr = [...src];
    const out: VTuber[] = [];
    while (arr.length && out.length < n) out.push(arr.splice(Math.floor(Math.random() * arr.length), 1)[0]);
    return out;
  };

  const finishTen = (res: VTuber[]) => {
    playTen();
    setDaily(false);
    setTen(res);
    setPhase("ten");
    window.history.replaceState(null, "", window.location.pathname);
    // 保存と実績チェックは重いので、一覧を描いた後にまとめて回す
    setTimeout(() => {
      addManyToCollection(res);
      setCollectedCount(Object.keys(loadCollection()).length);
      grantCheck(list);
    }, 80);
  };

  const rollTen = () => { if (!busy && pool.length) finishTen(pickN(pool, 10)); };

  // ポイントを払って、まだ持っていない人だけを引く
  const rollNew = (tenPull: boolean) => {
    if (busy || !pool.length) return;
    const col = loadCollection();
    const fresh = pool.filter((v) => !col[v.id]);
    if (!fresh.length) { flash(t.noNewLeft); return; }
    const after = spend(tenPull ? COST_NEW_TEN : COST_NEW_ONE);
    if (!after) { flash(t.notEnoughPts); return; }
    setPts(after.balance);
    if (tenPull) finishTen(pickN(fresh, 10));
    else startRoll(fresh[Math.floor(Math.random() * fresh.length)]);
  };

  // 10連の結果から1人をカードで見るだけ(図鑑には数えない)
  const view = (v: VTuber) => {
    timers.current.forEach(clearTimeout);
    setDaily(false);
    setCurrent(v);
    setPhase("result");
    window.history.replaceState(null, "", `?id=${v.id}`);
  };

  const share = () => {
    if (!current) return;
    const text = fmt(daily ? t.shareDaily : t.shareRoll, { name: current.name });
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`,
      "_blank", "noopener"
    );
  };

  const showCapsule = phase !== "result" && phase !== "ten";

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center px-6 pb-8 pt-12">
      <div className="flex w-full items-center justify-between">
        <p className="logo-grad text-xs font-bold tracking-[.3em]" style={{ fontFamily: "var(--font-grotesk)" }}>
          V GACHA
        </p>
        <div className="flex items-center gap-2">
          <button onClick={toggleMute} aria-label={muted ? "Sound off" : "Sound on"} title={muted ? "Sound off" : "Sound on"} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3a3a4c] text-base">
            {muted ? "🔇" : "🔊"}
          </button>
          <LangSwitch />
        </div>
      </div>

      {(list.length > 0 || meta) && (
        <div className="mt-5 w-full">
          <p className="text-center text-xs text-[#9a9aae]" style={{ fontFamily: "var(--font-grotesk)" }}>
            {fmt(t.statsTotal, { n: (list.length || meta?.count || 0).toLocaleString(lang) })} ・ YouTube {platCounts.yt.toLocaleString(lang)} ・ Twitch {platCounts.tw.toLocaleString(lang)}
          </p>
        </div>
      )}

      <div className="relative mt-4 flex h-[470px] w-full items-center justify-center overflow-clip" aria-live="polite">
        {error && <p className="text-sm text-[#b4b4c6]">{t.loadError}</p>}

        {showCapsule && !error && (
          <div className="relative h-[200px] w-[176px]">
            <motion.div
              className="absolute left-0 top-0 h-[88px] w-[176px] rounded-t-full border border-cyan-glow bg-cyan-glow/10"
              animate={phase === "idle" ? float : phase === "shake" ? shake : { y: -120, x: -50, rotate: -26, opacity: 0, transition: { duration: 0.45 } }}
            />
            <motion.div
              className="absolute left-0 top-[92px] h-[78px] w-[176px] rounded-b-full border border-pink-glow bg-pink-glow/10"
              animate={phase === "idle" ? float : phase === "shake" ? shake : { y: 30, opacity: 0, transition: { duration: 0.45, delay: 0.08 } }}
            />
            {phase === "open" && (
              <>
                <motion.div className="absolute left-3 top-[88px] h-[3px] w-[152px] bg-white shadow-[0_0_40px_16px_rgba(255,255,255,.6)]"
                  initial={{ scaleX: 0, opacity: 1 }} animate={{ scaleX: 1.8, opacity: 0 }} transition={{ duration: 0.45 }} />
                {Array.from({ length: 14 }).map((_, i) => (
                  <motion.span key={i} className="absolute left-1/2 top-[90px] h-1.5 w-1.5 rounded-full bg-cyan-glow"
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{ x: Math.cos((i / 14) * Math.PI * 2) * 130, y: Math.sin((i / 14) * Math.PI * 2) * 130, opacity: 0 }}
                    transition={{ duration: 0.45, ease: "easeOut" }} />
                ))}
              </>
            )}
          </div>
        )}

        {phase === "result" && current && (
          <motion.div
            initial={{ y: 36, opacity: 0, scale: 0.94 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
          >
            <a href={channelUrlOf(current)} target="_blank" rel="noopener noreferrer" className="block" aria-label={current.platform === "twitch" ? t.watchTwitch : current.platform === "bilibili" ? t.watchBilibili : t.watch}>
              <HoloCard v={current} />
            </a>
          </motion.div>
        )}

        {phase === "ten" && (
          <div className="grid max-h-[470px] w-full grid-cols-2 gap-2 overflow-y-auto pb-2 pr-1">
            {ten.map((v, i) => (
              <button key={v.id} onClick={() => view(v)} style={{ animationDelay: `${i * 45}ms` }} className="ten-item flex items-center gap-2 rounded-xl border border-[#3a3a4c] bg-white/5 p-2 text-left">
                {v.thumbnail && <img src={thumbSm(v.thumbnail)} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />}
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold">{v.name}</span>
                  <span className="block truncate text-[11px] text-[#9a9aae]">{groupLabel(v.group, lang)}{v.platform ? ` ・ ${platformLabel(v.platform)}` : ""}</span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      <p className="mt-2 h-5 text-sm text-[#b4b4c6]">
        {busy ? t.searching : !pool.length && list.length ? t.noMatch : phase === "result" && daily ? t.dailyLabel : phase === "result" ? t.cardHint : phase === "idle" ? t.tagline : ""}
      </p>

      <div className="mt-auto flex w-full flex-col gap-2.5 pt-6">
        {phase === "result" && current && (
          <button onClick={share} className="min-h-[54px] rounded-2xl border border-[#3a3a4c] text-base">
            {t.share}
          </button>
        )}
        <button onClick={roll} disabled={busy || !pool.length} style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,.5), inset 0 -2px 0 rgba(0,0,0,.18)" }}
          className="min-h-[54px] rounded-2xl bg-gradient-to-r from-cyan-glow to-pink-glow text-base font-black text-ink disabled:opacity-50">
          {phase === "result" ? t.rollAgain : t.roll}
        </button>
        <button onClick={() => { const v = dailyPick(list.filter((x) => x.isActive !== false)); if (v && !busy) show(v, true); }} disabled={busy || !list.length}
          className="min-h-[54px] rounded-2xl border border-[#3a3a4c] text-base disabled:opacity-50">
          {t.daily}
        </button>
        <button onClick={rollTen} disabled={busy || !pool.length}
          className="min-h-[54px] rounded-2xl border border-[#3a3a4c] text-base disabled:opacity-50">
          {t.tenPull}
        </button>
        <Link href="/goals" className="block pt-1 text-center text-sm text-[#b4b4c6] underline">
          {t.ptsLabel}: <span className="font-black text-white">{fmt(t.pts, { n: pts })}</span>
        </Link>
        <button onClick={() => rollNew(false)} disabled={busy || !pool.length}
          className="min-h-[48px] rounded-2xl border border-amber-300/50 text-sm text-amber-200 disabled:opacity-50">
          {fmt(t.newOne, { n: COST_NEW_ONE })}
        </button>
        <button onClick={() => rollNew(true)} disabled={busy || !pool.length}
          className="min-h-[48px] rounded-2xl border border-amber-300/50 text-sm text-amber-200 disabled:opacity-50">
          {fmt(t.newTen, { n: COST_NEW_TEN })}
        </button>
        {notice && <p className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 whitespace-pre-line rounded-2xl border border-amber-300/50 bg-[#17130a]/95 px-4 py-3 text-center text-sm font-bold leading-relaxed text-amber-200 shadow-xl" aria-live="polite">{notice}</p>}
        <FilterPanel list={list} value={filters} onChange={changeFilters} count={pool.length} />
        <Link href="/collection" className="flex min-h-[54px] items-center justify-center rounded-2xl border border-[#3a3a4c] text-base">
          {t.zukan}{list.length ? ` (${collectedCount}/${list.length})` : ""}
        </Link>
        <Link href="/submit" className="flex min-h-[44px] items-center justify-center text-sm text-[#9a9aae] underline">
          {t.submitLink}
        </Link>
        <Link href="/vtubers" className="flex min-h-[44px] items-center justify-center text-sm text-[#9a9aae] underline">
          {t.dbLink}
        </Link>
        <p className="pt-2 text-center text-xs text-[#9a9aae]">
          <Link href="/about" className="underline">{t.aboutLink}</Link>
        </p>
      </div>
      {needPick && list.length > 0 && (
        <LanguagePicker stats={lstats} onDone={(c) => { changeFilters({ ...filters, langs: c }); setNeedPick(false); }} />
      )}
    </main>
  );
}
