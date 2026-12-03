"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { VTuber } from "@/lib/types";
import { channelUrlOf, thumbSm } from "@/lib/types";

// 開発用: 登録データを表(Excel風)で確認するページ。サイト内からはリンクしない。
// 不備(画像なし/登録者数なし/国なし/言語なし)を赤くハイライトし、絞り込みとCSV出力ができる。

const PAGE = 200;
type SortKey = "name" | "subs" | "country" | "group";

function problemsOf(v: VTuber): string[] {
  const ps: string[] = [];
  if (!v.thumbnail) ps.push("画像なし");
  if (v.subscriberCount == null) ps.push("登録者数なし");
  if (!v.country) ps.push("国なし");
  if (!v.language || v.language.length === 0) ps.push("言語なし");
  return ps;
}

export default function DevPage() {
  const [list, setList] = useState<VTuber[] | null>(null);
  const [q, setQ] = useState("");
  const [pf, setPf] = useState<string[]>([]);
  const [country, setCountry] = useState("");
  const [active, setActive] = useState("");
  const [problemsOnly, setProblemsOnly] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>("subs");
  const [sortDir, setSortDir] = useState<1 | -1>(-1);
  const [limit, setLimit] = useState(PAGE);

  useEffect(() => {
    fetch("/data/vtubers.json")
      .then((r) => r.json())
      .then((d: VTuber[]) => setList(d))
      .catch(() => setList([]));
  }, []);

  const countries = useMemo(() => {
    const m = new Map<string, number>();
    for (const v of list ?? []) if (v.country) m.set(v.country, (m.get(v.country) ?? 0) + 1);
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [list]);

  const stats = useMemo(() => {
    const s = { thumb: 0, subs: 0, country: 0, lang: 0, any: 0 };
    for (const v of list ?? []) {
      const ps = problemsOf(v);
      if (ps.includes("画像なし")) s.thumb++;
      if (ps.includes("登録者数なし")) s.subs++;
      if (ps.includes("国なし")) s.country++;
      if (ps.includes("言語なし")) s.lang++;
      if (ps.length) s.any++;
    }
    return s;
  }, [list]);

  const rows = useMemo(() => {
    let rs = list ?? [];
    const needle = q.trim().toLowerCase();
    if (needle)
      rs = rs.filter((v) =>
        [v.name, v.nameEn ?? "", v.nameJp ?? "", v.id].some((x) => x.toLowerCase().includes(needle)),
      );
    if (pf.length) rs = rs.filter((v) => pf.includes(v.platform ?? "youtube"));
    if (country) rs = rs.filter((v) => v.country === country);
    if (active === "active") rs = rs.filter((v) => v.isActive);
    if (active === "inactive") rs = rs.filter((v) => !v.isActive);
    if (problemsOnly) rs = rs.filter((v) => problemsOf(v).length > 0);
    const dir = sortDir;
    rs = [...rs].sort((a, b) => {
      if (sortKey === "subs") return ((a.subscriberCount ?? -1) - (b.subscriberCount ?? -1)) * dir;
      if (sortKey === "name") return a.name.localeCompare(b.name, "ja") * dir;
      if (sortKey === "country") return (a.country ?? "").localeCompare(b.country ?? "") * dir;
      return (a.group ?? "").localeCompare(b.group ?? "", "ja") * dir;
    });
    return rs;
  }, [list, q, pf, country, active, problemsOnly, sortKey, sortDir]);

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

  const exportCsv = () => {
    const head = "id,name,nameEn,nameJp,platform,group,country,language,subscriberCount,isActive,channelUrl,problems";
    const esc = (x: string) => `"${x.replace(/"/g, '""')}"`;
    const lines = rows.map((v) =>
      [
        v.id, v.name, v.nameEn ?? "", v.nameJp ?? "", v.platform ?? "youtube", v.group ?? "",
        v.country ?? "", (v.language ?? []).join("/"), v.subscriberCount ?? "", v.isActive ? "active" : "inactive",
        channelUrlOf(v), problemsOf(v).join("/"),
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
  const miss = "bg-red-500/15 text-red-300";
  const thBtn = "cursor-pointer select-none whitespace-nowrap px-2 py-2 text-left font-semibold hover:text-white";

  return (
    <main className="mx-auto w-full max-w-6xl px-3 py-6">
      <Link href="/" className="text-sm text-[#9a9aae]">← V GACHA</Link>
      <h1 className="mt-2 text-xl font-bold">データ確認（開発用）</h1>
      <p className="mt-1 text-xs text-[#9a9aae]">登録データを表で確認するページです。サイト内からはリンクしていません。</p>

      {list === null ? (
        <p className="mt-6 text-sm text-[#9a9aae]">読み込み中…</p>
      ) : (
        <>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full border border-[#3a3a4c] px-2.5 py-1">全 {list.length.toLocaleString()} 件</span>
            <span className="rounded-full border border-[#3a3a4c] px-2.5 py-1">不備あり {stats.any.toLocaleString()} 件</span>
            <span className="rounded-full border border-red-900 px-2.5 py-1 text-red-300">画像なし {stats.thumb.toLocaleString()}</span>
            <span className="rounded-full border border-red-900 px-2.5 py-1 text-red-300">登録者数なし {stats.subs.toLocaleString()}</span>
            <span className="rounded-full border border-red-900 px-2.5 py-1 text-red-300">国なし {stats.country.toLocaleString()}</span>
            <span className="rounded-full border border-red-900 px-2.5 py-1 text-red-300">言語なし {stats.lang.toLocaleString()}</span>
          </div>

          <div className="mt-4 rounded-2xl border border-[#2c2c3c] bg-white/[.03] p-3">
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setLimit(PAGE); }}
              placeholder="名前 / 英語名 / ID で検索"
              className="w-full rounded-lg border border-[#3a3a4c] bg-[#12121a] px-3 py-2 text-sm"
            />
            <div className="mt-3 flex gap-2">
              <select value={country} onChange={(e) => { setCountry(e.target.value); setLimit(PAGE); }} className={`${sel} flex-1`}>
                <option value="">すべての国</option>
                {countries.map(([c, n]) => (
                  <option key={c} value={c}>{c} ({n})</option>
                ))}
              </select>
              <select value={active} onChange={(e) => { setActive(e.target.value); setLimit(PAGE); }} className={`${sel} flex-1`}>
                <option value="">活動状態すべて</option>
                <option value="active">活動中のみ</option>
                <option value="inactive">休止・卒業のみ</option>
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
              <button onClick={exportCsv} className="ml-auto min-h-[36px] rounded-lg border border-[#3a3a4c] bg-white/5 px-3 text-sm">
                CSVで出す（表示中の {rows.length.toLocaleString()} 件）
              </button>
            </div>
          </div>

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
                  <th className={thBtn} onClick={() => toggleSort("country")}>国{sortMark("country")}</th>
                  <th className="px-2 py-2 text-left font-semibold">言語</th>
                  <th className={thBtn} onClick={() => toggleSort("subs")}>登録者数{sortMark("subs")}</th>
                  <th className="px-2 py-2 text-left font-semibold">活動</th>
                  <th className="px-2 py-2 text-left font-semibold">リンク</th>
                </tr>
              </thead>
              <tbody>
                {rows.slice(0, limit).map((v, i) => {
                  const ps = problemsOf(v);
                  return (
                    <tr key={v.id} className="border-t border-[#23232f] odd:bg-white/[.02]">
                      <td className="px-2 py-1.5 text-right text-[#9a9aae]">{i + 1}</td>
                      <td className={`px-2 py-1.5 ${!v.thumbnail ? miss : ""}`}>
                        {v.thumbnail ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={thumbSm(v.thumbnail, 48)} alt="" className="h-8 w-8 rounded-full object-cover" loading="lazy" />
                        ) : "なし"}
                      </td>
                      <td className="max-w-[220px] px-2 py-1.5 font-medium">{v.name}</td>
                      <td className="max-w-[180px] truncate px-2 py-1.5 text-[#b4b4c6]">{v.nameEn ?? v.nameJp ?? ""}</td>
                      <td className="max-w-[150px] truncate px-2 py-1.5 text-[#9a9aae]">{v.id}</td>
                      <td className="px-2 py-1.5">{v.platform ?? "youtube"}</td>
                      <td className="max-w-[140px] truncate px-2 py-1.5">{v.group ?? ""}</td>
                      <td className={`px-2 py-1.5 ${!v.country ? miss : ""}`}>{v.country ?? "なし"}</td>
                      <td className={`px-2 py-1.5 ${!v.language?.length ? miss : ""}`}>{v.language?.length ? v.language.join("/") : "なし"}</td>
                      <td className={`px-2 py-1.5 text-right ${v.subscriberCount == null ? miss : ""}`}>
                        {v.subscriberCount != null ? v.subscriberCount.toLocaleString() : "なし"}
                      </td>
                      <td className="px-2 py-1.5">{v.isActive ? "活動中" : "休止"}</td>
                      <td className="px-2 py-1.5">
                        <a href={channelUrlOf(v)} target="_blank" rel="noreferrer" className="text-[#5ff2ff] underline">開く</a>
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
        </>
      )}
    </main>
  );
}
