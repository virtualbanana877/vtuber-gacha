"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { useLang } from "@/components/LangProvider";

type Phase = "idle" | "sending" | "done" | "error";
type Result = { phase: Phase; message: string };
type Field = "group" | "name";

export default function CorrectPage() {
  const { t } = useLang();
  const [url, setUrl] = useState("");
  const [field, setField] = useState<Field>("group");
  const [value, setValue] = useState("");
  const [contact, setContact] = useState("");
  const [website, setWebsite] = useState("");
  const openedAt = useRef(Date.now());
  const [result, setResult] = useState<Result>({ phase: "idle", message: "" });

  const send = async () => {
    if (!url.trim() || result.phase === "sending") return;
    if (!value.trim()) { setResult({ phase: "error", message: t.correctNeedValue }); return; }
    setResult({ phase: "sending", message: "" });
    try {
      const r = await fetch("/api/correct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, field, value, contact, website, openedAt: openedAt.current }),
      });
      const j = await r.json().catch(() => ({}));
      switch (j.code) {
        case "ok":
          setResult({ phase: "done", message: t.correctOk });
          setUrl(""); setValue(""); setContact("");
          break;
        case "not_found":
          setResult({ phase: "error", message: t.correctNotFound });
          break;
        case "already_requested":
          setResult({ phase: "done", message: t.correctAlreadyReq });
          break;
        case "need_value":
          setResult({ phase: "error", message: t.correctNeedValue });
          break;
        case "invalid":
          setResult({ phase: "error", message: t.correctInvalid });
          break;
        default:
          setResult({ phase: "error", message: t.correctError });
      }
    } catch {
      setResult({ phase: "error", message: t.correctError });
    }
  };

  const inputCls = "mt-2 min-h-[52px] w-full rounded-2xl border border-[#3a3a4c] bg-transparent px-4 text-base outline-none";
  const labelCls = "mt-5 block text-sm font-bold text-[#b4b4c6]";

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col px-6 pb-8 pt-12">
      <SiteHeader hideNav />
      <Link prefetch={false} href="/" className="mt-4 inline-block min-h-[44px] py-2 text-sm text-[#9a9aae] underline">← {t.zukanBack}</Link>

      <h1 className="mt-6 text-xl font-black">{t.correctTitle}</h1>
      <p className="mt-3 text-sm leading-6 text-[#b4b4c6]">{t.correctDesc}</p>

      <label className={labelCls}>{t.correctUrl}</label>
      <input
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://www.youtube.com/@…"
        inputMode="url"
        className={inputCls}
      />
      <span className={labelCls}>{t.correctField}</span>
      <div className="mt-2 flex gap-2">
        {([["group", t.correctFieldGroup], ["name", t.correctFieldName]] as [Field, string][]).map(([f, label]) => (
          <button
            key={f}
            type="button"
            onClick={() => setField(f)}
            aria-pressed={field === f}
            className={`min-h-[48px] flex-1 rounded-2xl border px-3 text-sm font-bold ${field === f ? "border-cyan-glow/70 bg-cyan-glow/10 text-[#b4f2ff]" : "border-[#3a3a4c] text-[#b4b4c6]"}`}
          >
            {label}
          </button>
        ))}
      </div>
      <label className={labelCls}>{t.correctValue}</label>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={field === "group" ? t.correctValueGroupPh : t.correctValueNamePh}
        className={inputCls}
      />
      <label className={labelCls}>{t.correctContact}</label>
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
        {result.phase === "sending" ? t.correctSending : t.correctButton}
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
