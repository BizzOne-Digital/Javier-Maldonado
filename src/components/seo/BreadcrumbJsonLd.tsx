"use client";

import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/routing";
import { useSiteConfig } from "@/lib/site-context";

const LABELS: Record<string, { es: string; en: string }> = {
  about: { es: "Sobre mí", en: "About" },
  buy: { es: "Comprar", en: "Buy" },
  sell: { es: "Vender", en: "Sell" },
  rent: { es: "Alquilar", en: "Rent" },
  invest: { es: "Invertir", en: "Invest" },
  services: { es: "Servicios", en: "Services" },
  listings: { es: "Propiedades", en: "Listings" },
  areas: { es: "Zonas", en: "Areas" },
  calculators: { es: "Calculadoras", en: "Calculators" },
  mortgage: { es: "Hipoteca", en: "Mortgage" },
  purchase: { es: "Compra", en: "Purchase" },
  cmhc: { es: "Seguro CMHC", en: "CMHC Insurance" },
  "land-transfer-tax": { es: "Impuesto de transferencia", en: "Land Transfer Tax" },
  "home-worth": { es: "¿Cuánto vale tu casa?", en: "What's your home worth?" },
  resources: { es: "Actualidad", en: "News & Guides" },
  testimonials: { es: "Testimonios", en: "Testimonials" },
  booking: { es: "Reservar", en: "Book" },
  team: { es: "Equipo", en: "Team" },
  contact: { es: "Contacto", en: "Contact" },
  privacy: { es: "Privacidad", en: "Privacy" },
  terms: { es: "Términos", en: "Terms" },
  disclaimer: { es: "Aviso legal", en: "Disclaimer" },
  accessibility: { es: "Accesibilidad", en: "Accessibility" },
};

export function BreadcrumbJsonLd() {
  const locale = useLocale() === "en" ? "en" : "es";
  const pathname = usePathname();
  const { domain, name } = useSiteConfig();
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return null;

  const items = [
    { name: locale === "es" ? "Inicio" : "Home", url: `${domain}/${locale}` },
    ...segments.map((seg, i) => ({
      name: LABELS[seg]?.[locale] ?? seg,
      url: `${domain}/${locale}/${segments.slice(0, i + 1).join("/")}`,
    })),
  ];
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    name: `${name} breadcrumbs`,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
