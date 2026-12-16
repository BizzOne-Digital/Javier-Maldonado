import { redirect } from "@/i18n/routing";

type Props = { params: Promise<{ locale: "en" | "es" }> };

// Home Worth is no longer a calculator: it is its own valuation request page.
export default async function LegacyHomeWorthPage({ params }: Props) {
  const { locale } = await params;
  redirect({ href: "/home-worth", locale });
}
