// Homepage copy (developer manual v6). One language at a time, default Spanish.
import { useLocale } from "next-intl";

export type HomeLocale = "en" | "es";

const es = {
  header: {
    menu: [
      { href: "/buy", label: "Comprar" },
      { href: "/calculators", label: "Calculadoras" },
      { href: "/resources", label: "Actualidad" },
      { href: "/about", label: "Sobre mí" },
      { href: "/contact", label: "Contacto" },
    ],
    more: "Más",
    moreItems: [
      { href: "/sell", label: "Vender" },
      { href: "/rent", label: "Alquilar" },
      { href: "/invest", label: "Invertir" },
    ],
    cta: "Agenda tu llamada gratis",
    menuLabel: "Menú",
    closeLabel: "Cerrar",
  },
  hero: {
    eyebrow: "ASESORÍA INMOBILIARIA EN TORONTO, PEEL Y HALTON",
    h1: "Compra tu primera casa en Toronto, Peel o Halton con un plan financiero claro y cero sorpresas.",
    subtitle:
      "Te guío paso a paso desde la pre-aprobación hipotecaria hasta la entrega de llaves. Sin presiones de venta, con números transparentes y en tu idioma.",
    cta: "Agenda tu llamada de diagnóstico gratuita (15 min)",
    trust: [
      "Especialista en Toronto · Peel · Halton",
      "Asesoría 100% en español e inglés",
    ],
    alt: "Calle residencial en el GTA",
  },
  floating: { call: "Llamar", book: "Agenda tu llamada gratis" },
  trustStrip: "Especialista del GTA · Español e inglés",
  objections: {
    h2: "Comprar tu primera casa se siente como mucho. No tiene que serlo.",
    quotes: [
      "¿Cuánto necesito realmente para la inicial?",
      "¿Qué costos vienen además del precio?",
      "¿Voy a calificar, y cuánto puedo pagar realmente?",
      "¿Es tarde, o temprano, para comprar?",
    ],
    closing:
      "No necesitas todas las respuestas hoy. Solo necesitas un plan claro, y alguien honesto que te acompañe.",
  },
  method: {
    h2: "Tu camino hacia las llaves de tu casa, paso a paso",
    subtitle:
      "Un proceso estructurado para que tomes decisiones basadas en datos, no en emociones.",
    steps: [
      {
        title: "Diagnóstico y Plan Financiero",
        body: "Analizamos tu capacidad real de compra, crédito y presupuesto total (incluyendo impuestos y gastos de cierre) antes de ver una sola casa.",
      },
      {
        title: "Búsqueda Estratégica",
        body: "Filtramos propiedades en Toronto, Peel y Halton que se ajusten a tu estilo de vida y presupuesto, evitando zonas con problemas ocultos.",
      },
      {
        title: "Negociación y Protección",
        body: "Redactamos ofertas inteligentes con cláusulas que protegen tu depósito y coordinamos inspecciones profesionales.",
      },
      {
        title: "Cierre Tranquilo",
        body: "Te acompaño hasta el día de la firma con tu abogado para asegurar que todo esté en orden.",
      },
    ],
  },
  guide: {
    h2: "¿No sabes por dónde empezar o cuánto dinero necesitas realmente?",
    text: 'Descarga gratis nuestra guía práctica: "De Inquilino a Propietario en Ontario: Los 7 pasos y costos ocultos que debes conocer antes de hacer una oferta".',
    name: "Tu Nombre",
    email: "Tu Correo Electrónico",
    button: "Enviar Guía a mi Correo",
    finePrint: "Cero spam. Solo información útil para tu compra.",
    success: "Gracias. La guía estará disponible muy pronto y te la enviaremos a tu correo.",
    error: "Algo salió mal. Inténtalo de nuevo.",
    sending: "Enviando…",
  },
  calculators: {
    h2: "Conoce tus números antes de comprar.",
    subtitle: "Cuatro calculadoras, un resultado claro en cada una.",
    items: [
      { href: "/calculators/mortgage", title: "Calculadora hipotecaria", desc: "Estima tu pago mensual." },
      { href: "/calculators/purchase", title: "Calculadora de compra", desc: "Mira el dinero total que necesitas al cierre." },
      { href: "/calculators/cmhc", title: "Seguro CMHC", desc: "Estima tu prima de seguro." },
      { href: "/calculators/land-transfer-tax", title: "Impuesto de transferencia", desc: "Ontario y Toronto, calculado por ti." },
    ],
    footnote:
      "¿No sabes cómo leer los resultados? Agenda una llamada gratis y los revisamos juntos.",
  },
  areas: {
    h2: "Conocimiento local en el oeste del GTA",
    subtitle:
      "Cada municipio tiene reglas, impuestos y proyecciones distintas. Te ayudo a elegir el adecuado para ti.",
    mapLabel: "Mapa de zonas de servicio en el GTA",
    groups: [
      { region: "Toronto", cities: [{ name: "Etobicoke", detail: "Conectividad, condominios y vecindarios establecidos." }] },
      {
        region: "Peel",
        cities: [
          { name: "Mississauga", detail: "Comunidades familiares, excelentes escuelas y transporte directo." },
          { name: "Brampton", detail: "Opciones de vivienda más amplias y alto crecimiento residencial." },
        ],
      },
      { region: "Halton", cities: [{ name: "Milton y Oakville", detail: "Calidad de vida, naturaleza y plusvalía a mediano plazo." }] },
    ],
    ltt: "Nota: en Toronto aplica el doble Land Transfer Tax (municipal + provincial).",
  },
  market: {
    h2: "Entiende el mercado antes de comprar",
    subtitle: "Lo que está pasando en el mercado, en palabras claras.",
    cards: [
      "La foto del mercado del GTA este mes →",
      "¿Cuánta casa puedes pagar en 2026? →",
      "Comprar o esperar: lo que deben saber los primeros compradores →",
    ],
    button: "Leer las novedades del mercado",
  },
  testimonials: {
    h2: "Familias que ya dieron el paso con claridad",
    items: [] as { name: string; location: string; quote: string }[],
  },
  about: {
    h2: "Conoce a Javier, tu guía en el mercado del GTA",
    bio: "Javier Maldonado ayuda a primeros compradores en Toronto, Peel y Halton.",
    second: "Trabaja en inglés y español, explica cada paso en palabras claras y nunca te presiona para apurarte.",
    story: [
      "Llegué a Canadá desde Venezuela para comenzar de nuevo. Sé lo abrumador que es comprar tu primera casa aquí: demasiada información y nadie que te diga por dónde empezar.",
      "Por eso, antes de ver una sola casa, revisamos juntos tu situación: estatus, crédito, ingresos y cuánto puedes pagar. Si hoy no calificas, armamos un plan para lograrlo.",
      "Cuento con el respaldo de un equipo con más de 25 años de experiencia. Te acompaño paso a paso en Toronto, Peel y Halton.",
    ],
    button: "Agenda mi llamada de diagnóstico gratis de 15 minutos",
    alt: "Javier Maldonado",
  },
  finalCta: {
    h2: "¿Listo para saber qué tan cerca estás de tu primera casa?",
    text: "Agenda una sesión de diagnóstico de 15 minutos por videollamada o teléfono. Revisaremos tu situación actual y te llevarás una hoja de ruta clara, sin ningún compromiso de trabajar juntos.",
    button: "Agendar mi llamada de diagnóstico gratuita",
    whatsapp: "O escríbenos directo por WhatsApp al",
  },
  footer: {
    legal: [
      { href: "/disclaimer", label: "Aviso legal" },
      { href: "/privacy", label: "Política de privacidad" },
      { href: "/terms", label: "Términos de uso" },
      { href: "/accessibility", label: "Accesibilidad" },
    ],
    contact: "Contacto",
    legalLine:
      "Licensed Realtor® en Ontario · © 2026 Javier Maldonado. Todos los derechos reservados. Javier Maldonado es agente inmobiliario con licencia de Avila Realty Group Inc., Brokerage. Las comisiones, honorarios y reembolsos inmobiliarios en Ontario no están fijados por ley ni por ninguna junta inmobiliaria.",
  },
};

const en: typeof es = {
  header: {
    menu: [
      { href: "/buy", label: "Buy" },
      { href: "/calculators", label: "Calculators" },
      { href: "/resources", label: "News & Guides" },
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
    more: "More",
    moreItems: [
      { href: "/sell", label: "Sell" },
      { href: "/rent", label: "Rent" },
      { href: "/invest", label: "Invest" },
    ],
    cta: "Book your free call",
    menuLabel: "Menu",
    closeLabel: "Close",
  },
  hero: {
    eyebrow: "REAL ESTATE GUIDANCE IN TORONTO, PEEL & HALTON",
    h1: "Buy your first home in Toronto, Peel or Halton with a clear financial plan and zero surprises.",
    subtitle:
      "Step-by-step guidance from mortgage pre-approval to keys in hand. No sales pressure, transparent numbers, in your language.",
    cta: "Book your free 15-minute diagnostic call",
    trust: ["GTA Specialist", "Guidance in English and Spanish"],
    alt: "Residential street in the GTA",
  },
  floating: { call: "Call", book: "Book your free call" },
  trustStrip: "GTA Specialist · English & Spanish",
  objections: {
    h2: "Buying your first home feels like a lot. It doesn't have to.",
    quotes: [
      "How much do I really need for a down payment?",
      "What costs come on top of the price?",
      "Will I qualify — and what can I actually afford?",
      "Am I too late, or too early, to buy?",
    ],
    closing:
      "You don't need all the answers today. You just need a clear plan, and someone honest to walk you through it.",
  },
  method: {
    h2: "Your path to the keys of your home, step by step",
    subtitle: "A structured process so you decide with data, not emotions.",
    steps: [
      {
        title: "Financial Diagnosis & Plan",
        body: "We look at your real buying power, credit and full budget (including taxes and closing costs) before you see a single house.",
      },
      {
        title: "Strategic Search",
        body: "We filter homes in Toronto, Peel and Halton that fit your lifestyle and budget, avoiding areas with hidden problems.",
      },
      {
        title: "Negotiation & Protection",
        body: "We write smart offers with clauses that protect your deposit and coordinate professional inspections.",
      },
      {
        title: "A Calm Closing",
        body: "I walk with you to signing day with your lawyer to make sure everything is in order.",
      },
    ],
  },
  guide: {
    h2: "Not sure where to start, or how much money you really need?",
    text: 'Download our free practical guide: "From Renter to Owner in Ontario: The 7 steps and hidden costs you must know before making an offer".',
    name: "Your Name",
    email: "Your Email",
    button: "Send the Guide to My Email",
    finePrint: "Zero spam. Only useful information for your purchase.",
    success: "Thank you. The guide will be available very soon and we will send it to your email.",
    error: "Something went wrong. Please try again.",
    sending: "Sending…",
  },
  calculators: {
    h2: "Know Your Numbers Before You Buy.",
    subtitle: "Four calculators, one clear result in each.",
    items: [
      { href: "/calculators/mortgage", title: "Mortgage Calculator", desc: "Estimate your monthly payment." },
      { href: "/calculators/purchase", title: "Purchase Calculator", desc: "See the total cash you need at closing." },
      { href: "/calculators/cmhc", title: "CMHC Insurance", desc: "Estimate your insurance premium." },
      { href: "/calculators/land-transfer-tax", title: "Land Transfer Tax", desc: "Ontario and Toronto, calculated for you." },
    ],
    footnote:
      "Not sure how to read the results? Book a free call and we'll go through them together.",
  },
  areas: {
    h2: "Local knowledge across the west GTA",
    subtitle:
      "Each municipality has different rules, taxes and outlooks. I help you choose the right one for you.",
    mapLabel: "Map of GTA service areas",
    groups: [
      { region: "Toronto", cities: [{ name: "Etobicoke", detail: "Connectivity, condos and established neighbourhoods." }] },
      {
        region: "Peel",
        cities: [
          { name: "Mississauga", detail: "Family communities, great schools and direct transit." },
          { name: "Brampton", detail: "Larger housing options and strong residential growth." },
        ],
      },
      { region: "Halton", cities: [{ name: "Milton & Oakville", detail: "Quality of life, nature and mid-term appreciation." }] },
    ],
    ltt: "Note: Toronto has a double Land Transfer Tax (municipal + provincial).",
  },
  market: {
    h2: "Understand the market before you buy",
    subtitle: "What's happening in the market, in plain words.",
    cards: [
      "This month's GTA market snapshot →",
      "How much house can you afford in 2026? →",
      "Buying vs. waiting: what first-timers should know →",
    ],
    button: "Read the market updates",
  },
  testimonials: {
    h2: "Families who already took the step with clarity",
    items: [] as { name: string; location: string; quote: string }[],
  },
  about: {
    h2: "Meet Javier, your guide through the GTA market",
    bio: "Javier Maldonado helps first-time buyers across Toronto, Peel and Halton.",
    second: "He works in English and Spanish, explains every step in plain language, and never pushes you to rush.",
    story: [
      "I came to Canada from Venezuela to start over. I know how overwhelming it is to buy your first home here: too much information and no one to tell you where to start.",
      "That's why, before you see a single house, we review your situation together: status, credit, income, and how much you can pay. If you don't qualify today, we build a plan to get there.",
      "I have the backing of a team with more than 25 years of experience. I walk with you step by step in Toronto, Peel and Halton.",
    ],
    button: "Book my free 15-minute diagnostic call",
    alt: "Javier Maldonado",
  },
  finalCta: {
    h2: "Ready to find out how close you are to your first home?",
    text: "Book a free 15-minute diagnostic session by video call or phone. We'll review your current situation and you'll leave with a clear roadmap, with no obligation to work together.",
    button: "Book my free diagnostic call",
    whatsapp: "Or message us directly on WhatsApp at",
  },
  footer: {
    legal: [
      { href: "/disclaimer", label: "Disclaimer" },
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Use" },
      { href: "/accessibility", label: "Accessibility" },
    ],
    contact: "Contact",
    legalLine:
      "Licensed Realtor® en Ontario · © 2026 Javier Maldonado. All rights reserved. Javier Maldonado is a licensed Real Estate Salesperson with Avila Realty Group Inc., Brokerage. Commission rates, service fees, and rebates in Ontario are not fixed by law or by any real estate board.",
  },
};

export const homeCopy: Record<HomeLocale, typeof es> = { es, en };

export const PHONE_DISPLAY = "+1 (647) 638-4303";
export const PHONE_HREF = "tel:+16476384303";
export const WHATSAPP_HREF = "https://wa.me/16476384303";
export const EMAIL = "jamaldonado@live.ca";

export const FOOTER_DISCLAIMER: Record<HomeLocale, string[]> = {
  en: [
    "The information on this website is provided for general informational purposes only. Property information is believed to be accurate but is not guaranteed and should be independently verified. Market data, prices and trends describe the past and present market and are not a promise of future results. Mortgage calculator results are estimates only and are not a mortgage approval or a commitment to lend.",
    "This website is not intended to solicit properties currently listed for sale or lease.",
    "Nothing on this website constitutes financial, mortgage, tax, or legal advice.",
  ],
  es: [
    "La información de este sitio web se proporciona únicamente con fines informativos generales. Se considera que la información de las propiedades es precisa, pero no está garantizada y debe verificarse de forma independiente. Los datos, precios y tendencias del mercado describen el mercado pasado y actual y no son una promesa de resultados futuros. Los resultados de las calculadoras hipotecarias son solo estimaciones y no constituyen una aprobación hipotecaria ni un compromiso de préstamo.",
    "Este sitio web no pretende solicitar propiedades que se encuentren actualmente listadas para la venta o el alquiler.",
    "Nada de lo contenido en este sitio web constituye asesoramiento financiero, hipotecario, fiscal o legal.",
  ],
};

export const CALCULATOR_DISCLAIMER: Record<HomeLocale, string> = {
  es: "Estas calculadoras son solo con fines educativos y no constituyen una aprobación hipotecaria, asesoría financiera ni una garantía de tasas o montos. Las tasas, términos, primas de seguro, impuestos y costos de cierre reales pueden variar según el prestamista, la aseguradora, el municipio y tu situación personal. Confirma siempre las cifras con tu profesional hipotecario, tu abogado y las autoridades correspondientes antes de tomar decisiones.",
  en: "These calculators are for educational purposes only and are not a mortgage approval, financial advice, or a guarantee of rates or amounts. Actual rates, terms, insurance premiums, taxes and closing costs may vary by lender, insurer, municipality and your personal situation. Always confirm figures with your mortgage professional, your lawyer and the relevant authorities before making decisions.",
};

export const CALCULATOR_ICONS: Record<string, string> = {
  mortgage: "/icons/calc-hipotecaria.svg",
  purchase: "/icons/calc-compra.svg",
  cmhc: "/icons/calc-cmhc.svg",
  "land-transfer-tax": "/icons/calc-impuesto.svg",
};

export const SITE_DISCLAIMER_ES =
  "Los resultados son estimaciones únicamente con fines informativos generales y no constituyen asesoramiento financiero, hipotecario, legal ni fiscal. Las reglas y las tasas pueden cambiar. Confirma todos los montos con profesionales calificados y fuentes oficiales.";

/** Owner's Google Calendar appointment page (booking). */
export const GOOGLE_CALENDAR_URL =
  "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ2K2QMHhAKiUEr6VeRbt2kOhPZl-zzdcWvDB5Lvjf3ulzj8Qlzs1Y6hjO0Fm5d-W2gluj141WPm";

export function useHomeCopy() {
  const locale = useLocale() as HomeLocale;
  return homeCopy[locale] ?? homeCopy.es;
}
