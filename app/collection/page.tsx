"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { VTuber } from "@/lib/types";
import { loadCollection, type Collected } from "@/lib/collection";
import { checkAndGrant, type Goal } from "@/lib/points";
import { countryLabel, fmt, groupLabel } from "@/lib/i18n";
import { LangSwitch, useLang } from "@/components/LangProvider";

const PAGE = 120;
type Sort = "recent" | "name" | "subs" | "count";
type Row = { v: VTuber; c?: Collected };

export default function CollectionPage() {
  const { t, lang } = useLang();
  const [list, setList] = useState<VTuber[]>([]);
  const [col, setCol] = useState<Record<string, Collected>>({});
  const [error, setError] = useState(false);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("recent");
  const [showMissing, setShowMissing] = useState(false);
  const [limit, setLimit] = useState(PAGE);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [ptsBalance, setPtsBalance] = useState(0);

  useEffect(() => {
    const c = loadCollection();
    setCol(c);
    fetch("/data/vtubers.json")
      .then((r) => r.json())
      .then((d: VTuber[]) => {
        setList(d);
        const { state, goals: gs } = checkAndGrant(d, c);
        setPtsBalance(state.balance);
        // 未達成(進み具合の大きい順)を先に、達成済みを後ろに並べる
        setGoals([...gs].sort((a, b) => Number(a.done) - Number(b.done) || (b.now / b.target) - (a.now / a.target)));
      })
      .catch(() => setError(true));
  }, []);

  const goalText = (g: Goal) =>
    g.kind === "total" ? fmt(t.goalTotal, { n: g.target })
    : g.kind === "dup" ? fmt(t.goalDup, { n: g.target })
    : g.kind === "groupHalf" ? fmt(t.goalGroupHalf, { group: groupLabel(g.label.group, lang) })
    : g.kind === "groupAll" ? fmt(t.goalGroupAll, { group: groupLabel(g.label.group, lang) })
    : fmt(t.goalCountry, { country: countryLabel(g.label.country ?? "", lang, t.countryUnknown), n: g.target });

  const rows = useMemo<Row[]>(() => {
    const query = q.trim().toLowerCase();
    let rs: Row[] = list
      .filter((v) => showMissing || col[v.id])
      .map((v) => ({ v, c: col[v.id] }));
    if (query) rs = rs.filter(({ v }) => v.name.toLowerCase().includes(query) || (v.nameEn ?? "").toLowerCase().includes(query));
    const by: Record<Sort, (a: Row, b: Row) => number> = {
      recent: (a, b) => (b.c?.lastAt ?? "").localeCompare(a.c?.lastAt ?? ""),
      name: (a, b) => a.v.name.localeCompare(b.v.name, "ja"),
      subs: (a, b) => (b.v.subscriberCount ?? -1) - (a.v.subscriberCount ?? -1),
      count: (a, b) => (b.c?.count ?? 0) - (a.c?.count ?? 0),
    };
    // 入手済みを先に並べ、その中で選んだ順序にする
    return rs.sort((a, b) => Number(!!b.c) - Number(!!a.c) || by[sort](a, b));
  }, [list, col, q, sort, showMissing]);

  const got = Object.keys(col).length;
  const pct = list.length ? Math.floor((got / list.length) * 1000) / 10 : 0;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-12">
      <div className="flex w-full items-center justify-between">
        <p className="text-xs tracking-[.3em] text-[#9a9aae]" style={{ fontFamily: "var(--font-grotesk)" }}>
          VTUBER GACHA
        </p>
        <LangSwitch />
      </div>

      <h1 className="mt-6 text-xl font-black">{fmt(t.zukanTitle, { x: got, y: list.length })}</h1>
      <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#262634]">
        <div className="h-full bg-gradient-to-r from-cyan-glow to-pink-glow" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1.5 text-xs text-[#9a9aae]">{pct}%</p>

      {goals.length > 0 && (
        <section className="mt-6">
          <div className="flex items-baseline justify-between">
            <h2 className="text-base font-black">{t.goalsTitle}</h2>
            <p className="text-sm text-[#b4b4c6]">{t.ptsLabel}: <span className="font-black text-white">{fmt(t.pts, { n: ptsBalance })}</span></p>
          </div>
          <ul className="mt-3 space-y-2">
            {goals.map((g) => (
              <li key={g.id} className="rounded-xl border border-[#2c2c3e] bg-white/5 px-3 py-2">
                <div className="flex items-center justify-between gap-2 text-sm">
                  <span className={g.done ? "font-bold text-amber-300" : ""}>{g.done ? "✓ " : ""}{goalText(g)}</span>
                  <span className="shrink-0 text-xs text-[#9a9aae]">{g.now}/{g.target} ・ +{g.points}pt</span>
                </div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded bg-white/10">
                  <div className="h-full bg-gradient-to-r from-cyan-glow to-pink-glow" style={{ width: `${Math.min(100, (g.now / g.target) * 100)}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }}
        placeholder={t.zukanSearch}
        className="mt-4 min-h-[48px] w-full rounded-2xl border border-[#3a3a4c] bg-transparent px-4 text-base outline-none"
      />
      <div className="mt-3 flex items-center gap-3">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="min-h-[44px] flex-1 rounded-xl border border-[#3a3a4c] bg-[#10101a] px-3 text-sm"
        >
          <option value="recent">{t.zukanSortRecent}</option>
          <option value="name">{t.zukanSortName}</option>
          <option value="subs">{t.zukanSortSubs}</option>
          <option value="count">{t.zukanSortCount}</option>
        </select>
        <label className="flex min-h-[44px] cursor-pointer items-center gap-2 text-sm">
          <input type="checkbox" checked={showMissing} onChange={(e) => { setShowMissing(e.target.checked); setLimit(PAGE); }} className="h-5 w-5" />
          {t.zukanShowMissing}
        </label>
      </div>

      {error && <p className="mt-6 text-sm text-[#b4b4c6]">{t.loadError}</p>}
      {!error && list.length > 0 && got === 0 && !showMissing && (
        <p className="mt-6 text-sm leading-6 text-[#b4b4c6]">{t.zukanEmpty}</p>
      )}

      <div className="mt-5 grid grid-cols-3 gap-2.5">
        {rows.slice(0, limit).map(({ v, c }) => (
          <Link
            key={v.id}
            href={`/?id=${v.id}`}
            className={`overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#10101a] ${c ? "" : "opacity-60"}`}
          >
            <div className="flex aspect-square items-center justify-center overflow-hidden bg-[#1b1b28]">
              {v.thumbnail ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={v.thumbnail} alt={v.name} referrerPolicy="no-referrer" loading="lazy" className={`h-full w-full object-cover ${c ? "" : "grayscale"}`} />
              ) : (
                <span className="px-2 text-center text-[10px] text-[#5a5a6e]">{v.name}</span>
              )}
            </div>
            <div className="p-2">
              <p className="line-clamp-2 break-words text-xs font-bold leading-tight">{v.name}</p>
              <p className="mt-1 truncate text-[10px] text-[#9a9aae]">{groupLabel(v.group, lang)}</p>
              <p className="truncate text-[10px] text-[#9a9aae]">
                {v.country ? countryLabel(v.country, lang, t.countryUnknown) : t.countryUnknown}
                {v.subscriberCount != null ? ` / ${v.subscriberCount.toLocaleString(lang)}` : ""}
              </p>
              <p className="mt-0.5 text-[10px] text-cyan-glow">{c ? fmt(t.drawnCount, { n: c.count }) : t.zukanMissing}</p>
            </div>
          </Link>
        ))}
      </div>

      {rows.length > limit && (
        <button onClick={() => setLimit((n) => n + PAGE)} className="mt-4 min-h-[54px] rounded-2xl border border-[#3a3a4c] text-base">
          {t.showMore} ({rows.length - limit})
        </button>
      )}

      <Link href="/" className="mt-6 flex min-h-[54px] items-center justify-center rounded-2xl bg-white text-base font-black text-ink">
        {t.zukanBack}
      </Link>
      <Link href="/submit" className="mt-3 flex min-h-[44px] items-center justify-center text-sm text-[#9a9aae] underline">
        {t.submitLink}
      </Link>
      <Link href="/vtubers" className="mt-1 flex min-h-[44px] items-center justify-center text-sm text-[#9a9aae] underline">
        {t.dbLink}
      </Link>
    </main>
  );
}
