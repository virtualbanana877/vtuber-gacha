"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { fmt } from "@/lib/i18n";
import SiteHeader from "@/components/SiteHeader";
import { useLang } from "@/components/LangProvider";

type Phase = "idle" | "sending" | "done" | "error";
type Result = { phase: Phase; message: string };

export default function SubmitPage() {
  const { t } = useLang();
  const [url, setUrl] = useState("");
  const [website, setWebsite] = useState("");
  const openedAt = useRef(Date.now());
  const [result, setResult] = useState<Result>({ phase: "idle", message: "" });

  const send = async () => {
    if (!url.trim() || result.phase === "sending") return;
    setResult({ phase: "sending", message: "" });
    try {
      const r = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, website, openedAt: openedAt.current }),
      });
      const j = await r.json().catch(() => ({}));
      const name = String(j.name ?? "");
      switch (j.code) {
        case "ok":
          setResult({ phase: "done", message: fmt(t.submitOk, { name }) });
          setUrl("");
          break;
        case "queued":
          setResult({ phase: "done", message: t.submitQueued });
          setUrl("");
          break;
        case "already":
          setResult({ phase: "done", message: fmt(t.submitAlready, { name }) });
          break;
        case "not_vtuber":
          setResult({ phase: "error", message: t.submitNotVtuber });
          break;
        case "invalid":
          setResult({ phase: "error", message: t.submitInvalid });
          break;
        case "not_configured":
          setResult({ phase: "error", message: t.submitNotConfigured });
          break;
        default:
          setResult({ phase: "error", message: t.submitError });
      }
    } catch {
      setResult({ phase: "error", message: t.submitError });
    }
  };

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-12">
      <SiteHeader hideNav />
      <Link prefetch={false} href="/" className="mt-4 inline-block min-h-[44px] py-2 text-sm text-[#9a9aae] underline">← {t.zukanBack}</Link>

      <h1 className="mt-6 text-xl font-black">{t.submitTitle}</h1>
      <p className="mt-3 text-sm leading-6 text-[#b4b4c6]">{t.submitDesc}</p>
      <p className="mt-2 text-xs leading-5 text-[#9a9aae]">{t.submitPrivacy}</p>

      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Enter") send(); }}
        placeholder={t.submitPlaceholder}
        inputMode="url"
        className="mt-5 min-h-[52px] w-full rounded-2xl border border-[#3a3a4c] bg-transparent px-4 text-base outline-none"
      />
      <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button
        onClick={send}
        disabled={!url.trim() || result.phase === "sending"}
        className="mt-3 min-h-[54px] rounded-2xl bg-gradient-to-r from-cyan-glow to-pink-glow text-base font-black text-ink disabled:opacity-50"
      >
        {result.phase === "sending" ? t.submitSending : t.submitButton}
      </button>

      {result.message && (
        <p className={`mt-4 rounded-2xl border px-4 py-3 text-sm leading-6 ${result.phase === "error" ? "border-pink-glow/50 text-[#ffb3c8]" : "border-cyan-glow/50 text-[#b4f2ff]"}`}>
          {result.message}
        </p>
      )}

      <Link prefetch={false} href="/" className="mt-auto flex min-h-[54px] items-center justify-center rounded-2xl border border-[#3a3a4c] text-base">
        {t.zukanBack}
      </Link>
    </main>
  );
}
