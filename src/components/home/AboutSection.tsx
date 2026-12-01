"use client";

import { ContentImage as Image } from "@/components/ui/ContentImage";
import { Link } from "@/i18n/routing";
import { useHomeCopy } from "@/lib/home-copy";

export function AboutSection() {
  const c = useHomeCopy().about;
  return (
    <section className="bg-ivory py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:px-6 lg:grid-cols-[2fr_3fr]">
        <Image
          src="/headshot.png"
          alt={c.alt}
          width={2160}
          height={1731}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="h-auto w-full rounded-2xl object-cover shadow-lg"
        />
        <div>
          <h2 className="font-display text-3xl font-bold leading-tight text-midnight md:text-4xl">
            {c.h2}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-midnight">{c.bio}</p>
          <p className="mt-3 text-base leading-relaxed text-midnight">{c.second}</p>
          <div className="mt-5 space-y-3 border-l-4 border-copper pl-4">
            {c.story.map((p) => (
              <p key={p} className="text-base leading-relaxed text-midnight">{p}</p>
            ))}
          </div>
          <Link
            href="/booking"
            className="mt-7 inline-flex items-center justify-center rounded-md bg-copper px-6 py-4 text-center font-label text-base font-bold text-midnight transition-colors hover:bg-[#d8b56a]"
          >
            {c.button}
          </Link>
        </div>
      </div>
    </section>
  );
}
