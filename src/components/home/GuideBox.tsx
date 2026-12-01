"use client";

import { useState, type FormEvent } from "react";
import { useLocale } from "next-intl";
import { useHomeCopy } from "@/lib/home-copy";

type Status = "idle" | "sending" | "success" | "error";

/**
 * Free-guide box. The guide PDF does not exist yet, so the form only collects
 * the lead (type "resource-download") and shows a "coming soon" confirmation.
 * No download is wired. OPEN ITEM: confirm behaviour with Javier.
 */
export function GuideBox() {
  const c = useHomeCopy().guide;
  const locale = useLocale();
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "resource-download",
          name: String(form.get("name") || ""),
          email: String(form.get("email") || ""),
          source: "home-guide-box",
          language: locale,
          message: "Free guide request (guide PDF not yet available)",
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  const inputClass =
    "w-full rounded-md border border-white/30 bg-white px-4 py-3 text-base text-midnight placeholder:text-midnight/60 focus:outline-none focus:ring-2 focus:ring-copper";

  return (
    <section className="bg-ivory px-4 py-14 md:px-6 md:py-20">
      <div className="mx-auto max-w-3xl rounded-2xl bg-midnight p-6 text-center shadow-xl md:p-10">
        <h2 className="font-display text-2xl font-bold leading-tight text-white md:text-3xl">
          {c.h2}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/90">{c.text}</p>

        {status === "success" ? (
          <p role="status" className="mt-8 rounded-md bg-copper/20 p-4 text-base text-white">
            {c.success}
          </p>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 space-y-4 text-left">
            <div>
              <label htmlFor="guide-name" className="mb-1 block text-base text-white">
                {c.name}
              </label>
              <input id="guide-name" name="name" type="text" required autoComplete="name" className={inputClass} />
            </div>
            <div>
              <label htmlFor="guide-email" className="mb-1 block text-base text-white">
                {c.email}
              </label>
              <input id="guide-email" name="email" type="email" required autoComplete="email" className={inputClass} />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-md bg-copper px-6 py-4 font-label text-base font-bold text-midnight transition-colors hover:bg-[#d8b56a] disabled:opacity-60"
            >
              {status === "sending" ? c.sending : c.button}
            </button>
            {status === "error" && (
              <p role="alert" className="text-base text-white">{c.error}</p>
            )}
          </form>
        )}
        <p className="mt-4 text-base text-white/80">{c.finePrint}</p>
      </div>
    </section>
  );
}
