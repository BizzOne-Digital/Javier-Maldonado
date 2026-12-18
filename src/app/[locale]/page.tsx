import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getPublishedTestimonials, getCampaignGuide } from "@/lib/data";
import { resolveTestimonials } from "@/lib/testimonials-data";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ObjectionsSection } from "@/components/home/ObjectionsSection";
import { MethodSection } from "@/components/home/MethodSection";
import { GuideBox } from "@/components/home/GuideBox";
import { CalculatorPreview } from "@/components/home/CalculatorPreview";
import { AreasMap } from "@/components/home/AreasMap";
import { HomeWorthCard } from "@/components/home/HomeWorthCard";
import { MarketSection } from "@/components/home/MarketSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const es = locale !== "en";
  const title = es
    ? "Javier Maldonado | Realtor en Mississauga | Primera casa en el GTA"
    : "Javier Maldonado | Realtor in Mississauga | First Home in the GTA";
  const description = es
    ? "Realtor en español e inglés en Mississauga, Peel y Halton. Te guío paso a paso en la compra de tu primera casa en el GTA, con un plan financiero claro."
    : "Spanish- and English-speaking realtor in Mississauga, Peel and Halton. Step-by-step guidance for buying your first home in the GTA, with a clear financial plan.";
  const base = "https://javiermaldonado.ca";
  return {
    title: { absolute: title },
    description,
    openGraph: { title, description, url: `${base}/${locale}`, type: "website", locale: es ? "es_CA" : "en_CA" },
    alternates: { canonical: `${base}/${locale}`, languages: { en: `${base}/en`, es: `${base}/es` } },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const testimonials = resolveTestimonials(
    await getPublishedTestimonials(),
    locale === "en" ? "en" : "es"
  );
  const guide = await getCampaignGuide();
  const guideTitle = guide ? (locale === "en" ? guide.en : guide.es) : undefined;
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ObjectionsSection />
      <MethodSection />
      <GuideBox guideTitle={guideTitle} />
      <CalculatorPreview />
      <HomeWorthCard />
      <AreasMap />
      <MarketSection />
      <TestimonialsSection items={testimonials} />
      <AboutSection />
      <FinalCTA />
    </>
  );
}
