"use client";
import { useMemo } from "react";
import type { VTuber } from "@/lib/types";
import { BANDS, DEFAULT_FILTERS, INDIE, MIN_GROUP, OTHER, countryStats, groupStats, type Filters } from "@/lib/filter";
import { countryLabel, fmt, langName } from "@/lib/i18n";
import { useLang } from "./LangProvider";

const sel = "min-h-[44px] w-full rounded-xl border border-[#3a3a4c] bg-[#14141c] px-3 text-sm";

export default function FilterPanel({ list, value, onChange, count }: {
  list: VTuber[]; value: Filters; onChange: (f: Filters) => void; count: number;
}) {
  const { t, lang } = useLang();
  // 事務所の選択肢は、選んだ国の中にあるものだけに絞る(国と事務所を連動させる)
  const groups = useMemo(() => {
    const sub = value.countries.length ? list.filter((v) => value.countries.includes(v.country ?? "")) : list;
    return groupStats(sub).filter(([, n]) => n >= MIN_GROUP).map(([g]) => g);
  }, [list, value.countries]);
  const langs = useMemo(() => Array.from(new Set(list.flatMap((v) => v.language ?? []))), [list]);
  const countries = useMemo(() => countryStats(list), [list]);
  const platformCounts = useMemo(() => {
    const c = { youtube: 0, twitch: 0, bilibili: 0 };
    for (const v of list) c[v.platform ?? "youtube"]++;
    return c;
  }, [list]);
  const hasSubs = useMemo(() => list.some((v) => v.subscriberCount != null), [list]);
  const set = (p: Partial<Filters>) => onChange({ ...value, ...p });
  // 国を変えたとき、その国にいない事務所が選ばれたままなら解除する
  const withCountries = (next: string[]) => {
    const sub = next.length ? list.filter((v) => next.includes(v.country ?? "")) : list;
    const gs = new Set(groupStats(sub).filter(([, n]) => n >= MIN_GROUP).map(([g]) => g));
    const keep = !value.group || value.group === INDIE || value.group === OTHER || gs.has(value.group);
    set({ countries: next, ...(keep ? {} : { group: "" }) });
  };
  const toggle = (code: string) => {
    const s = new Set(value.countries);
    if (s.has(code)) s.delete(code); else s.add(code);
    withCountries(Array.from(s));
  };
  return (
    <details className="rounded-2xl border border-[#2a2a38] px-4 py-3">
      <summary className="min-h-[28px] cursor-pointer text-sm">{fmt(t.filtersTitle, { n: count.toLocaleString(lang) })}</summary>
      <div className="mt-3 grid gap-3">
        <fieldset className="grid gap-1 text-xs text-[#b4b4c6]">
          <legend className="mb-1">{t.country}</legend>
          <label className="flex min-h-[40px] items-center gap-2 text-sm text-white">
            <input type="checkbox" checked={!value.countries.length} onChange={() => withCountries([])} />
            {t.countryAll}
          </label>
          <div className="max-h-48 overflow-auto rounded-xl border border-[#2a2a38] px-3">
            {countries.map(([c, n]) => (
              <label key={c || "unknown"} className="flex min-h-[40px] items-center gap-2 text-sm text-white">
                <input type="checkbox" checked={value.countries.includes(c)} onChange={() => toggle(c)} />
                {countryLabel(c, lang, t.countryUnknown)}
                <span className="ml-auto text-xs text-[#9a9aae]">{n.toLocaleString(lang)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <label className="grid gap-1 text-xs text-[#b4b4c6]">{t.platform}
          <select className={sel} value={value.platform} onChange={(e) => set({ platform: e.target.value })}>
            <option value="">{t.any}</option>
            <option value="youtube">YouTube ({platformCounts.youtube.toLocaleString(lang)})</option>
            <option value="twitch">Twitch ({platformCounts.twitch.toLocaleString(lang)})</option>
            {platformCounts.bilibili > 0 && <option value="bilibili">bilibili ({platformCounts.bilibili.toLocaleString(lang)})</option>}
          </select>
        </label>
        <label className="grid gap-1 text-xs text-[#b4b4c6]">{t.group}
          <select className={sel} value={value.group} onChange={(e) => set({ group: e.target.value })}>
            <option value="">{t.any}</option>
            <option value={INDIE}>{t.indie}</option>
            {groups.map((g) => <option key={g}>{g}</option>)}
            <option value={OTHER}>{t.otherGroups}</option>
          </select>
        </label>
        <label className="grid gap-1 text-xs text-[#b4b4c6]">{t.language}
          <select className={sel} value={value.lang} onChange={(e) => set({ lang: e.target.value })}>
            <option value="">{t.any}</option>
            {langs.map((l) => <option key={l} value={l}>{langName(l, lang)}</option>)}
          </select>
        </label>
        {hasSubs && (
          <label className="grid gap-1 text-xs text-[#b4b4c6]">{t.subs}
            <select className={sel} value={value.band} onChange={(e) => set({ band: e.target.value })}>
              {BANDS.map((b) => <option key={b.v} value={b.v}>{t[b.key]}</option>)}
            </select>
          </label>
        )}
        <label className="flex min-h-[44px] items-center gap-2 text-sm">
          <input type="checkbox" checked={value.activeOnly} onChange={(e) => set({ activeOnly: e.target.checked })} />
          {t.activeOnly}
        </label>
        <button type="button" onClick={() => onChange(DEFAULT_FILTERS)} className="min-h-[44px] rounded-xl border border-[#3a3a4c] text-sm">
          {t.reset}
        </button>
      </div>
    </details>
  );
}
