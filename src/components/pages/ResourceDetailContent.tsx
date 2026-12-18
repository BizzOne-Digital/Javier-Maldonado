"use client";

import { ArrowLeft, ExternalLink } from "lucide-react";
import { useLocale } from "next-intl";
import { ContentImage } from "@/components/ui/ContentImage";
import { PageTransition } from "@/components/ui/PageTransition";
import { Link } from "@/i18n/routing";
import type { ResourceListItem } from "@/lib/data";

const IMAGE_EXT = /\.(png|jpe?g|webp|gif|avif)(\?.*)?$/i;

/** Turns a muse.ai share link (/v/ID) into its embeddable form (/embed/ID). */
function toEmbed(url: string): { kind: "iframe" | "image" | "none"; src: string } {
  if (!url) return { kind: "none", src: "" };
  const muse = url.match(/^https?:\/\/(?:www\.)?muse\.ai\/(?:v|embed)\/([\w-]+)/i);
  if (muse) return { kind: "iframe", src: `https://muse.ai/embed/${muse[1]}` };
  if (IMAGE_EXT.test(url)) return { kind: "image", src: url };
  return { kind: "iframe", src: url };
}

export function ResourceDetailContent({ resource }: { resource: ResourceListItem }) {
  const locale = useLocale();
  const es = locale === "es";
  const c = (es ? resource.es : resource.en) || resource.en;
  const title = c?.title || resource.en?.title || resource.slug;
  const description = c?.description || resource.en?.description || "";
  const embed = toEmbed(resource.fileUrl || "");
  const cover = resource.image;

  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: locale,
    ...(resource.createdAt ? { datePublished: resource.createdAt } : {}),
    ...(cover ? { image: cover } : {}),
    author: { "@type": "Person", name: "Javier Maldonado" },
    publisher: { "@type": "Organization", name: "Javier Maldonado Real Estate" },
  };

  return (
    <PageTransition>
      <section className="bg-ivory py-12 md:py-16">
        <div className="mx-auto max-w-4xl px-4 md:px-6">
          <Link
            href="/resources#mercado"
            className="mb-6 inline-flex items-center gap-2 font-label text-sm font-bold uppercase tracking-wider text-copper hover:text-lake"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            {es ? "Volver a Actualidad" : "Back to News & Guides"}
          </Link>
          <h1 className="font-display text-3xl text-midnight md:text-4xl">{title}</h1>
          {description && <p className="mt-4 text-lg leading-relaxed text-slate/85">{description}</p>}

          {cover && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-midnight/5">
              <ContentImage src={cover} alt={title} fill className="object-cover" sizes="(min-width: 1024px) 896px, 100vw" priority />
            </div>
          )}

          {embed.kind === "iframe" && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl bg-midnight/5">
              <iframe
                src={embed.src}
                title={title}
                className="absolute inset-0 h-full w-full"
                allow="fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          )}
          {embed.kind === "image" && !cover && (
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-2xl">
              <ContentImage src={embed.src} alt={title} fill className="object-contain" sizes="896px" />
            </div>
          )}

          {resource.fileUrl && (
            <p className="mt-6">
              <a
                href={resource.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-label text-sm font-bold uppercase tracking-wider text-copper hover:text-lake"
              >
                {es ? "Abrir el documento original" : "Open the original document"}
                <ExternalLink className="h-4 w-4" aria-hidden />
              </a>
            </p>
          )}

          <p className="mt-10 text-base text-midnight/90">
            {es ? "Relacionado:" : "Related:"}{" "}
            <Link href="/services" className="font-bold text-copper underline">{es ? "Mis servicios" : "My services"}</Link>
            {" · "}
            <Link href="/contact" className="font-bold text-copper underline">{es ? "Contacto" : "Contact"}</Link>
          </p>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </PageTransition>
  );
}
