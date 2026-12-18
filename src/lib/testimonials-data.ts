// Real client testimonials (owner brief, 2026-12-09). Each is shown in its
// original language in both views. Used when the admin Testimonials table is
// empty; once testimonials are published in the admin panel, those win.
export interface TestimonialView {
  id: string;
  name: string;
  location: string;
  quote: string;
}

interface FallbackTestimonial {
  id: string;
  name: string;
  location: string;
  quote: { en: string; es: string };
}

// The original wording is kept in its own language; the other language is a
// translation (to be approved by the owner).
export const FALLBACK_TESTIMONIALS: FallbackTestimonial[] = [
  {
    id: "debra-g",
    name: "Debra G.",
    location: "Meadowvale, Mississauga",
    quote: {
      en: "We had an amazing experience working with our realtor! Javier helped us both sell our home and purchase our new one, making the entire process so much smoother and less stressful. He was professional, knowledgeable, responsive, and supportive every step of the way. We truly appreciated his dedication, guidance, and attention to detail throughout both transactions. We highly recommend him to anyone looking to buy or sell a home!",
      es: "¡Tuvimos una experiencia increíble trabajando con nuestro realtor! Javier nos ayudó a vender nuestra casa y a comprar la nueva, haciendo todo el proceso mucho más fluido y menos estresante. Fue profesional, conocedor, atento y nos apoyó en cada paso. Apreciamos de verdad su dedicación, su guía y su atención al detalle durante ambas transacciones. ¡Lo recomendamos a cualquiera que quiera comprar o vender una casa!",
    },
  },
  {
    id: "alvaro-t",
    name: "Alvaro T.",
    location: "Meadowvale Village",
    quote: {
      es: "Nuestra experiencia con Javier Maldonado fue simplemente excepcional de principio a fin. Desde la primera reunión nos demostró que la meta era alcanzable. Nos guio paso a paso desde ordenar las finanzas y la documentación, hasta encontrar la propiedad perfecta. Lo que más valoramos de Javier es su honestidad; te asesora como si la compra fuera para él o su propia familia. Todo el proceso con la hipoteca, seguro, abogados y mudanza fluyó de manera impecable, logrando tener nuestra casa en solo 3 meses. Gracias a Javier y al equipo de Avila Realty Group por su conocimiento, excelencia y por hacer realidad esta meta. ¡Sin duda nos vemos en la próxima compra! ¡100% recomendados!",
      en: "Our experience with Javier Maldonado was simply exceptional from start to finish. From our first meeting he showed us the goal was achievable. He guided us step by step, from getting our finances and paperwork in order to finding the perfect property. What we value most about Javier is his honesty; he advises you as if the purchase were for him or his own family. The whole process with the mortgage, insurance, lawyers and the move went flawlessly, and we had our home in just 3 months. Thank you to Javier and the Avila Realty Group team for their knowledge, excellence and for making this goal a reality. We will definitely see you at our next purchase! 100% recommended!",
    },
  },
  {
    id: "hugo-a",
    name: "Hugo A.",
    location: "Oakville",
    quote: {
      en: "I had an excellent experience working with Javier Maldonado while finding my apartment in Oakville. His professionalism, responsiveness, and genuine commitment to helping his clients made the entire experience smooth and stress-free. I highly recommend Javier to anyone looking for a trustworthy and dedicated real estate professional.",
      es: "Tuve una excelente experiencia trabajando con Javier Maldonado para encontrar mi apartamento en Oakville. Su profesionalismo, su rapidez de respuesta y su compromiso genuino con ayudar a sus clientes hicieron que toda la experiencia fuera fluida y sin estrés. Recomiendo a Javier a cualquiera que busque un profesional inmobiliario confiable y dedicado.",
    },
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
  const fallback = FALLBACK_TESTIMONIALS.map((t) => ({ id: t.id, name: t.name, location: t.location, quote: t.quote[locale] }));
  const mapped = db
    .map((t) => ({
      id: t._id,
      name: t.name,
      location: t.location ?? "",
      quote: (locale === "es" ? t.es?.quote || t.en?.quote : t.en?.quote || t.es?.quote) ?? "",
    }))
    .filter((t) => t.quote);
  return mapped.length ? mapped : fallback;
}
