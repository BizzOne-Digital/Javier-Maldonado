"use client";

import { useState, type FormEvent } from "react";
import { useFormsCopy } from "@/lib/forms-copy";

type Status = "idle" | "sending" | "success" | "error";

/** Valuation request: lead capture only. No instant value is ever shown. */
export function HomeWorthRequestForm() {
  const { locale, c } = useFormsCopy();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const address = String(f.get("address") || "").trim();
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const phone = String(f.get("phone") || "").trim();
    const message = String(f.get("message") || "").trim();
    const consent = f.get("consent") === "on";

    const next: Record<string, string> = {};
    if (address.length < 5) next.address = c.errAddress;
    if (name.length < 2) next.name = c.errName;
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = c.errEmail;
    if (phone.replace(/\D/g, "").length < 7) next.phone = c.errPhone;
    if (!consent) next.consent = c.errConsent;
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "home-value",
          name,
          email,
          phone,
          source: "home-worth",
          language: locale,
          message: `Home worth request. Address: ${address}.${message ? ` Message: ${message}` : ""}`,
          metadata: { address, consentCASL: true },
        }),
      });
      setStatus(res.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <p role="status" className="rounded-md bg-copper/15 p-5 text-lg text-midnight">
        {c.homeSuccess}
      </p>
    );
  }

  const input =
    "w-full rounded-md border border-midnight/20 bg-white px-4 py-3 text-base text-midnight focus:outline-none focus:ring-2 focus:ring-copper";
  const err = "mt-1 text-base text-red-700";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="hw-address" className="mb-1 block text-base text-midnight">{c.address}</label>
        <input id="hw-address" name="address" autoComplete="street-address" className={input} />
        {errors.address && <p className={err}>{errors.address}</p>}
      </div>
      <div>
        <label htmlFor="hw-name" className="mb-1 block text-base text-midnight">{c.name}</label>
        <input id="hw-name" name="name" autoComplete="name" className={input} />
        {errors.name && <p className={err}>{errors.name}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="hw-email" className="mb-1 block text-base text-midnight">{c.email}</label>
          <input id="hw-email" name="email" type="email" autoComplete="email" className={input} />
          {errors.email && <p className={err}>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor="hw-phone" className="mb-1 block text-base text-midnight">{c.phone}</label>
          <input id="hw-phone" name="phone" type="tel" autoComplete="tel" className={input} />
          {errors.phone && <p className={err}>{errors.phone}</p>}
        </div>
      </div>
      <div>
        <label htmlFor="hw-message" className="mb-1 block text-base text-midnight">{c.message}</label>
        <textarea id="hw-message" name="message" rows={3} className={input} />
      </div>
      <div>
        <label className="flex items-start gap-3 text-base text-midnight">
          <input name="consent" type="checkbox" className="mt-1 h-5 w-5 shrink-0 accent-[#CCA759]" />
          <span>{c.homeConsent}</span>
        </label>
        {errors.consent && <p className={err}>{errors.consent}</p>}
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-md bg-copper px-6 py-4 font-label text-base font-bold text-midnight hover:bg-[#d8b56a] disabled:opacity-60"
      >
        {status === "sending" ? c.sending : c.homeButton}
      </button>
      {status === "error" && <p role="alert" className="text-base text-midnight">{c.errGeneric}</p>}
    </form>
  );
}
