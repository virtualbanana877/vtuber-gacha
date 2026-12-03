"use client";
import { useMemo, useState } from "react";
import { langName } from "@/lib/i18n";
import { LangSwitch, useLang } from "./LangProvider";

// 初回だけ表示する「どの言語のVtuberを探すか」の選択
const UI_LANG_CODE: Record<string, string> = { ja: "jp", en: "en", ko: "kr", zh: "cn" };

export default function LanguagePicker({ stats, onDone }: { stats: [string, number][]; onDone: (langs: string[]) => void }) {
  const { t, lang } = useLang();
  const initial = useMemo(() => {
    const g = UI_LANG_CODE[lang];
    return g && stats.some(([c]) => c === g) ? [g] : [];
  }, [stats, lang]);
  const [sel, setSel] = useState<string[]>(initial);
  const toggle = (c: string) => setSel((s) => (s.includes(c) ? s.filter((x) => x !== c) : [...s, c]));
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="cp-title" className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center">
      <div className="max-h-[90dvh] w-full max-w-md overflow-auto rounded-t-3xl border border-[#2a2a38] bg-[#10101a] p-6 sm:rounded-3xl">
        <div className="flex justify-end"><LangSwitch /></div>
        <h2 id="cp-title" className="mt-2 text-xl font-black">{t.pickerTitle}</h2>
        <p className="mt-1 text-sm text-[#b4b4c6]">{t.pickerDesc}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {stats.map(([c, n]) => {
            const on = sel.includes(c);
            return (
              <button key={c || "unknown"} type="button" aria-pressed={on} onClick={() => toggle(c)}
                className={`min-h-[44px] rounded-full border px-4 text-sm ${on ? "border-cyan-glow bg-cyan-glow/15" : "border-[#3a3a4c]"}`}>
                {c ? langName(c, lang) : t.langUnknown} <span className="text-xs text-[#9a9aae]">{n.toLocaleString(lang)}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-6 grid gap-2.5">
          <button type="button" autoFocus onClick={() => onDone(sel)}
            className="min-h-[54px] rounded-2xl bg-gradient-to-r from-cyan-glow to-pink-glow text-base font-black text-ink">
            {t.pickerOk}
          </button>
          <button type="button" onClick={() => onDone([])} className="min-h-[54px] rounded-2xl border border-[#3a3a4c] text-base">
            {t.pickerAll}
          </button>
        </div>
      </div>
    </div>
  );
}
