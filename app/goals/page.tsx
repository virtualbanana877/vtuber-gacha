"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import type { VTuber } from "@/lib/types";
import { loadCollection } from "@/lib/collection";
import { checkAndGrant, type Goal } from "@/lib/points";
import { countryLabel, fmt, groupLabel } from "@/lib/i18n";
import { LangSwitch, useLang } from "@/components/LangProvider";

// 実績(図鑑のゴール)とポイント残高のページ。図鑑の一覧とは分けた
export default function GoalsPage() {
  const { t, lang } = useLang();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [ptsBalance, setPtsBalance] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    const c = loadCollection();
    fetch("/data/vtubers.json")
      .then((r) => r.json())
      .then((d: VTuber[]) => {
        const { state, goals: gs } = checkAndGrant(d, c);
        setPtsBalance(state.balance);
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

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-12">
      <div className="flex w-full items-center justify-between">
        <Link href="/" className="text-xs tracking-[.3em] text-[#9a9aae]" style={{ fontFamily: "var(--font-grotesk)" }}>
          VTUBER GACHA
        </Link>
        <LangSwitch />
      </div>
      <Link href="/" className="mt-4 inline-block min-h-[44px] py-2 text-sm text-[#9a9aae] underline">← {t.zukanBack}</Link>

      <h1 className="mt-6 text-xl font-black">{t.goalsTitle}</h1>
      <p className="mt-3 text-sm text-[#b4b4c6]">
        {t.ptsLabel}: <span className="font-black text-white">{fmt(t.pts, { n: ptsBalance })}</span>
      </p>

      {error && <p className="mt-6 text-sm text-[#b4b4c6]">{t.loadError}</p>}
      <ul className="mt-4 space-y-2">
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

      <Link href="/collection" className="mt-6 flex min-h-[54px] items-center justify-center rounded-2xl border border-[#3a3a4c] text-base">
        {t.zukan}
      </Link>
      <Link href="/" className="mt-3 flex min-h-[54px] items-center justify-center rounded-2xl bg-white text-base font-black text-ink">
        {t.zukanBack}
      </Link>
    </main>
  );
}
