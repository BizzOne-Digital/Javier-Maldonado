"use client";

import { Quote } from "lucide-react";
import { useHomeCopy } from "@/lib/home-copy";

export function ObjectionsSection() {
  const c = useHomeCopy().objections;
  return (
    <section className="bg-ivory py-14 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-bold leading-tight text-midnight md:text-4xl">
          {c.h2}
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {c.quotes.map((q) => (
            <blockquote
              key={q}
              className="flex gap-3 rounded-xl border border-copper/40 bg-white p-5 text-base text-midnight shadow-sm"
            >
              <Quote className="mt-1 h-5 w-5 shrink-0 text-copper" aria-hidden />
              <p className="leading-relaxed">&ldquo;{q}&rdquo;</p>
            </blockquote>
          ))}
        </div>
        <p className="mt-10 rounded-xl border-l-4 border-copper bg-copper/15 p-5 text-lg font-semibold leading-relaxed text-midnight">
          {c.closing}
        </p>
      </div>
    </section>
  );
}
