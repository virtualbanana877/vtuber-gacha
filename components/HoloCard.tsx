"use client";
import type { VTuber } from "@/lib/types";
import { RARITY } from "@/lib/gacha";
import { countryLabel, fmt, langName } from "@/lib/i18n";
import { useLang } from "./LangProvider";

export default function HoloCard({ v }: { v: VTuber }) {
  const { t, lang } = useLang();
  const subs = v.subscriberCount != null ? fmt(t.subsFmt, { n: v.subscriberCount.toLocaleString(lang) }) : undefined;
  return (
    <div className="holo-border relative h-[440px] w-[290px] rounded-[22px] p-[3px] shadow-[0_0_50px_rgba(95,242,255,.35)]">
      <div className="flex h-full flex-col gap-2.5 overflow-hidden rounded-[19px] bg-[#10101a] p-3.5">
        <div className="flex justify-between text-xs" style={{ fontFamily: "var(--font-grotesk)" }}>
          <span className="truncate text-cyan-glow">{v.group ?? ""}</span>
          <span className="font-bold text-white">{RARITY}</span>
        </div>
        <div className="flex flex-1 items-end justify-center overflow-hidden rounded-xl bg-[#1b1b28]">
          {v.thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={v.thumbnail} alt={v.name} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
          ) : (
            <svg width="130" height="200" viewBox="0 0 150 230" aria-hidden="true">
              <g fill="#262634" stroke="#5ff2ff" strokeWidth="2">
                <circle cx="75" cy="50" r="30" /><ellipse cx="32" cy="80" rx="13" ry="38" /><ellipse cx="118" cy="80" rx="13" ry="38" />
                <path d="M40 100Q75 90 110 100L124 228H26Z" />
              </g>
            </svg>
          )}
        </div>
        <div className="line-clamp-2 break-words text-[21px] font-black leading-tight">{v.name}</div>
        <div className="text-xs text-[#b4b4c6]" style={{ fontFamily: "var(--font-grotesk)" }}>
          {[v.country ? countryLabel(v.country, lang, t.countryUnknown) : undefined, v.language?.map((l) => langName(l, lang)).join(" / "), subs].filter(Boolean).join(" / ")}
        </div>
      </div>
      <div className="holo-shine pointer-events-none absolute inset-0 rounded-[22px]" />
    </div>
  );
}
