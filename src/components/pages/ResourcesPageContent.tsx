"use client";

import { motion } from "framer-motion";
import { FileText } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ContentImage } from "@/components/ui/ContentImage";
import { PageHero } from "@/components/ui/PageHero";
import { PageTransition } from "@/components/ui/PageTransition";
import { GradientCard } from "@/components/ui/GradientCard";
import { GuideRequestForm } from "@/components/forms/GuideRequestForm";
import { FaqBlock } from "@/components/seo/FaqBlock";
import { Link } from "@/i18n/routing";

interface ResourceItem {
  _id: string;
  slug: string;
  fileUrl?: string;
  image?: string;
  category?: "market" | "guide";
  createdAt?: string;
  en: { title: string; description: string };
  es: { title: string; description: string };
}

interface ResourcesPageContentProps {
  resources: ResourceItem[];
}

const IMAGE_EXT = /\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i;

function ResourceGrid({
  items,
  locale,
  actionLabel,
  byEmail = false,
}: {
  items: ResourceItem[];
  locale: string;
  actionLabel: string;
  byEmail?: boolean;
}) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((resource, i) => {
        const primary = locale === "es" ? resource.es : resource.en;
        const content = {
          title: primary?.title || resource.en?.title || resource.slug,
          description: primary?.description || resource.en?.description || "",
        };
        const preview =
          resource.image || (resource.fileUrl && IMAGE_EXT.test(resource.fileUrl) ? resource.fileUrl : "");
        return (
          <motion.div
            key={resource._id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
          >
            <GradientCard tilt={false} className="h-full overflow-hidden">
              {preview ? (
                <div className="relative -mx-6 -mt-6 mb-5 aspect-[4/3] overflow-hidden">
                  <ContentImage
                    src={preview}
                    alt={content.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 33vw, 100vw"
                  />
                </div>
              ) : (
                <FileText className="mb-4 h-8 w-8 text-lake" aria-hidden />
              )}
              <h3 className="mb-2 font-display text-xl text-midnight">{content.title}</h3>
              <p className="mb-4 text-base text-slate/80">{content.description}</p>
              {byEmail ? (
                <details className="group">
                  <summary className="cursor-pointer font-label text-sm font-bold uppercase tracking-wider text-copper hover:text-lake">
                    {actionLabel}
                  </summary>
                  <div className="mt-4">
                    <GuideRequestForm resourceSlug={resource.slug} source={`guide-${resource.slug}`} />
                  </div>
                </details>
              ) : resource.fileUrl && (
                <a
                  href={resource.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-sm font-bold uppercase tracking-wider text-copper hover:text-lake"
                >
                  {actionLabel}
                </a>
              )}
            </GradientCard>
          </motion.div>
        );
      })}
    </div>
  );
}

export function ResourcesPageContent({ resources }: ResourcesPageContentProps) {
  const locale = useLocale();
  const t = useTranslations("pages.resources");

  const articleLd = {
    "@context": "https://schema.org",
    "@graph": resources.map((r) => ({
      "@type": "Article",
      headline: (locale === "es" ? r.es?.title : r.en?.title) || r.en?.title || r.slug,
      description: (locale === "es" ? r.es?.description : r.en?.description) || r.en?.description || "",
      inLanguage: locale,
      ...(r.createdAt ? { datePublished: r.createdAt } : {}),
      author: { "@type": "Person", name: "Javier Maldonado" },
      publisher: { "@type": "Organization", name: "Javier Maldonado Real Estate" },
    })),
  };

  const market = resources.filter((r) => r.category === "market");
  const guides = resources.filter((r) => r.category !== "market");

  return (
    <PageTransition>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} compact />

      <section id="mercado" className="scroll-mt-28 bg-ivory py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-display text-3xl text-midnight md:text-4xl">{t("marketTitle")}</h2>
          <p className="mb-8 mt-3 text-lg text-slate/80">{t("marketSubtitle")}</p>
          {market.length === 0 ? (
            <p className="py-8 text-lg text-slate/70">{t("empty")}</p>
          ) : (
            <ResourceGrid items={market} locale={locale} actionLabel={t("open")} />
          )}
        </div>
      </section>

      <section id="guias" className="scroll-mt-28 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="font-display text-3xl text-midnight md:text-4xl">{t("guidesTitle")}</h2>
          <p className="mb-8 mt-3 text-lg text-slate/80">{t("guidesSubtitle")}</p>
          {guides.length === 0 ? (
            <p className="py-8 text-lg text-slate/70">{t("empty")}</p>
          ) : (
            <ResourceGrid items={guides} locale={locale} actionLabel={t("receive")} byEmail />
          )}

          <p className="mt-12 text-base text-midnight/90">
            {t("related")}{" "}
            <Link href="/services" className="font-bold text-copper underline">{t("relatedServices")}</Link>
            {" · "}
            <Link href="/contact" className="font-bold text-copper underline">{t("relatedContact")}</Link>
          </p>
        </div>
      </section>
      <FaqBlock />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
    </PageTransition>
  );
}
