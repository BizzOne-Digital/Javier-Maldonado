"use client";

import { useTranslations } from "next-intl";

/**
 * Visible questions-and-answers block (answer first). The FAQPage JSON-LD is built
 * from the same text, so schema and page always match. Editable in Admin → Site Content.
 */
export function FaqBlock() {
  const t = useTranslations("pages.faq");
  const items = t.raw("items") as { heading: string; body: string }[];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.heading,
      acceptedAnswer: { "@type": "Answer", text: i.body },
    })),
  };
  return (
    <section className="bg-white py-14 md:py-20" aria-labelledby="faq-title">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <h2 id="faq-title" className="font-display text-3xl font-bold text-midnight md:text-4xl">
          {t("title")}
        </h2>
        <div className="mt-8 space-y-6">
          {items.map((i) => (
            <div key={i.heading}>
              <h3 className="font-display text-xl font-bold text-midnight">{i.heading}</h3>
              <p className="mt-2 text-base leading-relaxed text-midnight/90">{i.body}</p>
            </div>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
