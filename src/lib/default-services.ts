// Default service cards, shown while the Services table is empty and importable
// into the admin with one click (Admin → Services → "Import default services").
import type { ServiceItem } from "@/lib/data";

type Def = Omit<ServiceItem, "_id">;

export const DEFAULT_SERVICES: Def[] = [
  {
    slug: "first-time-buyer",
    image: "/photo-first-time-buyer.jpg",
    order: 1,
    en: {
      title: "First-time home buyer",
      description: "A clear financial plan and step-by-step guidance from pre-approval to keys in hand.",
      content:
        "Buying your first home is a big step. Before we look at a single house, we review your situation together: status, credit, income and what you can comfortably afford.\nWith that clear, we search in Toronto, Peel and Halton, write smart offers and walk with you to signing day with your lawyer.\nIf you do not qualify yet, we build a plan together so you can qualify and buy with confidence.",
    },
    es: {
      title: "Compra de tu primera casa",
      description: "Un plan financiero claro y acompañamiento paso a paso desde la pre-aprobación hasta la entrega de llaves.",
      content:
        "Comprar tu primera casa es un gran paso. Antes de ver una sola casa, revisamos juntos tu situación: estatus, crédito, ingresos y cuánto puedes pagar con comodidad.\nCon eso claro, buscamos en Toronto, Peel y Halton, redactamos ofertas inteligentes y te acompaño hasta el día de la firma con tu abogado.\nSi hoy no calificas, armamos un plan juntos para que califiques y compres con confianza.",
    },
  },
  {
    slug: "buying-with-an-agent",
    image: "/photo-buying-agent.jpg",
    order: 2,
    en: {
      title: "Buying with an agent",
      description: "Strategic search, protected offers and professional inspections.",
      content:
        "We filter homes that fit your lifestyle and budget and avoid areas with hidden problems.\nOffers include clauses that protect your deposit, and we coordinate professional inspections before you commit.\nYou get honest advice, as if the purchase were for my own family.",
    },
    es: {
      title: "Compra con un agente",
      description: "Búsqueda estratégica, ofertas protegidas e inspecciones profesionales.",
      content:
        "Filtramos propiedades que se ajusten a tu estilo de vida y presupuesto, evitando zonas con problemas ocultos.\nLas ofertas incluyen cláusulas que protegen tu depósito y coordinamos inspecciones profesionales antes de que te comprometas.\nRecibes asesoría honesta, como si la compra fuera para mi propia familia.",
    },
  },
  {
    slug: "selling",
    image: "/photo-sell-sold.jpg",
    order: 3,
    en: {
      title: "Selling your home",
      description: "A personalized estimate and a clear plan to sell with confidence.",
      content:
        "Leave me your property details and I prepare a personalized estimate, no obligation. It is not an automated number: I review it myself and contact you.\nWe then agree on a plan to prepare, price and market your home.",
    },
    es: {
      title: "Venta de tu casa",
      description: "Una estimación personalizada y un plan claro para vender con confianza.",
      content:
        "Déjame los datos de tu propiedad y te preparo una estimación personalizada, sin compromiso. No es un número automático: lo reviso yo y te contacto.\nLuego acordamos un plan para preparar, valorar y promocionar tu casa.",
    },
  },
  {
    slug: "rentals",
    image: "/photo-rental.jpg",
    order: 4,
    en: {
      title: "Rentals",
      description: "Help renting a house or apartment in Peel and the GTA.",
      content:
        "I work rentals in Peel and the GTA. To move forward I need to see that you qualify: a credit score of 680 or higher, employment letter, pay stubs and valid ID.\nThat way neither of us wastes time.",
    },
    es: {
      title: "Alquileres",
      description: "Ayuda para rentar una casa o apartamento en Peel y el GTA.",
      content:
        "Trabajo rentas en Peel y el GTA. Para avanzar necesito ver que calificas: crédito de 680 o más, carta de empleo, talones de pago e identificación válida.\nAsí no perdemos tiempo ninguno de los dos.",
    },
  },
  {
    slug: "investing",
    image: "/photo-invest-condos.jpg",
    order: 5,
    en: {
      title: "Investing",
      description: "Property investment guidance across the west GTA.",
      content:
        "Each municipality has different rules, taxes and outlooks. I help you compare areas and numbers so you invest with data, not emotions.",
    },
    es: {
      title: "Inversión",
      description: "Orientación para invertir en propiedades en el oeste del GTA.",
      content:
        "Cada municipio tiene reglas, impuestos y proyecciones distintas. Te ayudo a comparar zonas y números para que inviertas con datos, no con emociones.",
    },
  },
];

export const DEFAULT_SERVICE_ITEMS: ServiceItem[] = DEFAULT_SERVICES.map((s, i) => ({
  ...s,
  _id: `default-${i}`,
}));
