"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ContentImage } from "@/components/ui/ContentImage";
import { CALCULATOR_DISCLAIMER, CALCULATOR_ICONS } from "@/lib/home-copy";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { PageHero } from "@/components/ui/PageHero";
import { PageTransition } from "@/components/ui/PageTransition";
import { GradientCard } from "@/components/ui/GradientCard";

const calculators = [
  { href: "/calculators/mortgage", titleKey: "mortgageTitle", key: "mortgageDesc", icon: "mortgage" },
  { href: "/calculators/purchase", titleKey: "purchaseTitle", key: "purchaseDesc", icon: "purchase" },
  { href: "/calculators/cmhc", titleKey: "cmhcTitle", key: "cmhcDesc", icon: "cmhc" },
  { href: "/calculators/land-transfer-tax", titleKey: "landTransferTitle", key: "landTransferDesc", icon: "land-transfer-tax" },
] as const;

export function CalculatorsIndexContent() {
  const locale = useLocale() === "en" ? "en" : "es";
  const t = useTranslations("pages.calculators");

  return (
    <PageTransition>
      <PageHero eyebrow={t("eyebrow")} title={t("title")} subtitle={t("subtitle")} compact />

      <section className="py-16 md:py-24 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {calculators.map(({ href, titleKey, key, icon }, i) => (
              <motion.div
                key={href}
                className="h-full"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <Link href={href} className="block h-full">
                  <GradientCard tilt={false} className="h-full group cursor-pointer">
                    <div className="flex h-full flex-col">
                      <ContentImage src={CALCULATOR_ICONS[icon]} alt="" width={48} height={48} className="mb-4 h-12 w-12 shrink-0" aria-hidden />
                      <h3 className="mb-2 font-display text-xl text-midnight">
                        {t(titleKey)}
                      </h3>
                      <p className="mb-6 flex-1 text-sm leading-relaxed text-slate/85 md:text-base">
                        {t(key)}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-2 font-label text-xs uppercase tracking-wider text-copper transition-colors group-hover:text-lake">
                        {locale === "es" ? "Abrir" : "Open"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </GradientCard>
                </Link>
              </motion.div>
            ))}
          </div>

          <p className="mt-12 max-w-3xl text-sm text-slate/60">{CALCULATOR_DISCLAIMER[locale]}</p>
        </div>
      </section>
    </PageTransition>
  );
}
