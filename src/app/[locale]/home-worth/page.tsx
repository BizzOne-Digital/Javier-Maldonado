import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { createPageMetadata } from "@/lib/metadata";
import { formsCopy } from "@/lib/forms-copy";
import { HomeWorthPageContent } from "@/components/pages/HomeWorthPageContent";

type Props = { params: Promise<{ locale: "en" | "es" }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return createPageMetadata({
    title: formsCopy[locale].homeTitle,
    description: formsCopy[locale].homeText,
    path: "/home-worth",
    locale,
  });
}

export default async function HomeWorthPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <HomeWorthPageContent />;
}
