import { setRequestLocale } from "next-intl/server";
import { getPublishedTestimonials } from "@/lib/data";
import { resolveTestimonials } from "@/lib/testimonials-data";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ObjectionsSection } from "@/components/home/ObjectionsSection";
import { MethodSection } from "@/components/home/MethodSection";
import { GuideBox } from "@/components/home/GuideBox";
import { CalculatorPreview } from "@/components/home/CalculatorPreview";
import { AreasMap } from "@/components/home/AreasMap";
import { MarketSection } from "@/components/home/MarketSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const testimonials = resolveTestimonials(
    await getPublishedTestimonials(),
    locale === "en" ? "en" : "es"
  );
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <ObjectionsSection />
      <MethodSection />
      <GuideBox />
      <CalculatorPreview />
      <AreasMap />
      <MarketSection />
      <TestimonialsSection items={testimonials} />
      <AboutSection />
      <FinalCTA />
    </>
  );
}
