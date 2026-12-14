"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { useLang } from "@/components/LangProvider";

type Phase = "idle" | "sending" | "done" | "error";
type Result = { phase: Phase; message: string };

export default function RemovePage() {
  const { t } = useLang();
  const [url, setUrl] = useState("");
  const [reason, setReason] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const openedAt = useRef(Date.now());
  const [result, setResult] = useState<Result>({ phase: "idle", message: "" });

  const send = async () => {
    if (!url.trim() || result.phase === "sending") return;
    if (!reason.trim()) { setResult({ phase: "error", message: t.removeNeedReason }); return; }
    setResult({ phase: "sending", message: "" });
    try {
      const r = await fetch("/api/remove", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, reason, contact, website, openedAt: openedAt.current }),
      });
      const j = await r.json().catch(() => ({}));
      switch (j.code) {
        case "ok":
          setResult({ phase: "done", message: t.removeOk });
          setUrl(""); setReason(""); setContact("");
          break;
        case "not_found":
          setResult({ phase: "error", message: t.removeNotFound });
          break;
        case "already_requested":
          setResult({ phase: "done", message: t.removeAlreadyReq });
          break;
        case "need_reason":
          setResult({ phase: "error", message: t.removeNeedReason });
          break;
        case "invalid":
          setResult({ phase: "error", message: t.removeInvalid });
          break;
        default:
          setResult({ phase: "error", message: t.removeError });
      }
    } catch {
      setResult({ phase: "error", message: t.removeError });
    }
  };

  const inputCls = "mt-2 min-h-[52px] w-full rounded-2xl border border-[#3a3a4c] bg-transparent px-4 text-base outline-none";
  const labelCls = "mt-5 block text-sm font-bold text-[#b4b4c6]";

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-12">
      <SiteHeader hideNav />
      <Link prefetch={false} href="/" className="mt-4 inline-block min-h-[44px] py-2 text-sm text-[#9a9aae] underline">← {t.zukanBack}</Link>

      <h1 className="mt-6 text-xl font-black">{t.removeTitle}</h1>
      <p className="mt-3 text-sm leading-6 text-[#b4b4c6]">{t.removeDesc}</p>

      <label className={labelCls}>{t.removeUrl}</label>
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://www.youtube.com/@…"
        inputMode="url"
        className={inputCls}
      />
      <label className={labelCls}>{t.removeReason}</label>
      <textarea
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        rows={4}
        className="mt-2 w-full rounded-2xl border border-[#3a3a4c] bg-transparent px-4 py-3 text-base outline-none"
      />
      <label className={labelCls}>{t.removeContact}</label>
      <input
        value={contact}
        onChange={(e) => setContact(e.target.value)}
        className={inputCls}
      />
      <input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
      <button
        onClick={send}
        disabled={!url.trim() || result.phase === "sending"}
        className="mt-6 min-h-[54px] rounded-2xl bg-gradient-to-r from-cyan-glow to-pink-glow text-base font-black text-ink disabled:opacity-50"
      >
        {result.phase === "sending" ? t.removeSending : t.removeButton}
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
