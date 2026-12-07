"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { VTuber } from "@/lib/types";
import { loadCollection, type Collected } from "@/lib/collection";
import { checkAndGrant } from "@/lib/points";
import { allGroupStats } from "@/lib/filter";
import { fmt, groupLabel, langName, platformLabel } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import { useLang } from "@/components/LangProvider";

const PAGE = 120;
type Sort = "recent" | "name" | "subs" | "count";
type Row = { v: VTuber; c?: Collected };

export default function CollectionPage() {
  const { t, lang } = useLang();
  const [list, setList] = useState<VTuber[]>([]);
  const [col, setCol] = useState<Record<string, Collected>>({});
  const [loaded, setLoaded] = useState(false); // 件数はデータが揃ってから出す(読み込み直後の「3/0人」のような不整合を防ぐ)
  const [error, setError] = useState(false);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("recent");
  const [limit, setLimit] = useState(PAGE);
  const [ptsBalance, setPtsBalance] = useState(0);
  const [fLang, setFLang] = useState(""); // "" = すべての国、"__unknown" = 国不明
  const [fGroup, setFGroup] = useState("");
  const [fPlatform, setFPlatform] = useState<string[]>([]);

  useEffect(() => {
    const c = loadCollection();
    setCol(c);
    fetch("/data/vtubers.json")
      .then((r) => r.json())
      .then((d: VTuber[]) => {
        setList(d);
        setPtsBalance(checkAndGrant(d, c).state.balance);
        setLoaded(true);
      })
      .catch(() => { setError(true); setLoaded(true); });
  }, []);

  // 絞り込みの選択肢は、入手済みの人の中から作る(未入手の人は「登録Vを調べる」画面で探す)。言語を選ぶと事務所も連動して絞る
  const baseList = useMemo(() => list.filter((v) => col[v.id]), [list, col]);
  const langOpts = useMemo(() => {
    const m = new Map<string, number>();
    for (const v of baseList) {
      const ls = v.language?.length ? v.language : [""];
      for (const l of ls) m.set(l, (m.get(l) ?? 0) + 1);
    }
    return [...m.entries()].sort((a, b) => (a[0] === "") !== (b[0] === "") ? (a[0] === "" ? 1 : -1) : b[1] - a[1]);
  }, [baseList]);
  const groupOpts = useMemo(() => {
    const sub = fLang === "__unknown" ? baseList.filter((v) => !v.language?.length)
      : fLang ? baseList.filter((v) => v.language?.includes(fLang)) : baseList;
    return allGroupStats(sub);
  }, [baseList, fLang]);

  const rows = useMemo<Row[]>(() => {
    const query = q.trim().toLowerCase();
    let rs: Row[] = list
      .filter((v) => col[v.id])
      .map((v) => ({ v, c: col[v.id] }));
    if (fLang === "__unknown") rs = rs.filter(({ v }) => !v.language?.length);
    else if (fLang) rs = rs.filter(({ v }) => v.language?.includes(fLang));
    if (fGroup) rs = rs.filter(({ v }) => v.group === fGroup);
    if (fPlatform.length) rs = rs.filter(({ v }) => fPlatform.includes(v.platform ?? "youtube"));
    if (query) rs = rs.filter(({ v }) => v.name.toLowerCase().includes(query) || (v.nameEn ?? "").toLowerCase().includes(query));
    const by: Record<Sort, (a: Row, b: Row) => number> = {
      recent: (a, b) => (b.c?.lastAt ?? "").localeCompare(a.c?.lastAt ?? ""),
      name: (a, b) => a.v.name.localeCompare(b.v.name, "ja"),
      subs: (a, b) => (b.v.subscriberCount ?? -1) - (a.v.subscriberCount ?? -1),
      count: (a, b) => (b.c?.count ?? 0) - (a.c?.count ?? 0),
    };
    return rs.sort(by[sort]);
  }, [list, col, q, sort, fLang, fGroup, fPlatform]);

  const got = Object.keys(col).length;
  const pct = list.length ? Math.floor((got / list.length) * 1000) / 10 : 0;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-12 md:max-w-3xl lg:max-w-5xl">
      <SiteHeader />
      <Link href="/" className="mt-4 inline-block min-h-[44px] py-2 text-sm text-[#9a9aae] underline">← {t.zukanBack}</Link>

      {loaded && !error && (
        <>
          <h1 className="mt-6 text-xl font-black">{fmt(t.zukanTitle, { x: got, y: list.length })}</h1>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#262634]">
            <div className="h-full bg-gradient-to-r from-cyan-glow to-pink-glow" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-[#9a9aae]">{pct}%</p>
        </>
      )}

      <Link href="/goals" className="mt-4 flex min-h-[44px] items-center justify-between rounded-xl border border-[#2c2c3e] bg-white/5 px-4 text-sm">
        <span>{t.goalsLink}</span>
        <span className="font-black text-white">{fmt(t.pts, { n: ptsBalance })}</span>
      </Link>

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
          className="min-h-[44px] w-full min-w-0 flex-1 rounded-xl border border-[#3a3a4c] bg-[#10101a] px-3 text-sm"
        >
          <option value="recent">{t.zukanSortRecent}</option>
          <option value="name">{t.zukanSortName}</option>
          <option value="subs">{t.zukanSortSubs}</option>
          <option value="count">{t.zukanSortCount}</option>
        </select>
      </div>
      <div className="mt-3 flex items-center gap-3">
        <select
          value={fLang}
          onChange={(e) => { setFLang(e.target.value); setFGroup(""); setLimit(PAGE); }}
          className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#3a3a4c] bg-[#10101a] px-3 text-sm"
        >
          <option value="">{t.langAll}</option>
          {langOpts.map(([c, n]) => (
            <option key={c || "__unknown"} value={c === "" ? "__unknown" : c}>{c ? langName(c, lang) : t.langUnknown} ({n})</option>
          ))}
        </select>
        <select
          value={fGroup}
          onChange={(e) => { setFGroup(e.target.value); setLimit(PAGE); }}
          className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-[#3a3a4c] bg-[#10101a] px-3 text-sm"
        >
          <option value="">{t.allGroups}</option>
          {groupOpts.map(([g, n]) => (
            <option key={g} value={g}>{groupLabel(g, lang)} ({n})</option>
          ))}
        </select>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <span className="text-sm text-[#9a9aae]">{t.platform}</span>
        {[["youtube", "YouTube"], ["twitch", "Twitch"]].map(([x, label]) => (
          <label key={x} className="flex min-h-[36px] cursor-pointer items-center gap-1.5 text-sm">
            <input type="checkbox" checked={fPlatform.includes(x)} onChange={() => { setFPlatform((cur) => (cur.includes(x) ? cur.filter((y) => y !== x) : [...cur, x])); setLimit(PAGE); }} className="h-5 w-5" />
            {label}
          </label>
        ))}
      </div>

      {error && <p className="mt-6 text-sm text-[#b4b4c6]">{t.loadError}</p>}
      {!error && list.length > 0 && got === 0 && (
        <p className="mt-6 text-sm leading-6 text-[#b4b4c6]">{t.zukanEmpty}</p>
      )}

      <div className="mt-5 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
        {rows.slice(0, limit).map(({ v, c }) => (
          <Link
            key={v.id}
            href={`/?id=${v.id}`}
            className="overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#10101a]"
          >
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
                {v.language?.length ? v.language.map((l) => langName(l, lang)).join(" / ") : t.langUnknown}
                {v.subscriberCount != null ? ` / ${v.subscriberCount.toLocaleString(lang)}` : ""}
              </p>
              <p className="mt-0.5 text-[10px] text-cyan-glow">{c ? fmt(t.drawnCount, { n: c.count }) : ""}</p>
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
