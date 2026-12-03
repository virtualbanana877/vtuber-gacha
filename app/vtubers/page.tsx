"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { VTuber } from "@/lib/types";
import { countryLabel, fmt, groupLabel, platformLabel } from "@/lib/i18n";
import { allGroupStats } from "@/lib/filter";
import { motion } from "framer-motion";
import HoloCard from "@/components/HoloCard";
import { addToCollection, loadCollection, type Collected } from "@/lib/collection";
import { checkAndGrant, loadPoints, spend, COST_TARGET } from "@/lib/points";
import { playReveal } from "@/lib/sound";
import { LangSwitch, useLang } from "@/components/LangProvider";

const PAGE = 120;
type Sort = "name" | "subs";

// アプリに登録されている全Vtuberを名前で探すページ(図鑑=自分の端末の引いた記録、とは別物)
export default function VtubersPage() {
  const { t, lang } = useLang();
  const [list, setList] = useState<VTuber[]>([]);
  const [error, setError] = useState(false);
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("");
  const [group, setGroup] = useState("");
  const [pf, setPf] = useState<string[]>([]);
  const [sort, setSort] = useState<Sort>("subs");
  const [limit, setLimit] = useState(PAGE);
  const [pts, setPts] = useState(0);
  const [col, setCol] = useState<Record<string, Collected>>({});
  const [drawn, setDrawn] = useState<VTuber | null>(null);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setPts(loadPoints().balance);
    setCol(loadCollection());
    fetch("/data/vtubers.json")
      .then((r) => r.json())
      .then((d: VTuber[]) => setList(d))
      .catch(() => setError(true));
  }, []);

  const countries = useMemo(() => {
    const m = new Map<string, number>();
    for (const v of list) if (v.country) m.set(v.country, (m.get(v.country) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [list]);

  // 事務所の選択肢は、選んだ国の中にあるものだけに絞る(ガチャの絞り込みと同じ連動)
  const groups = useMemo(() => {
    const sub = country ? list.filter((v) => v.country === country) : list;
    return allGroupStats(sub);
  }, [list, country]);

  const rows = useMemo(() => {
    const query = q.trim().toLowerCase();
    let rs = list;
    if (country) rs = rs.filter((v) => v.country === country);
    if (group) rs = rs.filter((v) => v.group === group);
    if (pf.length) rs = rs.filter((v) => pf.includes(v.platform ?? "youtube"));
    if (query) rs = rs.filter((v) =>
      v.name.toLowerCase().includes(query) ||
      (v.nameEn ?? "").toLowerCase().includes(query) ||
      (v.nameJp ?? "").toLowerCase().includes(query));
    return [...rs].sort((a, b) =>
      sort === "name" ? a.name.localeCompare(b.name, "ja") : (b.subscriberCount ?? -1) - (a.subscriberCount ?? -1));
  }, [list, q, country, group, pf, sort]);

  // ポイントを払って、このVを指名して引く
  const drawTarget = (v: VTuber) => {
    const after = spend(COST_TARGET);
    if (!after) { setNotice(t.notEnoughPts); return; }
    setNotice("");
    setPts(after.balance);
    playReveal();
    setDrawn(v);
    // 保存と実績チェックは、カードを描いた後に回す(トップのガチャと同じ)
    setTimeout(() => {
      addToCollection(v);
      const c2 = loadCollection();
      setCol(c2);
      if (list.length) setPts(checkAndGrant(list, c2).state.balance);
    }, 80);
  };

  const togglePf = (x: string) => { setPf((cur) => (cur.includes(x) ? cur.filter((y) => y !== x) : [...cur, x])); setLimit(PAGE); };

  const searching = q.trim() !== "" || country !== "" || group !== "" || pf.length > 0;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-12">
      <div className="flex w-full items-center justify-between">
        <Link href="/" className="logo-grad text-xs font-bold tracking-[.3em]" style={{ fontFamily: "var(--font-grotesk)" }}>
          V GACHA
        </Link>
        <LangSwitch />
      </div>
      <Link href="/" className="mt-4 inline-block min-h-[44px] py-2 text-sm text-[#9a9aae] underline">← {t.zukanBack}</Link>

      <h1 className="mt-6 text-xl font-black">{t.dbTitle}</h1>
      <p className="mt-3 text-sm leading-6 text-[#b4b4c6]">{t.dbDesc}</p>
      {list.length > 0 && <p className="mt-2 text-sm text-[#9a9aae]">{fmt(t.dbCount, { n: list.length.toLocaleString(lang) })}</p>}
      <p className="mt-1 text-sm text-[#9a9aae]">{t.ptsLabel}: <span className="font-black text-white">{fmt(t.pts, { n: pts })}</span></p>
      {notice && <p className="mt-2 text-sm font-bold text-amber-300" aria-live="polite">{notice}</p>}

      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }}
        placeholder={t.zukanSearch}
        className="mt-4 min-h-[48px] w-full rounded-2xl border border-[#3a3a4c] bg-transparent px-4 text-base outline-none"
      />
      <div className="mt-3 flex items-center gap-3">
        <select
          value={country}
          onChange={(e) => { setCountry(e.target.value); setGroup(""); setLimit(PAGE); }}
          className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#3a3a4c] bg-[#10101a] px-3 text-sm"
        >
          <option value="">{t.dbAllCountries}</option>
          {countries.map(([c, n]) => (
            <option key={c} value={c}>{countryLabel(c, lang, t.countryUnknown)} ({n})</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#3a3a4c] bg-[#10101a] px-3 text-sm"
        >
          <option value="subs">{t.zukanSortSubs}</option>
          <option value="name">{t.zukanSortName}</option>
        </select>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <select
          value={group}
          onChange={(e) => { setGroup(e.target.value); setLimit(PAGE); }}
          className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#3a3a4c] bg-[#10101a] px-3 text-sm"
        >
          <option value="">{t.allGroups}</option>
          {groups.map(([g, n]) => (
            <option key={g} value={g}>{groupLabel(g, lang)} ({n})</option>
          ))}
        </select>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="text-sm text-[#9a9aae]">{t.platform}</span>
        {[["youtube", "YouTube"], ["twitch", "Twitch"]].map(([x, label]) => (
          <label key={x} className="flex min-h-[36px] cursor-pointer items-center gap-1.5 text-sm">
            <input type="checkbox" checked={pf.includes(x)} onChange={() => togglePf(x)} className="h-5 w-5" />
            {label}
          </label>
        ))}
      </div>

      {error && <p className="mt-6 text-sm text-[#b4b4c6]">{t.loadError}</p>}
      {!error && searching && (
        <p className="mt-4 text-sm text-[#9a9aae]">{fmt(t.dbFound, { n: rows.length.toLocaleString(lang) })}</p>
      )}
      {!error && searching && rows.length === 0 && (
        <div className="mt-4 rounded-2xl border border-[#2a2a38] px-4 py-3">
          <p className="text-sm leading-6 text-[#b4b4c6]">{t.dbNotFound}</p>
          <Link href="/submit" className="mt-1 inline-block min-h-[44px] py-2 text-sm text-cyan-glow underline">
            {t.submitLink}
          </Link>
        </div>
      )}

      <div className="mt-5 grid grid-cols-3 gap-2.5">
        {rows.slice(0, limit).map((v) => (
          <div key={v.id} className="flex flex-col overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#10101a]">
            <Link href={`/?id=${v.id}`} className="block">
              <div className="flex aspect-square items-center justify-center overflow-hidden bg-[#1b1b28]">
                {v.thumbnail ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={v.thumbnail} alt={v.name} referrerPolicy="no-referrer" loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <span className="px-2 text-center text-[10px] text-[#5a5a6e]">{v.name}</span>
                )}
              </div>
              <div className="p-2">
                <p className="line-clamp-2 break-words text-xs font-bold leading-tight">{v.name}</p>
                <p className="mt-1 truncate text-[10px] text-[#9a9aae]">{groupLabel(v.group, lang)}{v.platform ? ` ・ ${platformLabel(v.platform)}` : ""}</p>
                <p className="truncate text-[10px] text-[#9a9aae]">
                  {v.country ? countryLabel(v.country, lang, t.countryUnknown) : t.countryUnknown}
                  {v.subscriberCount != null ? ` / ${v.subscriberCount.toLocaleString(lang)}` : ""}
                </p>
                {col[v.id] && <p className="mt-0.5 text-[10px] text-cyan-glow">{fmt(t.drawnCount, { n: col[v.id].count })}</p>}
              </div>
            </Link>
            <button onClick={() => drawTarget(v)} className="mt-auto min-h-[40px] border-t border-amber-300/40 px-1 text-[11px] font-bold text-amber-200">
              {fmt(t.dbDraw, { n: COST_TARGET })}
            </button>
          </div>
        ))}
      </div>

      {rows.length > limit && (
        <button onClick={() => setLimit((n) => n + PAGE)} className="mt-4 min-h-[54px] rounded-2xl border border-[#3a3a4c] text-base">
          {t.showMore} ({rows.length - limit})
        </button>
      )}

      {drawn && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-black/75 p-6" onClick={() => setDrawn(null)}>
          <motion.div initial={{ y: 36, opacity: 0, scale: 0.94 }} animate={{ y: 0, opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 320, damping: 26 }} onClick={(e) => e.stopPropagation()}>
            <HoloCard v={drawn} />
          </motion.div>
          <p className="text-sm font-bold text-amber-300">{t.dbDrawn}</p>
          <button onClick={() => setDrawn(null)} className="min-h-[48px] rounded-2xl border border-[#3a3a4c] bg-[#10101a] px-8 text-base">{t.dbClose}</button>
        </div>
      )}

      <Link href="/" className="mt-6 flex min-h-[54px] items-center justify-center rounded-2xl bg-white text-base font-black text-ink">
        {t.zukanBack}
      </Link>
      <Link href="/submit" className="mt-3 flex min-h-[44px] items-center justify-center text-sm text-[#9a9aae] underline">
        {t.submitLink}
      </Link>
    </main>
  );
}
