"use client";

import { GuideRequestForm } from "@/components/forms/GuideRequestForm";
import { useLocale } from "next-intl";
import { useHomeCopy } from "@/lib/home-copy";

/**
 * Free-guide box. Sends the current campaign guide (chosen in Admin → Resources)
 * to the visitor's email after name, email and phone are captured.
 */
export function GuideBox({ guideTitle }: { guideTitle?: string }) {
  const c = useHomeCopy().guide;
  const locale = useLocale();
  const text = guideTitle
    ? locale === "en"
      ? `Download our free practical guide: "${guideTitle}".`
      : `Descarga gratis nuestra guía práctica: "${guideTitle}".`
    : c.text;
  return (
    <section className="bg-ivory px-4 py-14 md:px-6 md:py-20">
      <div className="mx-auto max-w-3xl rounded-2xl bg-midnight p-6 text-center shadow-xl md:p-10">
        <h2 className="font-display text-2xl font-bold leading-tight text-white md:text-3xl">
          {c.h2}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-white/90">{text}</p>
        <div className="mt-8">
          <GuideRequestForm source="home-guide-box" dark buttonLabel={c.button} />
        </div>
        <p className="mt-4 text-base text-white/80">{c.finePrint}</p>
      </div>
    </section>
  );
}
