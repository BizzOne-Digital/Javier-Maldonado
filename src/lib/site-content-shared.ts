// Client-safe helpers (no database imports).
export const IMAGE_SLOTS = [
  { key: "logo", label: "Logo", fallback: "/logo-horizontal.svg" },
  { key: "heroBackground", label: "Home hero background", fallback: "/hero.jpg" },
  { key: "aboutImage", label: "About page photo (portrait 1200x1500)", fallback: "/about-javier.jpg" },
  { key: "buyImage", label: "Buy page photo (1200x900)", fallback: "/photo-buying-agent.jpg" },
  { key: "sellImage", label: "Sell page photo (1200x900)", fallback: "/photo-sell-sold.jpg" },
  { key: "rentImage", label: "Rent page photo (1200x900)", fallback: "/photo-rental.jpg" },
  { key: "investImage", label: "Invest page photo (1200x900)", fallback: "/photo-invest-condos.jpg" },
] as const;
export type ImageSlotKey = (typeof IMAGE_SLOTS)[number]["key"];
export type SiteImages = Record<ImageSlotKey, string>;

/** MongoDB-safe key encoding (dots are not allowed in stored object keys). */
export const encodeKey = (k: string) => k.replace(/\./g, "~");
export const decodeKey = (k: string) => k.replace(/~/g, ".");


export type Section = { heading: string; body: string };
