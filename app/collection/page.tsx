"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { VTuber } from "@/lib/types";
import { initCollection, loadCollection, type Collected } from "@/lib/collection";
import { loadDecks, storeDecks, DECK_MAX, type Deck } from "@/lib/decks";
import { fetchData } from "@/lib/data";
import { checkAchievements } from "@/lib/points";
import { exportBackup, importBackup } from "@/lib/backup";
import { allGroupStats } from "@/lib/filter";
import { fmt, groupLabel, langName, platformLabel } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import { useLang } from "@/components/LangProvider";

const PAGE = 120;
type Sort = "recent" | "name" | "subs";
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
  const [fLang, setFLang] = useState(""); // "" = すべての国、"__unknown" = 国不明
  const [fGroup, setFGroup] = useState("");
  const [fPlatform, setFPlatform] = useState<string[]>([]);
  const [decks, setDecks] = useState<Deck[]>([]);
  const [editing, setEditing] = useState(false);
  const [sel, setSel] = useState<string[]>([]);
  const [deckName, setDeckName] = useState("");
  const [backupMsg, setBackupMsg] = useState("");
  const backupInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const c = loadCollection();
    setCol(c);
    initCollection().then((cc) => setCol({ ...cc }));
    setDecks(loadDecks());
    fetchData<VTuber[]>("vtubers.json")
      .then((d: VTuber[]) => {
        setList(d);
        checkAchievements(d, c);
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
    };
    return rs.sort(by[sort]);
  }, [list, col, q, sort, fLang, fGroup, fPlatform]);

  const byId = useMemo(() => new Map(list.map((v) => [v.id, v])), [list]);
  const toggleSel = (id: string) =>
    setSel((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= DECK_MAX ? cur : [...cur, id]));
  const autoDeck = (mode: "group" | "lang") => {
    const counts = new Map<string, VTuber[]>();
    for (const v of baseList) {
      const key = mode === "group" ? (v.group && v.group !== "Independent" ? v.group : "") : (v.language?.[0] ?? "");
      if (!key) continue;
      counts.set(key, [...(counts.get(key) ?? []), v]);
    }
    const best = [...counts.entries()].sort((a, b) => b[1].length - a[1].length)[0];
    if (!best) return;
    const members = [...best[1]].sort((a, b) => (b.subscriberCount ?? -1) - (a.subscriberCount ?? -1)).slice(0, DECK_MAX);
    setSel(members.map((v) => v.id));
    if (!deckName.trim()) setDeckName(mode === "group" ? groupLabel(best[0], lang) : langName(best[0], lang));
  };
  const saveDeck = () => {
    if (sel.length < 2) return;
    const d: Deck = { id: `d${Date.now()}`, name: deckName.trim() || `${t.deckTitle} ${decks.length + 1}`, members: [...sel], createdAt: new Date().toISOString() };
    const next = [d, ...decks];
    setDecks(next); storeDecks(next);
    setEditing(false); setSel([]); setDeckName("");
  };
  const removeDeck = (id: string) => { const next = decks.filter((d) => d.id !== id); setDecks(next); storeDecks(next); };
  const HASHTAG: Record<string, string> = { ja: "#運命のVガチャ", en: "#DestinyVGacha", ko: "#운명의V가챠", zh: "#命運V扭蛋" };
  const shareDeck = (d: Deck) => {
    // 共有先はデッキページ。メンバー名はog画像(カード画像)に全員載るので、本文には入れない
    // (12人分の名前を入れるとXの文字数上限を超えてしまうため)
    const url = `${window.location.origin}/deck?m=${d.members.join(",")}&n=${encodeURIComponent(d.name)}`;
    const text = `【${d.name}】\n${HASHTAG[lang] ?? HASHTAG.ja}\n${url}`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  const got = Object.keys(col).length;
  const pct = list.length ? Math.floor((got / list.length) * 1000) / 10 : 0;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-12 md:max-w-3xl lg:max-w-5xl">
      <SiteHeader />
      <Link prefetch={false} href="/" className="mt-4 inline-block min-h-[44px] py-2 text-sm text-[#9a9aae] underline">← {t.zukanBack}</Link>

      {loaded && !error && (
        <>
          <h1 className="mt-6 text-xl font-black">{fmt(t.zukanTitle, { x: got, y: list.length })}</h1>
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#262634]">
            <div className="h-full bg-gradient-to-r from-cyan-glow to-pink-glow" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-[#9a9aae]">{pct}%</p>
        </>
      )}

      <Link prefetch={false} href="/goals" className="mt-4 flex min-h-[44px] items-center rounded-xl border border-[#2c2c3e] bg-white/5 px-4 text-sm">
        <span>{t.goalsLink}</span>
      </Link>

      {loaded && !error && got > 0 && (
        <section className="mt-4 rounded-2xl border border-[#2c2c3e] bg-white/5 p-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-base font-black">{t.deckTitle}</h2>
            {!editing && (
              <button onClick={() => { setEditing(true); setSel([]); setDeckName(""); }} className="min-h-[40px] shrink-0 rounded-xl border border-cyan-glow/50 bg-cyan-glow/10 px-3 text-sm font-bold">
                {t.deckCreate}
              </button>
            )}
          </div>
          {editing ? (
            <div className="mt-3">
              <input value={deckName} onChange={(e) => setDeckName(e.target.value)} placeholder={t.deckNamePh} className="min-h-[44px] w-full rounded-xl border border-[#3a3a4c] bg-transparent px-3 text-sm outline-none" />
              <p className="mt-2 text-sm text-[#b4b4c6]">{fmt(t.deckCount, { x: sel.length })} ・ {t.deckHint}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button onClick={() => autoDeck("group")} className="min-h-[40px] rounded-xl border border-[#3a3a4c] px-3 text-sm">{t.deckAutoGroup}</button>
                <button onClick={() => autoDeck("lang")} className="min-h-[40px] rounded-xl border border-[#3a3a4c] px-3 text-sm">{t.deckAutoLang}</button>
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={saveDeck} disabled={sel.length < 2} className="min-h-[44px] flex-1 rounded-xl bg-gradient-to-r from-cyan-glow to-pink-glow text-sm font-black text-ink disabled:opacity-40">{t.deckSave}</button>
                <button onClick={() => { setEditing(false); setSel([]); }} className="min-h-[44px] rounded-xl border border-[#3a3a4c] px-4 text-sm">{t.deckCancel}</button>
              </div>
            </div>
          ) : decks.length === 0 ? (
            <p className="mt-2 text-sm text-[#9a9aae]">{t.deckEmpty}</p>
          ) : (
            <div className="mt-3 flex flex-col gap-3">
              {decks.map((d) => (
                <div key={d.id} className="rounded-xl border border-[#2a2a38] bg-[#10101a] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="min-w-0 truncate text-sm font-bold">{d.name}</p>
                    <span className="shrink-0 text-xs text-[#9a9aae]">{fmt(t.deckSize, { x: d.members.length })}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {d.members.map((id) => {
                      const v = byId.get(id);
                      return v?.thumbnail ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={id} src={v.thumbnail} alt={v.name} title={v.name} referrerPolicy="no-referrer" loading="lazy" className="h-9 w-9 rounded-full object-cover" />
                      ) : (
                        <span key={id} className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-[#26263a] px-1 text-center text-[8px] text-[#9a9aae]">{v?.name ?? "?"}</span>
                      );
                    })}
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button onClick={() => shareDeck(d)} className="min-h-[38px] flex-1 rounded-lg border border-cyan-glow/50 bg-cyan-glow/10 text-sm font-bold">{t.deckShare}</button>
                    <button onClick={() => removeDeck(d.id)} className="min-h-[38px] rounded-lg border border-[#3a3a4c] px-3 text-sm text-[#9a9aae]">{t.deckDelete}</button>
                  </div>
                </div>
              ))}
            </div>
          )}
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
          className="min-h-[44px] w-full min-w-0 flex-1 rounded-xl border border-[#3a3a4c] bg-[#10101a] px-3 text-sm"
        >
          <option value="recent">{t.zukanSortRecent}</option>
          <option value="name">{t.zukanSortName}</option>
          <option value="subs">{t.zukanSortSubs}</option>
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
        {rows.slice(0, limit).map(({ v, c }) => {
          const selIdx = editing ? sel.indexOf(v.id) : -1;
          const inner = (
            <>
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
              </div>
            </>
          );
          return editing ? (
            <button
              key={v.id}
              onClick={() => toggleSel(v.id)}
              className={`relative overflow-hidden rounded-2xl border bg-[#10101a] text-left ${selIdx >= 0 ? "border-cyan-glow ring-2 ring-cyan-glow" : "border-[#2a2a38]"}`}
            >
              {inner}
              {selIdx >= 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-glow text-xs font-black text-ink">{selIdx + 1}</span>
              )}
            </button>
          ) : (
            <Link prefetch={false} key={v.id} href={`/?id=${v.id}`} className="overflow-hidden rounded-2xl border border-[#2a2a38] bg-[#10101a]">
              {inner}
            </Link>
          );
        })}
      </div>

      {rows.length > limit && (
        <button onClick={() => setLimit((n) => n + PAGE)} className="mt-4 min-h-[54px] rounded-2xl border border-[#3a3a4c] text-base">
          {t.showMore} ({rows.length - limit})
        </button>
      )}

      <section className="mt-8 rounded-2xl border border-[#2a2a38] bg-[#10101a] p-4">
        <h2 className="text-base font-black">{t.backupTitle}</h2>
        <p className="mt-1 text-sm text-[#b4b4c6]">{t.backupDesc}</p>
        <div className="mt-3 flex gap-2">
          <button onClick={() => void exportBackup()} className="min-h-[48px] flex-1 rounded-2xl border border-[#3a3a4c] text-base font-bold">
            {t.backupSave}
          </button>
          <button onClick={() => backupInput.current?.click()} className="min-h-[48px] flex-1 rounded-2xl border border-[#3a3a4c] text-base font-bold">
            {t.backupLoad}
          </button>
          <input
            ref={backupInput}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              importBackup(f)
                .then((r) => {
                  setBackupMsg(fmt(t.backupDone, { x: r.added, y: r.total }));
                  initCollection().then((cc) => setCol({ ...cc }));
                  setDecks(loadDecks());
                })
                .catch(() => setBackupMsg(t.backupError));
            }}
          />
        </div>
        {backupMsg && <p className="mt-2 text-sm text-[#b4b4c6]">{backupMsg}</p>}
      </section>

      <Link prefetch={false} href="/" className="mt-6 flex min-h-[54px] items-center justify-center rounded-2xl bg-white text-base font-black text-ink">
        {t.zukanBack}
      </Link>
      <Link prefetch={false} href="/submit" className="mt-3 flex min-h-[44px] items-center justify-center text-sm text-[#9a9aae] underline">
        {t.submitLink}
      </Link>
      <Link prefetch={false} href="/vtubers" className="mt-1 flex min-h-[44px] items-center justify-center text-sm text-[#9a9aae] underline">
        {t.dbLink}
      </Link>
    </main>
  );
}
