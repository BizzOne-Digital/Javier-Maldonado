import { siteConfig } from "@/config/site";

// IndexNow: tells Bing (and other participating engines) about changes at once.
// The key file lives at /<key>.txt in /public.
export const INDEXNOW_KEY = process.env.INDEXNOW_KEY || "3013d3523b084d38919cb486e1ff5c22";

const PATHS = ["", "/services", "/resources", "/about", "/buy", "/sell", "/rent", "/invest", "/home-worth", "/contact"];

export async function pingIndexNow() {
  if (process.env.NODE_ENV !== "production") return;
  try {
    const host = new URL(siteConfig.domain).host;
    const urlList = (["es", "en"] as const).flatMap((l) => PATHS.map((p) => `${siteConfig.domain}/${l}${p}`));
    await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key: INDEXNOW_KEY, keyLocation: `${siteConfig.domain}/${INDEXNOW_KEY}.txt`, urlList }),
    });
  } catch {
    // never block an admin save because of a ping
  }
}
