"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { Link } from "@/i18n/routing";
import { PHONE_HREF, useHomeCopy } from "@/lib/home-copy";

/**
 * Mobile-only floating bar. Appears only after the user scrolls past the hero
 * (the element with id="hero"). On pages without a hero it shows right away.
 */
export function MobileCTA() {
  const c = useHomeCopy().floating;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("hero");
      setVisible(hero ? hero.getBoundingClientRect().bottom <= 0 : true);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 box-border w-full max-w-full overflow-hidden p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pointer-events-none lg:hidden">
      <div className="pointer-events-auto mx-auto flex w-full min-w-0 max-w-lg items-center gap-3 rounded-2xl border border-white/15 bg-midnight/95 p-2 shadow-2xl shadow-midnight/40 backdrop-blur-xl">
        <a
          href={PHONE_HREF}
          className="flex shrink-0 items-center justify-center gap-2 px-3 py-3 font-label text-base font-semibold text-white"
        >
          <Phone className="h-4 w-4 shrink-0 text-copper" aria-hidden />
          {c.call}
        </a>
        <Link
          href="/booking"
          className="min-w-0 flex-1 rounded-xl bg-copper px-3 py-3 text-center font-label text-base font-bold text-midnight"
        >
          {c.book}
        </Link>
      </div>
    </div>
  );
}
