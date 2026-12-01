"use client";

import { useHomeCopy } from "@/lib/home-copy";

export function TrustStrip() {
  const text = useHomeCopy().trustStrip;
  return (
    <section className="w-full bg-midnight px-4 py-4 text-center">
      <p className="font-label text-base font-semibold tracking-wide text-white">
        {text}
      </p>
    </section>
  );
}
