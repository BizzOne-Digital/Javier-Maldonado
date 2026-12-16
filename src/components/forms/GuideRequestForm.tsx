"use client";

import { useState, type FormEvent } from "react";
import { useFormsCopy } from "@/lib/forms-copy";

type Status = "idle" | "sending" | "success" | "error";

interface Props {
  /** Guide to send. Omit to send the current campaign guide chosen in Admin. */
  resourceSlug?: string;
  source: string;
  /** Dark box (home page) vs light card. */
  dark?: boolean;
  buttonLabel?: string;
}

export function GuideRequestForm({ resourceSlug, source, dark = false, buttonLabel }: Props) {
  const { locale, c } = useFormsCopy();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const consent = f.get("consent") === "on";

    const next: Record<string, string> = {};
    if (name.length < 2) next.name = c.errName;
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = c.errEmail;
    if (phone.replace(/\D/g, "").length < 7) next.phone = c.errPhone;
    if (!consent) next.consent = c.errConsent;
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/guides/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, consent: true, language: locale, resourceSlug, source }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <p role="status" className={`rounded-md p-4 text-base ${dark ? "bg-copper/20 text-white" : "bg-copper/15 text-midnight"}`}>
        {c.guideSuccess}
      </p>
    );
  }

  const text = dark ? "text-white" : "text-midnight";
  const input =
    "w-full rounded-md border border-midnight/20 bg-white px-4 py-3 text-base text-midnight focus:outline-none focus:ring-2 focus:ring-copper";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 text-left">
      {(
        [
          ["name", c.name, "text", "name"],
          ["email", c.email, "email", "email"],
          ["phone", c.phone, "tel", "tel"],
        ] as const
      ).map(([key, label, type, auto]) => (
        <div key={key}>
          <label htmlFor={`${source}-${key}`} className={`mb-1 block text-base ${text}`}>
            {label}
          </label>
          <input id={`${source}-${key}`} name={key} type={type} autoComplete={auto} className={input} />
          {errors[key] && <p className={`mt-1 text-base ${dark ? "text-copper" : "text-red-700"}`}>{errors[key]}</p>}
        </div>
      ))}
      <div>
        <label className={`flex items-start gap-3 text-base ${text}`}>
          <input name="consent" type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#CCA759]" />
          <span>{c.guideConsent}</span>
        </label>
        {errors.consent && <p className={`mt-1 text-base ${dark ? "text-copper" : "text-red-700"}`}>{errors.consent}</p>}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-md bg-copper px-6 py-4 font-label text-base font-bold text-midnight transition-colors hover:bg-[#d8b56a] disabled:opacity-60"
      >
        {status === "sending" ? c.sending : buttonLabel || c.guideButton}
      </button>
      {status === "error" && <p role="alert" className={`text-base ${text}`}>{c.errGeneric}</p>}
    </form>
  );
}
