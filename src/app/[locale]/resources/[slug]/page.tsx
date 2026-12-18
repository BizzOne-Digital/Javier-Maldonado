import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { createPageMetadata } from "@/lib/metadata";
import { getResourceBySlug } from "@/lib/data";
import { ResourceDetailContent } from "@/components/pages/ResourceDetailContent";

type Props = { params: Promise<{ locale: "en" | "es"; slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const r = await getResourceBySlug(slug);
  if (!r) return {};
  const c = locale === "es" && r.es?.title ? r.es : r.en;
  return createPageMetadata({
    title: c?.title || slug,
    description: c?.description || "",
    path: `/resources/${slug}`,
    locale,
  });
}

export default async function ResourceDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const r = await getResourceBySlug(slug);
  if (!r) notFound();
  // Guides are delivered by email only: send visitors to the guides section.
  if (r.category !== "market") redirect(`/${locale}/resources#guias`);
  return <ResourceDetailContent resource={r} />;
}
