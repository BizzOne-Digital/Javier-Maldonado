"use client";

import { ContentImage as Image } from "@/components/ui/ContentImage";
import { Check } from "lucide-react";
import { Link } from "@/i18n/routing";
import { useSiteImages } from "@/lib/site-context";
import { useHomeCopy } from "@/lib/home-copy";

export function HeroSection() {
  const images = useSiteImages();
  const c = useHomeCopy().hero;

  return (
    <section
      id="hero"
      className="relative w-full max-w-full overflow-hidden bg-midnight"
    >
      <div className="absolute inset-0">
        <Image
          src={images.heroBackground}
          alt={c.alt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-midnight/85 via-midnight/75 to-midnight/90 lg:bg-gradient-to-r lg:from-midnight/90 lg:via-midnight/70 lg:to-midnight/30" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 md:px-6 md:py-20 lg:py-28">
        <div className="max-w-2xl">
          <p className="mb-4 font-label text-sm font-semibold uppercase tracking-[0.2em] text-copper">
            {c.eyebrow}
          </p>
          <h1 className="font-display text-3xl font-bold leading-[1.15] text-white break-words sm:text-4xl lg:text-5xl">
            {c.h1}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/90 md:text-lg">
            {c.subtitle}
          </p>
          <div className="mt-8">
            <Link
              href="/booking"
              className="inline-flex w-full items-center justify-center rounded-md bg-copper px-6 py-4 text-center font-label text-base font-bold text-midnight shadow-lg shadow-black/30 transition-colors hover:bg-[#d8b56a] sm:w-auto"
            >
              {c.cta}
            </Link>
          </div>
          <ul className="mt-6 flex flex-col gap-3 text-base text-white sm:flex-row sm:gap-8">
            {c.trust.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="mt-1 h-5 w-5 shrink-0 text-copper" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
