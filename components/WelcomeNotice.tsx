"use client";
import Link from "next/link";
import { useLang } from "./LangProvider";

// 言語選択のあとに1回だけ出す、掲載方針のクッション画面
export default function WelcomeNotice({ onDone }: { onDone: () => void }) {
  const { t } = useLang();
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="wn-title" className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 sm:items-center">
      <div className="max-h-[90dvh] w-full max-w-md overflow-auto rounded-t-3xl border border-[#2a2a38] bg-[#10101a] p-6 sm:rounded-3xl">
        <h2 id="wn-title" className="text-xl font-black">{t.noticeTitle}</h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#d8d8e4]">{t.noticeText}</p>
        <div className="mt-6 grid gap-2.5">
          <button type="button" autoFocus onClick={onDone}
            className="min-h-[54px] rounded-2xl bg-gradient-to-r from-cyan-glow to-pink-glow text-base font-black text-ink">
            {t.noticeStart}
          </button>
          <Link prefetch={false} href="/remove" className="flex min-h-[44px] items-center justify-center text-sm text-[#9a9aae] underline">
            {t.removeLink}
          </Link>
        </div>
      </div>
    </div>
  );
}
