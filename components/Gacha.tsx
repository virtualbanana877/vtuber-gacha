"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { channelUrlOf, thumbSm, type VTuber } from "@/lib/types";
import { dailyPick } from "@/lib/gacha";
import { DEFAULT_FILTERS, filterList, langStats, type Filters } from "@/lib/filter";
import { fmt, groupLabel, platformLabel } from "@/lib/i18n";
import { addManyToCollection, addToCollection, initCollection, loadCollection } from "@/lib/collection";
import { fetchData } from "@/lib/data";
import { checkAchievements, goalText } from "@/lib/points";
import { isMuted, setMuted, playSpin, playPop, playReveal, playTen, playFanfare } from "@/lib/sound";
import FilterPanel from "./Filters";
import HoloCard from "./HoloCard";
import LanguagePicker from "./LanguagePicker";
import WelcomeNotice from "./WelcomeNotice";
import SiteHeader from "./SiteHeader";
import { useLang } from "./LangProvider";

const LANG_KEY = "vg-langs";
const NOTICE_KEY = "vg-notice-shown";
const DAILY_KEY = "vg-daily";
const TEN_KEY = "vg-last-ten";
type Phase = "idle" | "shake" | "open" | "result" | "ten";

const float = { y: [0, -6, 0], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } };
const shake = { rotate: [-7, 7, -7, 7, -3, 0], transition: { duration: 1.2 } };

export default function Gacha({ initialId }: { initialId?: string }) {
  const { t, lang } = useLang();
  const [needPick, setNeedPick] = useState(false);
  const [noticePending, setNoticePending] = useState(false);
  const [list, setList] = useState<VTuber[]>([]);
  const [error, setError] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [current, setCurrent] = useState<VTuber | null>(null);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [daily, setDaily] = useState(false);
  const [notice, setNotice] = useState("");
  const [ten, setTen] = useState<VTuber[]>([]);
  // 10連の結果から1人を見ている最中かどうか(「10連の結果に戻る」を出すために覚える)
  const [viewFromTen, setViewFromTen] = useState(false);
  // 10連のカプセル開封状態(開封中/開封済み)。抽選と登録は従来通りで、これは表示だけの状態
  const [tenOpened, setTenOpened] = useState<boolean[]>([]);
  const [tenOpening, setTenOpening] = useState<boolean[]>([]);
  const tenTimers = useRef<ReturnType<typeof setTimeout>[]>([]);
  // 10連の1枚ずつ開封: 何枚目を大きく見せているか(null=一覧表示)。stageはカプセル→カードの順
  const [tenStep, setTenStep] = useState<number | null>(null);
  const [tenStage, setTenStage] = useState<"capsule" | "card">("capsule");
  const tenStepRef = useRef<number | null>(null);
  const tenStageRef = useRef<"capsule" | "card">("capsule");
  const tenBusyRef = useRef<Set<number>>(new Set());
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
    fetchData<Meta>("meta.json").then((m) => { if (m && typeof m.count === "number") setMeta(m); }).catch(() => { /* 取れなければ本データの表示を待つ */ });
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
    // 掲載方針のクッションは全員に1回だけ。言語選択のあとに出す(既存ユーザーは選択なしでそのまま出す)
    try { if (!localStorage.getItem(NOTICE_KEY)) setNoticePending(true); } catch { /* 無視 */ }
  }, [initialId]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    setMutedState(isMuted());
  }, []);

  // 実績チェック。新しい達成があれば知らせる(ポイントは廃止し、達成の記録だけ)
  const grantCheck = (fullList: VTuber[]) => {
    if (!fullList.length) return;
    const { newly } = checkAchievements(fullList, loadCollection());
    if (newly.length) {
      playFanfare();
      const names = newly.slice(0, 3).map((g) => `「${goalText(g, t, lang)}」`);
      if (newly.length > 3) names.push(fmt(t.goalMore, { n: newly.length - 3 }));
      flash([t.goalPopup, ...names].join("\n"));
    }
  };

  const collect = (v: VTuber) => {
    addToCollection(v);
    grantCheck(list);
  };

  const show = (v: VTuber, isDaily = false) => {
    timers.current.forEach(clearTimeout);
    clearTenTimers(); setTenStep(null); tenStepRef.current = null;
    setViewFromTen(false);
    try { sessionStorage.removeItem(TEN_KEY); } catch { /* 無視 */ }
    playReveal();
    setDaily(isDaily);
    setCurrent(v);
    setPhase("result");
    window.history.replaceState(null, "", `?id=${v.id}`);
    // 保存と実績チェックは重いので、カードを描いた後に回す
    setTimeout(() => collect(v), 80);
  };

  useEffect(() => {
    Promise.all([initCollection(), fetchData<VTuber[]>("vtubers.json")])
      .then(([, d]) => {
        setList(d);
        checkAchievements(d, loadCollection());
        const hit = initialId ? d.find((v) => v.id === initialId) : undefined;
        if (hit) { setCurrent(hit); setPhase("result"); }
        if (!hit) {
          // 10連の結果を表示したまま離脱・再読み込みしても、同じタブの中では結果に戻れるように復元する
          try {
            const s = sessionStorage.getItem(TEN_KEY);
            const parsed = s ? JSON.parse(s) : null;
            if (Array.isArray(parsed?.ids) && parsed.ids.length) {
              const restored = parsed.ids.map((id: string) => d.find((v) => v.id === id)).filter(Boolean) as VTuber[];
              if (restored.length) {
                setTen(restored);
                setTenOpened(restored.map(() => true));
                setTenOpening(restored.map(() => false));
                setTenStep(null); tenStepRef.current = null;
                setPhase("ten");
              }
            }
          } catch { /* 復元できなければ通常表示 */ }
        }
      })
      .catch(() => setError(true));
    return () => { timers.current.forEach(clearTimeout); tenTimers.current.forEach(clearTimeout); };
  }, [initialId]);

  // 10連の結果をタブの中に覚えておく(チャンネルを見に行って戻ってきても、結果が消えないように)
  useEffect(() => {
    if (phase === "ten" && ten.length) {
      try { sessionStorage.setItem(TEN_KEY, JSON.stringify({ ids: ten.map((v) => v.id) })); } catch { /* 無視 */ }
    }
  }, [phase, ten]);

  // 今日の運命のV: その日のうちは同じ人になるよう、最初に選んだ人を端末に覚えておく。
  // 母集団(未所持リスト)は引くたび・データ更新のたびに変わるので、日付シードだけでは人がずれてしまうため。
  const rollDaily = () => {
    if (busy) return;
    const d = new Date();
    const dayKey = `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
    try {
      const saved = JSON.parse(localStorage.getItem(DAILY_KEY) || "null") as { day: string; id: string } | null;
      if (saved && saved.day === dayKey) {
        const hit = list.find((x) => x.id === saved.id);
        if (hit) { show(hit, true); return; }
      }
    } catch { /* 保存が読めなければ選び直す */ }
    const col = loadCollection();
    const v = dailyPick(list.filter((x) => x.isActive !== false && !col[x.id]));
    if (v) {
      try { localStorage.setItem(DAILY_KEY, JSON.stringify({ day: dayKey, id: v.id })); } catch { /* 無視 */ }
      show(v, true);
    } else if (list.length) flash(t.noNewLeft);
  };

  const busy = phase === "shake" || phase === "open";

  const startRoll = (next: VTuber) => {
    clearTenTimers(); setTenStep(null); tenStepRef.current = null;
    setViewFromTen(false);
    try { sessionStorage.removeItem(TEN_KEY); } catch { /* 無視 */ }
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
    // まだ持っていない人だけを引く(全ての抽選で共通のルール)
    const col = loadCollection();
    const fresh = pool.filter((v) => !col[v.id] && v.id !== current?.id);
    if (!fresh.length) { flash(t.noNewLeft); return; }
    startRoll(fresh[Math.floor(Math.random() * fresh.length)]);
  };

  const pickN = (src: VTuber[], n: number) => {
    const arr = [...src];
    const out: VTuber[] = [];
    while (arr.length && out.length < n) out.push(arr.splice(Math.floor(Math.random() * arr.length), 1)[0]);
    return out;
  };

  const clearTenTimers = () => { tenTimers.current.forEach(clearTimeout); tenTimers.current = []; };

  // カプセルを1個開ける(開く動き+ポップ音→ミニカード表示)。自動開封からもタップからも使う
  const openCapsule = (i: number) => {
    if (tenBusyRef.current.has(i)) return;
    tenBusyRef.current.add(i);
    playPop();
    setTenOpening((s) => s.map((x, j) => (j === i ? true : x)));
    const id = setTimeout(() => {
      setTenOpened((s) => s.map((x, j) => (j === i ? true : x)));
      setTenOpening((s) => s.map((x, j) => (j === i ? false : x)));
    }, 380);
    tenTimers.current.push(id);
  };

  // 全部開ける(スキップ): 残りのカプセルを待ち時間なしで全部開く
  const openAllCapsules = () => {
    clearTenTimers();
    ten.forEach((_, i) => tenBusyRef.current.add(i));
    playPop();
    setTenOpening(ten.map(() => false));
    setTenOpened(ten.map(() => true));
    setTenStep(null); tenStepRef.current = null;
  };

  // 10連を1枚ずつ大きく開ける。単発より速いテンポで、カプセル(250ms)→カード(750ms)→次へ。タップでも即進む
  const showTenStep = (res: VTuber[], i: number) => {
    if (i >= res.length) {
      setTenOpened(res.map(() => true));
      setTenStep(null); tenStepRef.current = null;
      return;
    }
    setTenStep(i); tenStepRef.current = i;
    setTenStage("capsule"); tenStageRef.current = "capsule";
    // 次の人の画像は先に読んでおく(表示する画像そのものなので取得は増えない)
    const nx = res[i + 1];
    if (nx?.thumbnail) { const im = new Image(); im.src = nx.thumbnail; }
    clearTenTimers();
    tenTimers.current.push(setTimeout(() => revealTenCard(res, i), 250));
  };
  const revealTenCard = (res: VTuber[], i: number) => {
    if (tenStepRef.current !== i) return;
    playPop(); playReveal();
    setTenStage("card"); tenStageRef.current = "card";
    setTenOpened((s) => s.map((x, j) => (j === i ? true : x)));
    clearTenTimers();
    tenTimers.current.push(setTimeout(() => showTenStep(res, i + 1), 750));
  };
  const advanceTen = () => {
    const i = tenStepRef.current;
    if (i === null) return;
    if (tenStageRef.current === "capsule") revealTenCard(ten, i);
    else showTenStep(ten, i + 1);
  };

  const finishTen = (res: VTuber[]) => {
    playTen();
    setViewFromTen(false);
    setDaily(false);
    setTen(res);
    setPhase("ten");
    window.history.replaceState(null, "", window.location.pathname);
    // 1枚ずつ大きく開けて見せ、開き終わったら一覧になる
    clearTenTimers();
    tenBusyRef.current = new Set();
    setTenOpened(res.map(() => false));
    setTenOpening(res.map(() => false));
    showTenStep(res, 0);
    // 保存と実績チェックは重いので、一覧を描いた後にまとめて回す
    setTimeout(() => {
      addManyToCollection(res);
      grantCheck(list);
    }, 80);
  };

  const rollTen = () => {
    if (busy || !pool.length) return;
    const col = loadCollection();
    const fresh = pool.filter((v) => !col[v.id]);
    if (!fresh.length) { flash(t.noNewLeft); return; }
    finishTen(pickN(fresh, 10));
  };

  // 10連の結果から1人をカードで見るだけ(図鑑には数えない)
  const view = (v: VTuber) => {
    timers.current.forEach(clearTimeout);
    clearTenTimers();
    setTenOpening(ten.map(() => false)); // 開封途中のカプセルは閉じた状態に戻しておく(戻った時に開け直す)
    setViewFromTen(true);
    setDaily(false);
    setCurrent(v);
    setPhase("result");
    window.history.replaceState(null, "", `?id=${v.id}`);
  };

  // 10連の結果に戻る。開封はやり直さず一覧のまま
  const backToTen = () => {
    setViewFromTen(false);
    setCurrent(null);
    setPhase("ten");
    setTenStep(null); tenStepRef.current = null;
    window.history.replaceState(null, "", window.location.pathname);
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
  const allTenOpened = ten.length > 0 && tenOpened.length === ten.length && tenOpened.every(Boolean);

  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-6 pb-6 pt-5">
      <SiteHeader>
        <button onClick={toggleMute} aria-label={muted ? "Sound off" : "Sound on"} title={muted ? "Sound off" : "Sound on"} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#3a3a4c] text-base">
          {muted ? "🔇" : "🔊"}
        </button>
      </SiteHeader>

      {(list.length > 0 || meta) && (
        <div className="mt-3 w-full">
          <p className="text-center text-xs text-[#9a9aae]" style={{ fontFamily: "var(--font-grotesk)" }}>
            {fmt(t.statsTotal, { n: (list.length || meta?.count || 0).toLocaleString(lang) })} ・ YouTube {platCounts.yt.toLocaleString(lang)} ・ Twitch {platCounts.tw.toLocaleString(lang)}
          </p>
        </div>
      )}

      {/* カプセル表示中は背を低くして、キャッチコピーとの間の空白を詰める。結果カード(440px)と10連一覧は従来の高さ */}
      <div className={`relative mt-2 flex w-full items-center justify-center overflow-clip ${showCapsule ? "h-[232px]" : phase === "ten" && tenStep !== null ? "h-[560px]" : phase === "ten" ? "h-[476px]" : "h-[452px]"}`} aria-live="polite">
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

        {phase === "ten" && tenStep !== null && ten[tenStep] && (
          <div className="flex h-full w-full flex-col items-center">
            <p className="h-6 text-sm font-bold text-[#b4b4c6]" style={{ fontFamily: "var(--font-grotesk)" }}>{tenStep + 1} / {ten.length}</p>
            <button onClick={advanceTen} className="flex flex-1 items-center justify-center" aria-label={`${tenStep + 1} / ${ten.length}`}>
              {tenStage === "capsule" ? (
                <span className="relative block h-[200px] w-[176px]">
                  <motion.span className="absolute left-0 top-0 block h-[88px] w-[176px] rounded-t-full border border-cyan-glow bg-cyan-glow/10"
                    animate={float} />
                  <motion.span className="absolute left-0 top-[92px] block h-[78px] w-[176px] rounded-b-full border border-pink-glow bg-pink-glow/10"
                    animate={float} />
                </span>
              ) : (
                <motion.span key={ten[tenStep].id} className="block"
                  initial={{ y: 36, opacity: 0, scale: 0.94 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}>
                  <HoloCard v={ten[tenStep]} />
                </motion.span>
              )}
            </button>
            <button onClick={openAllCapsules} className="mt-1 min-h-[44px] w-full shrink-0 rounded-xl border border-cyan-glow/50 bg-cyan-glow/10 text-sm font-bold">
              {t.openAll}
            </button>
          </div>
        )}

        {phase === "ten" && tenStep === null && (
          <div className="flex h-full w-full flex-col">
            <div className="grid min-h-0 w-full flex-1 grid-cols-2 content-start gap-2 pb-2">
              {ten.map((v, i) => tenOpened[i] ? (
                <button key={v.id} onClick={() => view(v)} className="ten-item flex h-[76px] items-center gap-2 rounded-xl border border-[#3a3a4c] bg-white/5 p-2 text-left">
                  {v.thumbnail && <img src={thumbSm(v.thumbnail)} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />}
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold">{v.name}</span>
                    <span className="block truncate text-[11px] text-[#9a9aae]">{groupLabel(v.group, lang)}{v.platform ? ` ・ ${platformLabel(v.platform)}` : ""}</span>
                  </span>
                </button>
              ) : (
                <button key={v.id} onClick={() => openCapsule(i)} className="flex h-[76px] items-center justify-center rounded-xl border border-[#3a3a4c] bg-white/5">
                  <motion.span
                    className="relative block h-[68px] w-[72px]"
                    initial={{ scale: 0.4, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.06, type: "spring", stiffness: 320, damping: 21 }}
                  >
                    <motion.span
                      className="absolute left-0 top-0 block h-[36px] w-[72px] rounded-t-full border border-cyan-glow bg-cyan-glow/15"
                      animate={tenOpening[i] ? { y: -26, x: -10, rotate: -24, opacity: 0 } : { y: 0, x: 0, rotate: 0, opacity: 1 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    />
                    <motion.span
                      className="absolute left-0 top-[38px] block h-[30px] w-[72px] rounded-b-full border border-pink-glow bg-pink-glow/15"
                      animate={tenOpening[i] ? { y: 14, opacity: 0 } : { y: 0, opacity: 1 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    />
                    {tenOpening[i] && (
                      <motion.span
                        className="absolute left-1 top-[36px] block h-[3px] w-[64px] bg-white shadow-[0_0_24px_10px_rgba(255,255,255,.55)]"
                        initial={{ scaleX: 0, opacity: 1 }}
                        animate={{ scaleX: 1.6, opacity: 0 }}
                        transition={{ duration: 0.35 }}
                      />
                    )}
                  </motion.span>
                </button>
              ))}
            </div>
            {!allTenOpened && (
              <button onClick={openAllCapsules} className="mt-1 min-h-[44px] w-full shrink-0 rounded-xl border border-cyan-glow/50 bg-cyan-glow/10 text-sm font-bold">
                {t.openAll}
              </button>
            )}
          </div>
        )}
      </div>

      <p className="mt-2 h-5 text-sm text-[#b4b4c6]">
        {busy ? t.searching : !pool.length && list.length ? t.noMatch : phase === "result" && daily ? t.dailyLabel : phase === "result" ? t.cardHint : phase === "ten" ? t.tenHint : phase === "idle" ? t.tagline : ""}
      </p>

      <div className="mt-3 flex w-full flex-col gap-2">
        {phase === "result" && current && viewFromTen && ten.length > 0 && (
          <button onClick={backToTen} className="min-h-[50px] rounded-2xl border border-cyan-glow/50 bg-cyan-glow/10 text-base font-bold">
            {t.backToTen}
          </button>
        )}
        {phase === "result" && current && (
          <button onClick={share} className="min-h-[50px] rounded-2xl border border-[#3a3a4c] text-base">
            {t.share}
          </button>
        )}
        <button onClick={roll} disabled={busy || !pool.length} style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,.5), inset 0 -2px 0 rgba(0,0,0,.18), 0 6px 28px rgba(95,242,255,.35)" }}
          className="min-h-[50px] rounded-2xl bg-gradient-to-r from-cyan-glow to-pink-glow text-base font-black text-ink disabled:opacity-50">
          {phase === "result" ? t.rollAgain : t.roll}
        </button>
        <button onClick={rollDaily} disabled={busy || !list.length}
          className="min-h-[50px] rounded-2xl border border-[#3a3a4c] text-base disabled:opacity-50">
          {t.daily}
        </button>
        <button onClick={rollTen} disabled={busy || !pool.length}
          className="min-h-[50px] rounded-2xl border border-cyan-glow/50 bg-cyan-glow/10 text-base font-bold disabled:opacity-50">
          {t.tenPull}
        </button>
        {notice && <p className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 whitespace-pre-line rounded-2xl border border-amber-300/50 bg-[#17130a]/95 px-4 py-3 text-center text-sm font-bold leading-relaxed text-amber-200 shadow-xl" aria-live="polite">{notice}</p>}
        <FilterPanel list={list} value={filters} onChange={changeFilters} count={pool.length} />
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-0">
          <Link prefetch={false} href="/submit" className="flex min-h-[40px] items-center text-sm text-[#9a9aae] underline">
            {t.submitLink}
          </Link>
          <Link prefetch={false} href="/remove" className="flex min-h-[40px] items-center text-xs text-[#9a9aae] underline">{t.removeLink}</Link>
          <Link prefetch={false} href="/correct" className="flex min-h-[40px] items-center text-xs text-[#9a9aae] underline">{t.correctLink}</Link>
          <Link prefetch={false} href="/about" className="flex min-h-[40px] items-center text-xs text-[#9a9aae] underline">{t.aboutLink}</Link>
        </div>
      </div>
      {needPick && list.length > 0 && (
        <LanguagePicker stats={lstats} onDone={(c) => { changeFilters({ ...filters, langs: c }); setNeedPick(false); }} />
      )}
      {noticePending && !needPick && list.length > 0 && (
        <WelcomeNotice onDone={() => { try { localStorage.setItem(NOTICE_KEY, "1"); } catch { /* 無視 */ } setNoticePending(false); }} />
      )}
    </main>
  );
}
