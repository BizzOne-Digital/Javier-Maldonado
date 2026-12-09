// Real client testimonials (owner brief, 2026-12-09). Each is shown in its
// original language in both views. Used when the admin Testimonials table is
// empty; once testimonials are published in the admin panel, those win.
export interface TestimonialView {
  id: string;
  name: string;
  location: string;
  quote: string;
}

export const FALLBACK_TESTIMONIALS: TestimonialView[] = [
  {
    id: "debra-g",
    name: "Debra G.",
    location: "Meadowvale, Mississauga",
    quote:
      "We had an amazing experience working with our realtor! Javier, he helped us both sell our home and purchase our new one, making the entire process so much smoother and less stressful. He was professional, knowledgeable, responsive, and supportive every step of the way. We truly appreciated his dedication, guidance, and attention to detail throughout both transactions. We highly recommend him to anyone looking to buy or sell a home!",
  },
  {
    id: "alvaro-t",
    name: "Alvaro T.",
    location: "Meadowvale Village",
    quote:
      "Nuestra experiencia con Javier Maldonado fue simplemente excepcional de principio a fin. Desde la primera reunión nos demostró que la meta era alcanzable. Nos guio paso a paso desde ordenar las finanzas y la documentación, hasta encontrar la propiedad perfecta. Lo que más valoramos de Javier es su honestidad; te asesora como si la compra fuera para él o su propia familia. Todo el proceso con el mortgage, seguro, abogados y mudanza fluyó de manera impecable, logrando tener nuestra casa en solo 3 meses. Gracias a Javier y al equipo de Avila Group por su conocimiento, excelencia y por hacer realidad esta meta. ¡Sin duda nos vemos en la próxima compra! ¡100% recomendados!",
  },
  {
    id: "hugo-a",
    name: "Hugo A.",
    location: "Oakville",
    quote:
      "I had an excellent experience working with Javier Maldonado while finding my apartment in Oakville. His professionalism, responsiveness, and genuine commitment to helping his clients made the entire experience smooth and stress-free. I highly recommend Javier to anyone looking for a trustworthy and dedicated real estate professional.",
  },
];

interface DbTestimonial {
  _id: string;
  name: string;
  location?: string;
  en?: { quote?: string };
  es?: { quote?: string };
}

/** Admin-published testimonials win; otherwise the three real ones above. */
export function resolveTestimonials(db: DbTestimonial[], locale: "en" | "es"): TestimonialView[] {
  const mapped = db
    .map((t) => ({
      id: t._id,
      name: t.name,
      location: t.location ?? "",
      quote: (locale === "es" ? t.es?.quote || t.en?.quote : t.en?.quote || t.es?.quote) ?? "",
    }))
    .filter((t) => t.quote);
  return mapped.length ? mapped : FALLBACK_TESTIMONIALS;
}
