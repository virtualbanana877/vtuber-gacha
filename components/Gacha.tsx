"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import type { VTuber } from "@/lib/types";
import { dailyPick } from "@/lib/gacha";
import { DEFAULT_FILTERS, countryStats, filterList, type Filters } from "@/lib/filter";
import { fmt } from "@/lib/i18n";
import FilterPanel from "./Filters";
import HoloCard from "./HoloCard";
import CountryPicker from "./CountryPicker";
import { LangSwitch, useLang } from "./LangProvider";

const HISTORY_KEY = "vg-history";
const COUNTRY_KEY = "vg-countries";
type Phase = "idle" | "shake" | "open" | "result";

const float = { y: [0, -6, 0], transition: { repeat: Infinity, duration: 3, ease: "easeInOut" } };
const shake = { rotate: [-7, 7, -7, 7, -3, 0], transition: { duration: 1.2 } };

export default function Gacha({ initialId }: { initialId?: string }) {
  const { t } = useLang();
  const [needPick, setNeedPick] = useState(false);
  const [list, setList] = useState<VTuber[]>([]);
  const [error, setError] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [current, setCurrent] = useState<VTuber | null>(null);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [daily, setDaily] = useState(false);
  const [history, setHistory] = useState<{ id: string; name: string }[]>([]);
  const pool = useMemo(() => filterList(list, filters), [list, filters]);
  const cstats = useMemo(() => countryStats(list), [list]);

  // 選んだ国は端末に保存して、次回からの初期値にする
  const changeFilters = (f: Filters) => {
    setFilters(f);
    try { localStorage.setItem(COUNTRY_KEY, JSON.stringify(f.countries)); } catch { /* 無視 */ }
  };
  useEffect(() => {
    let stored: string[] | null = null;
    try {
      const s = localStorage.getItem(COUNTRY_KEY);
      const parsed = s ? JSON.parse(s) : null;
      if (Array.isArray(parsed)) stored = parsed;
    } catch { /* 無視 */ }
    if (stored) { const st = stored; setFilters((f) => ({ ...f, countries: st })); }
    else if (!initialId) setNeedPick(true); // シェアされたURLから来た人には、最初に聞かない
  }, [initialId]);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    try { setHistory(JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]")); } catch { /* 保存できない環境は無視 */ }
  }, []);

  const remember = (v: VTuber) =>
    setHistory((h) => {
      const next = [{ id: v.id, name: v.name }, ...h.filter((x) => x.id !== v.id)].slice(0, 20);
      try { localStorage.setItem(HISTORY_KEY, JSON.stringify(next)); } catch { /* 無視 */ }
      return next;
    });

  const show = (v: VTuber, isDaily = false) => {
    timers.current.forEach(clearTimeout);
    setDaily(isDaily);
    setCurrent(v);
    setPhase("result");
    remember(v);
    window.history.replaceState(null, "", `?id=${v.id}`);
  };

  useEffect(() => {
    fetch("/data/vtubers.json")
      .then((r) => r.json())
      .then((d: VTuber[]) => {
        setList(d);
        const hit = initialId ? d.find((v) => v.id === initialId) : undefined;
        if (hit) { setCurrent(hit); setPhase("result"); }
      })
      .catch(() => setError(true));
    return () => timers.current.forEach(clearTimeout);
  }, [initialId]);

  const busy = phase === "shake" || phase === "open";

  const roll = () => {
    if (!pool.length || busy) return;
    const others = pool.filter((v) => v.id !== current?.id);
    const cand = others.length ? others : pool;
    const next = cand[Math.floor(Math.random() * cand.length)];
    setDaily(false);
    setCurrent(null);
    setPhase("shake");
    timers.current = [
      setTimeout(() => { setCurrent(next); setPhase("open"); }, 1200),
      setTimeout(() => {
        setPhase("result");
        remember(next);
        window.history.replaceState(null, "", `?id=${next.id}`);
      }, 2100),
    ];
  };

  const share = () => {
    if (!current) return;
    const text = fmt(daily ? t.shareDaily : t.shareRoll, { name: current.name });
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`,
      "_blank", "noopener"
    );
  };

  const showCapsule = phase !== "result";

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center px-6 pb-8 pt-12">
      <div className="flex w-full items-center justify-between">
        <p className="text-xs tracking-[.3em] text-[#9a9aae]" style={{ fontFamily: "var(--font-grotesk)" }}>
          VTUBER GACHA
        </p>
        <LangSwitch />
      </div>

      <div className="relative mt-6 flex h-[470px] w-full items-center justify-center" aria-live="polite">
        {error && <p className="text-sm text-[#b4b4c6]">{t.loadError}</p>}

        {showCapsule && !error && (
          <div className="relative h-[200px] w-[176px]">
            <motion.div
              className="absolute left-0 top-0 h-[88px] w-[176px] rounded-t-full border border-cyan-glow bg-cyan-glow/10"
              animate={phase === "idle" ? float : phase === "shake" ? shake : { y: -120, x: -50, rotate: -26, opacity: 0, transition: { duration: 0.8 } }}
            />
            <motion.div
              className="absolute left-0 top-[92px] h-[78px] w-[176px] rounded-b-full border border-pink-glow bg-pink-glow/10"
              animate={phase === "idle" ? float : phase === "shake" ? shake : { y: 30, opacity: 0, transition: { duration: 0.8, delay: 0.15 } }}
            />
            {phase === "open" && (
              <>
                <motion.div className="absolute left-3 top-[88px] h-[3px] w-[152px] bg-white shadow-[0_0_40px_16px_rgba(255,255,255,.6)]"
                  initial={{ scaleX: 0, opacity: 1 }} animate={{ scaleX: 1.8, opacity: 0 }} transition={{ duration: 0.9 }} />
                {Array.from({ length: 14 }).map((_, i) => (
                  <motion.span key={i} className="absolute left-1/2 top-[90px] h-1.5 w-1.5 rounded-full bg-cyan-glow"
                    initial={{ x: 0, y: 0, opacity: 1 }}
                    animate={{ x: Math.cos((i / 14) * Math.PI * 2) * 130, y: Math.sin((i / 14) * Math.PI * 2) * 130, opacity: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }} />
                ))}
              </>
            )}
          </div>
        )}

        {phase === "result" && current && (
          <motion.div
            initial={{ y: 90, opacity: 0, scale: 0.8 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          >
            <HoloCard v={current} />
          </motion.div>
        )}
      </div>

      <p className="mt-2 h-5 text-sm text-[#b4b4c6]">
        {busy ? t.searching : !pool.length && list.length ? t.noMatch : phase === "result" && daily ? t.dailyLabel : phase === "idle" ? t.tagline : ""}
      </p>

      <div className="mt-auto flex w-full flex-col gap-2.5 pt-6">
        {phase === "result" && current && (
          <>
            <a href={current.channelUrl} target="_blank" rel="noopener noreferrer"
              className="flex min-h-[54px] items-center justify-center rounded-2xl bg-white text-base font-black text-ink">
              {t.watch}
            </a>
            <button onClick={share} className="min-h-[54px] rounded-2xl border border-[#3a3a4c] text-base">
              {t.share}
            </button>
          </>
        )}
        <button onClick={roll} disabled={busy || !pool.length}
          className="min-h-[54px] rounded-2xl bg-gradient-to-r from-cyan-glow to-pink-glow text-base font-black text-ink disabled:opacity-50">
          {phase === "result" ? t.rollAgain : t.roll}
        </button>
        <button onClick={() => { const v = dailyPick(list); if (v && !busy) show(v, true); }} disabled={busy || !list.length}
          className="min-h-[54px] rounded-2xl border border-[#3a3a4c] text-base disabled:opacity-50">
          {t.daily}
        </button>
        <FilterPanel list={list} value={filters} onChange={changeFilters} count={pool.length} />
        {history.length > 0 && (
          <details className="rounded-2xl border border-[#2a2a38] px-4 py-3">
            <summary className="min-h-[28px] cursor-pointer text-sm">{fmt(t.historyTitle, { n: history.length })}</summary>
            <ul className="mt-2 grid">
              {history.map((h) => (
                <li key={h.id}>
                  <button className="min-h-[44px] w-full text-left text-sm" onClick={() => { const v = list.find((x) => x.id === h.id); if (v && !busy) show(v); }}>
                    {h.name}
                  </button>
                </li>
              ))}
            </ul>
          </details>
        )}
        <p className="pt-2 text-center text-xs text-[#9a9aae]">
          {t.unofficial} <Link href="/about" className="underline">{t.aboutLink}</Link>
        </p>
      </div>
      {needPick && list.length > 0 && (
        <CountryPicker stats={cstats} onDone={(c) => { changeFilters({ ...filters, countries: c }); setNeedPick(false); }} />
      )}
    </main>
  );
}
