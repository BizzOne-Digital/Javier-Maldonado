"use client";

import { Link } from "@/i18n/routing";
import { PHONE_DISPLAY, WHATSAPP_HREF, useHomeCopy } from "@/lib/home-copy";

export function FinalCTA() {
  const c = useHomeCopy().finalCta;
  return (
    <section className="w-full bg-midnight py-14 md:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
        <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-4xl">
          {c.h2}
        </h2>
        <p className="mt-5 text-base leading-relaxed text-white/90 md:text-lg">{c.text}</p>
        <Link
          href="/booking"
          className="mt-8 inline-flex w-full items-center justify-center rounded-md bg-copper px-6 py-4 text-center font-label text-base font-bold text-midnight transition-colors hover:bg-[#d8b56a] sm:w-auto"
        >
          {c.button}
        </Link>
        <p className="mt-5 text-base text-white/90">
          {c.whatsapp}{" "}
          <a href={WHATSAPP_HREF} target="_blank" rel="noopener noreferrer" className="font-bold text-copper underline">
            {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    </section>
  );
}
