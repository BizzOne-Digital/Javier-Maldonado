"use client";

import { useHomeCopy } from "@/lib/home-copy";

export function MethodSection() {
  const c = useHomeCopy().method;
  return (
    <section className="bg-midnight py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-bold leading-tight text-white md:text-4xl">
          {c.h2}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-base text-white/90 md:text-lg">
          {c.subtitle}
        </p>
        <ol className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {c.steps.map((step, i) => (
            <li
              key={step.title}
              className="rounded-xl border border-copper/40 bg-white/5 p-6"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-copper font-display text-lg font-bold text-midnight">
                {i + 1}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/90">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
