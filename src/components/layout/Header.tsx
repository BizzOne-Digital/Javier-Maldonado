"use client";

import { useEffect, useState } from "react";
import { ContentImage as Image } from "@/components/ui/ContentImage";
import { AnimatePresence, motion } from "framer-motion";
import { useLocale } from "next-intl";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { useSiteImages } from "@/lib/site-context";
import { PHONE_DISPLAY, PHONE_HREF, useHomeCopy } from "@/lib/home-copy";
import { cn } from "@/lib/utils";

export function Header() {
  const images = useSiteImages();
  const locale = useLocale();
  const c = useHomeCopy().header;
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const switchLocale = (next: "en" | "es") => {
    router.replace(pathname, { locale: next });
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const linkClass = (href: string) =>
    cn(
      "font-label text-[15px] font-semibold transition-colors",
      isActive(href) ? "text-midnight underline decoration-copper decoration-2 underline-offset-8" : "text-midnight hover:text-copper"
    );

  const toggle = (
    <div className="flex items-center gap-1 font-label text-[15px] font-semibold" aria-label="Language">
      {(["en", "es"] as const).map((loc, i) => (
        <span key={loc} className="flex items-center gap-1">
          {i > 0 && <span className="text-midnight/40">|</span>}
          <button
            type="button"
            onClick={() => switchLocale(loc)}
            aria-pressed={locale === loc}
            className={cn(
              "px-1 uppercase transition-colors hover:text-copper",
              locale === loc ? "text-midnight underline decoration-copper decoration-2 underline-offset-4" : "text-midnight/70"
            )}
          >
            {loc}
          </button>
        </span>
      ))}
    </div>
  );

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full max-w-full border-b border-midnight/10 bg-white transition-shadow duration-300",
          scrolled && "shadow-md shadow-midnight/10"
        )}
      >
        <div className="mx-auto flex w-full min-w-0 max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-6">
          <Link href="/" className="relative z-10 flex min-w-0 shrink-0 items-center">
            <Image
              src={images.logo}
              alt="Javier Maldonado Real Estate"
              width={162}
              height={44}
              priority
              className="h-11 w-auto object-contain xl:h-[54px]"
            />
          </Link>

          <nav className="hidden items-center gap-5 whitespace-nowrap xl:flex" aria-label="Main">
            {c.menu.map((link) => (
              <Link key={link.label} href={link.href} className={linkClass(link.href)}>
                {link.label}
              </Link>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setMoreOpen(true)}
              onMouseLeave={() => setMoreOpen(false)}
            >
              <button
                type="button"
                aria-expanded={moreOpen}
                aria-haspopup="true"
                onClick={() => setMoreOpen((v) => !v)}
                className="flex items-center gap-1 font-label text-[15px] font-semibold text-midnight hover:text-copper"
              >
                {c.more}
                <ChevronDown className="h-4 w-4" aria-hidden />
              </button>
              {moreOpen && (
                <div className="absolute right-0 top-full w-44 rounded-lg border border-midnight/10 bg-white p-2 shadow-lg">
                  {c.moreItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className="block rounded-md px-3 py-2 font-label text-[15px] font-semibold text-midnight hover:bg-copper/20"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </nav>

          <div className="hidden items-center gap-4 whitespace-nowrap xl:flex">
            {toggle}
            <a
              href={PHONE_HREF}
              className="flex items-center gap-1.5 font-label text-[15px] font-semibold text-midnight hover:text-copper"
            >
              <Phone className="h-4 w-4 text-copper" aria-hidden />
              {PHONE_DISPLAY}
            </a>
            <Link
              href="/booking"
              className="shrink-0 rounded-md bg-copper px-4 py-2.5 font-label text-[15px] font-bold text-midnight shadow-md transition-colors hover:bg-[#d8b56a]"
            >
              {c.cta}
            </Link>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            {toggle}
            <button
              type="button"
              className="relative z-10 p-2 text-midnight"
              onClick={() => setMobileOpen(true)}
              aria-label={c.menuLabel}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[60] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-midnight/80 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white p-6"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
              aria-label="Mobile"
            >
              <div className="mb-6 flex items-center justify-between">
                <Image
                  src={images.logo}
                  alt="Javier Maldonado Real Estate"
                  width={162}
                  height={44}
                  className="h-11 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-midnight"
                  aria-label={c.closeLabel}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="flex-1 space-y-1 overflow-y-auto">
                {[...c.menu, ...c.moreItems].map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-lg px-3 py-3 font-label text-lg font-semibold text-midnight hover:bg-copper/20"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="mt-6 space-y-4 border-t border-midnight/10 pt-6">
                <a href={PHONE_HREF} className="flex items-center gap-3 font-semibold text-midnight">
                  <Phone className="h-5 w-5 text-copper" aria-hidden />
                  {PHONE_DISPLAY}
                </a>
                <Link
                  href="/booking"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full rounded-md bg-copper py-3 text-center font-label text-base font-bold text-midnight"
                >
                  {c.cta}
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
