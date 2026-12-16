import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  const d = siteConfig.domain;
  const body = `# Javier Maldonado Real Estate

> Javier Maldonado is a Spanish- and English-speaking REALTOR® in Ontario helping first-time home buyers in Mississauga, Brampton, Etobicoke, Milton, Oakville and Toronto (Peel, Halton and the west GTA). Contact: ${siteConfig.phone}, ${siteConfig.email}.

## Key pages (Spanish)
- [Inicio](${d}/es): servicios, proceso y calculadoras
- [Servicios y preguntas frecuentes](${d}/es/services)
- [Actualidad: Mercado GTA y guías gratis](${d}/es/resources)
- [Sobre mí](${d}/es/about)
- [¿Cuánto vale tu casa?](${d}/es/home-worth)
- [Contacto](${d}/es/contact)

## Key pages (English)
- [Home](${d}/en)
- [Services and FAQ](${d}/en/services)
- [News & Guides: GTA Market and free guides](${d}/en/resources)
- [About](${d}/en/about)
- [What's your home worth?](${d}/en/home-worth)
- [Contact](${d}/en/contact)
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
