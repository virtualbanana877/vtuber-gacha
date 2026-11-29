"use client";
import type { VTuber } from "@/lib/types";
import { BANDS, DEFAULT_FILTERS, INDIE, MIN_GROUP, OTHER, groupStats, type Filters } from "@/lib/filter";

const LANG: Record<string, string> = { jp: "日本語", en: "English", cn: "中文", id: "Indonesia", kr: "한국어" };
const sel = "min-h-[44px] w-full rounded-xl border border-[#3a3a4c] bg-[#14141c] px-3 text-sm";

export default function FilterPanel({ list, value, onChange, count }: {
  list: VTuber[]; value: Filters; onChange: (f: Filters) => void; count: number;
}) {
  const groups = groupStats(list).filter(([, n]) => n >= MIN_GROUP).map(([g]) => g);
  const langs = Array.from(new Set(list.flatMap((v) => v.language ?? [])));
  const hasSubs = list.some((v) => v.subscriberCount != null);
  const set = (p: Partial<Filters>) => onChange({ ...value, ...p });
  return (
    <details className="rounded-2xl border border-[#2a2a38] px-4 py-3">
      <summary className="min-h-[28px] cursor-pointer text-sm">絞り込み(対象 {count}人)</summary>
      <div className="mt-3 grid gap-3">
        <label className="grid gap-1 text-xs text-[#b4b4c6]">事務所
          <select className={sel} value={value.group} onChange={(e) => set({ group: e.target.value })}>
            <option value="">指定なし</option>
            <option value={INDIE}>Independent(個人・無所属)</option>
            {groups.map((g) => <option key={g}>{g}</option>)}
            <option value={OTHER}>その他の事務所</option>
          </select>
        </label>
        <label className="grid gap-1 text-xs text-[#b4b4c6]">言語
          <select className={sel} value={value.lang} onChange={(e) => set({ lang: e.target.value })}>
            <option value="">指定なし</option>
            {langs.map((l) => <option key={l} value={l}>{LANG[l] ?? l.toUpperCase()}</option>)}
          </select>
        </label>
        {hasSubs && <label className="grid gap-1 text-xs text-[#b4b4c6]">登録者数
          <select className={sel} value={value.band} onChange={(e) => set({ band: e.target.value })}>
            {BANDS.map((b) => <option key={b.v} value={b.v}>{b.label}</option>)}
          </select>
        </label>}
        <label className="flex min-h-[44px] items-center gap-2 text-sm">
          <input type="checkbox" checked={value.activeOnly} onChange={(e) => set({ activeOnly: e.target.checked })} />
          活動中のみ
        </label>
        <button type="button" onClick={() => onChange(DEFAULT_FILTERS)} className="min-h-[44px] rounded-xl border border-[#3a3a4c] text-sm">
          条件をリセット
        </button>
      </div>
    </details>
  );
}
