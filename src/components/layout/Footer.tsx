"use client";

import { ContentImage as Image } from "@/components/ui/ContentImage";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/ui/SocialIcons";
import { Link } from "@/i18n/routing";
import { useSiteConfig } from "@/lib/site-context";
import { useLocale } from "next-intl";
import {
  EMAIL,
  FOOTER_DISCLAIMER,
  PHONE_DISPLAY,
  PHONE_HREF,
  useHomeCopy,
} from "@/lib/home-copy";

const ADDRESS = "2-8 Bexhill Crt., Etobicoke, ON M9A 3A8";

export function Footer() {
  const siteConfig = useSiteConfig();
  const c = useHomeCopy().footer;
  const locale = useLocale() === "en" ? "en" : "es";

  return (
    <footer className="w-full max-w-full overflow-hidden bg-midnight text-white">
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-14 md:px-6 md:pt-16 lg:pb-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo-horizontal-blanco.svg"
                alt="Javier Maldonado Real Estate"
                width={162}
                height={44}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <Image
              src="/avila-logo-blanco.svg"
              alt="Avila Realty Group Inc., Brokerage"
              width={180}
              height={60}
              className="h-14 w-auto object-contain"
            />
            <p className="text-base font-semibold text-copper">{c.license}</p>
          </div>

          <div>
          <h2 className="mb-3 font-label text-sm font-bold uppercase tracking-[0.2em] text-copper">{c.contact}</h2>
          <ul className="space-y-3 text-base text-white/90">
            <li className="flex items-start gap-2">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-copper" aria-hidden />
              {ADDRESS}
            </li>
            <li>
              <a href={PHONE_HREF} className="flex items-center gap-2 hover:text-copper">
                <Phone className="h-4 w-4 text-copper" aria-hidden />
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-copper">
                <Mail className="h-4 w-4 text-copper" aria-hidden />
                {EMAIL}
              </a>
            </li>
          </ul>
          </div>

          <div className="space-y-5">
            <ul className="space-y-2 text-base">
              {c.legal.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-white/90 underline-offset-4 hover:text-copper hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex gap-3">
              {[
                { href: siteConfig.social.instagram, Icon: InstagramIcon, label: "Instagram" },
                { href: siteConfig.social.facebook, Icon: FacebookIcon, label: "Facebook" },
                { href: siteConfig.social.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-full border border-white/30 p-3 transition-colors hover:border-copper hover:text-copper"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Full legal disclaimer (English source text, shown in both views for now). */}
        <div className="mt-10 space-y-3 border-t border-white/20 pt-8 text-base leading-relaxed text-white/85">
          {FOOTER_DISCLAIMER[locale].map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="pt-2">{c.rights}</p>
        </div>
      </div>
    </footer>
  );
}
