"use client";

import { Link } from "@/i18n/routing";
import { useFormsCopy } from "@/lib/forms-copy";

/** Valuation request option: separate from the calculators. */
export function HomeWorthCard() {
  const { c } = useFormsCopy();
  return (
    <section className="bg-ivory px-4 pb-14 md:px-6 md:pb-20">
      <div className="mx-auto max-w-3xl rounded-2xl border border-copper/50 bg-white p-6 text-center shadow-sm md:p-8">
        <h2 className="font-display text-2xl font-bold text-midnight md:text-3xl">{c.homeTitle}</h2>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-midnight/90">{c.homeText}</p>
        <Link
          href="/home-worth"
          className="mt-6 inline-flex rounded-md bg-copper px-6 py-4 font-label text-base font-bold text-midnight hover:bg-[#d8b56a]"
        >
          {c.homeCta}
        </Link>
      </div>
    </section>
  );
}
