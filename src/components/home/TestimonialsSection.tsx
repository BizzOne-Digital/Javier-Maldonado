"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useLocale } from "next-intl";
import { useHomeCopy } from "@/lib/home-copy";
import type { TestimonialView } from "@/lib/testimonials-data";

export function TestimonialsSection({ items }: { items: TestimonialView[] }) {
  const c = useHomeCopy().testimonials;
  const es = useLocale() !== "en";
  const [index, setIndex] = useState(0);
  const current = items[index];
  const next = () => setIndex((i) => (i + 1) % items.length);
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);

  return (
    <section className="bg-midnight py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-6">
        <h2 className="font-display text-3xl font-bold leading-tight text-white md:text-4xl">
          {c.h2}
        </h2>
        <blockquote className="mx-auto mt-10 max-w-2xl" aria-live="polite">
          <Quote className="mx-auto mb-5 h-9 w-9 text-copper" aria-hidden />
          <p className="font-display text-xl leading-relaxed text-white md:text-2xl">
            &ldquo;{current.quote}&rdquo;
          </p>
          {current.name && (
            <footer className="mt-5 text-base text-white">
              <cite className="font-bold not-italic text-copper">{current.name}</cite>
              {current.location && <span className="text-white/90"> · {current.location}</span>}
            </footer>
          )}
        </blockquote>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button type="button" onClick={prev} aria-label={es ? "Anterior" : "Previous"} className="rounded-full border border-white/40 p-3 text-white hover:border-copper hover:text-copper">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`${es ? "Testimonio" : "Testimonial"} ${i + 1}`}
                className={`h-3 w-3 rounded-full ${i === index ? "bg-copper" : "bg-white/40"}`}
              />
            ))}
          </div>
          <button type="button" onClick={next} aria-label={es ? "Siguiente" : "Next"} className="rounded-full border border-white/40 p-3 text-white hover:border-copper hover:text-copper">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
