import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import {
  getMessages,
  getTranslations,
  setRequestLocale,
} from "next-intl/server";
import { notFound } from "next/navigation";
import { League_Spartan, Libre_Baskerville } from "next/font/google";
import { routing } from "@/i18n/routing";
import {
  applyOverrides,
  getContentOverrides,
  getSiteConfig,
  getSiteImages,
} from "@/lib/site-content";
import { SiteContextProvider } from "@/lib/site-context";
import { Providers } from "@/components/providers/Providers";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileCTA } from "@/components/layout/MobileCTA";
import { RealEstateAgentJsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  variable: "--font-league-spartan",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  const siteConfig = await getSiteConfig();

  return {
    title: {
      default: t("siteTitle"),
      template: `%s | ${siteConfig.title}`,
    },
    description: t("siteDescription"),
    metadataBase: new URL(siteConfig.domain),
    openGraph: {
      title: t("siteTitle"),
      description: t("siteDescription"),
      url: `${siteConfig.domain}/${locale}`,
      siteName: siteConfig.title,
      locale: locale === "es" ? "es_CA" : "en_CA",
      type: "website",
    },
    alternates: {
      canonical: `${siteConfig.domain}/${locale}`,
      languages: {
        en: `${siteConfig.domain}/en`,
        es: `${siteConfig.domain}/es`,
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "es")) {
    notFound();
  }

  setRequestLocale(locale);
  const baseMessages = await getMessages();
  const [siteConfig, images, overrides] = await Promise.all([
    getSiteConfig(),
    getSiteImages(),
    getContentOverrides(),
  ]);
  const messages = applyOverrides(
    baseMessages as unknown as Record<string, unknown>,
    overrides[locale as "en" | "es"]
  ) as unknown as typeof baseMessages;
  const labelOverrides = { en: {}, es: {} } as Record<"en" | "es", Record<string, import("@/lib/site-content").OverrideValue>>;
  for (const l of ["en", "es"] as const) {
    for (const [k, v] of Object.entries(overrides[l])) {
      if (k.startsWith("labels.")) labelOverrides[l][k.slice(7)] = v;
    }
  }

  return (
    <div
      className={`site-shell ${leagueSpartan.variable} ${libreBaskerville.variable} flex min-h-full w-full max-w-full flex-col overflow-x-clip antialiased bg-ivory text-midnight`}
    >
      <NextIntlClientProvider messages={messages}>
        <SiteContextProvider value={{ siteConfig, labelOverrides, images }}>
        <RealEstateAgentJsonLd config={siteConfig} />
        <BreadcrumbJsonLd />
        <Providers>
          <>
            <a href="#main" className="skip-link">
              Skip to content
            </a>
            <Header />
            <main id="main" className="flex-1 w-full max-w-full overflow-x-clip">
              {children}
            </main>
            <Footer />
            <MobileCTA />
          </>
        </Providers>
        </SiteContextProvider>
      </NextIntlClientProvider>
    </div>
  );
}
