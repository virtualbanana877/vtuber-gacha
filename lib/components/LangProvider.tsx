"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { LANGS, dict, detectLang, type Dict, type Lang } from "@/lib/i18n";

const KEY = "vg-lang";
const Ctx = createContext<{ lang: Lang; t: Dict; setLang: (l: Lang) => void }>({ lang: "ja", t: dict.ja, setLang: () => {} });
export const useLang = () => useContext(Ctx);

export default function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setL] = useState<Lang>("ja");
  useEffect(() => {
    let l: Lang | null = null;
    try {
      const s = localStorage.getItem(KEY);
      if (s && LANGS.some((x) => x.code === s)) l = s as Lang;
    } catch { /* 無視 */ }
    setL(l ?? detectLang());
  }, []);
  useEffect(() => { document.documentElement.lang = lang === "zh" ? "zh-Hant" : lang; }, [lang]);
  const setLang = (l: Lang) => {
    setL(l);
    try { localStorage.setItem(KEY, l); } catch { /* 無視 */ }
  };
  return <Ctx.Provider value={{ lang, t: dict[lang], setLang }}>{children}</Ctx.Provider>;
}

export function LangSwitch() {
  const { lang, setLang, t } = useLang();
  return (
    <select aria-label={t.siteLang} value={lang} onChange={(e) => setLang(e.target.value as Lang)}
      className="min-h-[36px] rounded-lg border border-[#3a3a4c] bg-[#14141c] px-2 text-xs">
      {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
    </select>
  );
}
