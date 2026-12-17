"use client";

import { ContentImage } from "@/components/ui/ContentImage";
import { Link } from "@/i18n/routing";
import { CALCULATOR_ICONS, useHomeCopy } from "@/lib/home-copy";

export function CalculatorPreview() {
  const c = useHomeCopy().calculators;
  return (
    <section className="bg-ivory py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <h2 className="text-center font-display text-3xl font-bold leading-tight text-midnight md:text-4xl">
          {c.h2}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-midnight/85 md:text-lg">
          {c.subtitle}
        </p>
        <div className="mt-10 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
          {c.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex h-full flex-col rounded-xl border border-copper/40 bg-white p-4 shadow-sm transition-shadow hover:shadow-lg md:p-6"
            >
              <ContentImage src={CALCULATOR_ICONS[item.href.split("/").pop() ?? ""]} alt="" width={48} height={48} className="h-12 w-12" aria-hidden />
              <h3 className="mt-3 font-display text-lg font-bold leading-snug text-midnight">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-snug text-midnight/85">{item.desc}</p>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-center text-base text-midnight/85">{c.footnote}</p>
      </div>
    </section>
  );
}
