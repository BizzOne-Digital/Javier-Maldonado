import type { SiteConfig } from "@/lib/site-content";

// Optional: Google Business Profile URL. Add it here once the owner shares it
// (it is added to sameAs automatically).
const GOOGLE_BUSINESS_PROFILE_URL = "";

const AREAS = ["Toronto", "Etobicoke", "Mississauga", "Brampton", "Milton", "Oakville"];

export function RealEstateAgentJsonLd({ config: siteConfig }: { config: SiteConfig }) {
  const areas = Array.from(new Set([...AREAS, ...siteConfig.serviceAreas]));
  const sameAs = [
    ...Object.values(siteConfig.social),
    ...(GOOGLE_BUSINESS_PROFILE_URL ? [GOOGLE_BUSINESS_PROFILE_URL] : []),
  ].filter(Boolean);
  const languages = [
    { "@type": "Language", name: "English", alternateName: "en" },
    { "@type": "Language", name: "Spanish", alternateName: "es" },
  ];
  const address = {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.province,
    postalCode: siteConfig.address.postal,
    addressCountry: "CA",
  };
  const areaServed = areas.map((name) => ({ "@type": "City", name }));

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["RealEstateAgent", "LocalBusiness"],
        "@id": `${siteConfig.domain}/#business`,
        name: `${siteConfig.name} Real Estate`,
        url: siteConfig.domain,
        telephone: siteConfig.phone,
        email: siteConfig.email,
        image: `${siteConfig.domain}/hero.jpg`,
        address,
        areaServed,
        knowsLanguage: ["en", "es"],
        availableLanguage: languages,
        sameAs,
        founder: { "@id": `${siteConfig.domain}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteConfig.domain}/#person`,
        name: siteConfig.name,
        jobTitle: "REALTOR®",
        telephone: siteConfig.phone,
        email: siteConfig.email,
        url: siteConfig.domain,
        image: `${siteConfig.domain}/about-javier.jpg`,
        knowsLanguage: ["en", "es"],
        areaServed,
        worksFor: { "@id": `${siteConfig.domain}/#business` },
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.domain}/#website`,
        url: siteConfig.domain,
        name: `${siteConfig.name} Real Estate`,
        inLanguage: ["es", "en"],
        publisher: { "@id": `${siteConfig.domain}/#business` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
