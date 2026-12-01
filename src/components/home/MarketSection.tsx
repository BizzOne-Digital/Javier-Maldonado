"use client";

import { Link } from "@/i18n/routing";
import { useHomeCopy } from "@/lib/home-copy";

export function MarketSection() {
  const c = useHomeCopy().market;
  return (
    <section className="bg-ivory py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <h2 className="text-center font-display text-3xl font-bold leading-tight text-midnight md:text-4xl">
          {c.h2}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-midnight/85 md:text-lg">
          {c.subtitle}
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {c.cards.map((card) => (
            <Link
              key={card}
              href="/resources"
              className="rounded-xl border border-copper/40 bg-white p-6 font-display text-lg font-bold leading-snug text-midnight shadow-sm transition-shadow hover:shadow-lg"
            >
              {card}
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/resources"
            className="inline-flex items-center justify-center rounded-md bg-midnight px-6 py-4 font-label text-base font-bold text-white transition-colors hover:bg-midnight/90"
          >
            {c.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
