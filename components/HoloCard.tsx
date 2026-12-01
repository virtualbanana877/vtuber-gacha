"use client";
import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import type { VTuber } from "@/lib/types";
import { countryLabel, fmt, groupLabel, langName } from "@/lib/i18n";
import { useLang } from "./LangProvider";

// カード右上のプラットフォームバッジ(色は各サービスのブランドカラー)
const PLAT_BADGE: Record<string, { label: string; bg: string }> = {
  youtube: { label: "YouTube", bg: "#ff0033" },
  twitch: { label: "Twitch", bg: "#9146ff" },
  bilibili: { label: "bilibili", bg: "#00a1d6" },
};

export default function HoloCard({ v }: { v: VTuber }) {
  const { t, lang } = useLang();
  const subs = v.subscriberCount != null ? fmt(v.platform === "twitch" ? t.followersFmt : t.subsFmt, { n: v.subscriberCount.toLocaleString(lang) }) : undefined;

  // マウスに合わせてカードが立体的に傾く(タッチ操作と、動きを減らす設定のときは無効)
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [9, -9]), { stiffness: 250, damping: 20, mass: 0.6 });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-11, 11]), { stiffness: 250, damping: 20, mass: 0.6 });
  const glareX = useTransform(mx, (x) => x * 100);
  const glareY = useTransform(my, (y) => y * 100);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,.30), transparent 55%)`;

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType === "touch") return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => { mx.set(0.5); my.set(0.5); };

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="holo-border relative h-[440px] w-[290px] rounded-[22px] p-[3px] shadow-[0_0_50px_rgba(95,242,255,.35)]"
      >
        <div className="flex h-full flex-col gap-2.5 overflow-hidden rounded-[19px] bg-[#10101a] p-3.5">
          <div className="flex items-center justify-between gap-2 text-xs" style={{ fontFamily: "var(--font-grotesk)" }}>
            <span className="min-w-0 flex-1 truncate text-cyan-glow">{groupLabel(v.group, lang)}</span>
            <span className="shrink-0 rounded-full px-2 py-[2px] text-[10px] font-bold text-white shadow" style={{ background: (PLAT_BADGE[v.platform ?? "youtube"] ?? PLAT_BADGE.youtube).bg }}>{(PLAT_BADGE[v.platform ?? "youtube"] ?? PLAT_BADGE.youtube).label}</span>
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
        <motion.div className="pointer-events-none absolute inset-0 rounded-[22px]" style={{ background: glare }} />
        <div className="holo-shine pointer-events-none absolute inset-0 rounded-[22px]" />
      </motion.div>
    </div>
  );
}
