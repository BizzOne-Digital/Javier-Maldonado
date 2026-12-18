import Image, { type ImageProps } from "next/image";
import { resolveImageSrc, PLACEHOLDER_IMAGE } from "@/lib/image-url";

type ContentImageProps = Omit<ImageProps, "src"> & {
  src?: string | null;
};

/** Uploads and external images are served straight from their URL (no optimizer). */
function isDirect(src: string) {
  return src.startsWith("/api/uploads/") || /^https?:\/\//.test(src) || src.endsWith(".svg");
}

/**
 * Frontend image helper. Stored uploads (MongoDB), absolute URLs and SVGs are rendered
 * with a plain <img> so they always load; local assets still use next/image.
 */
export function ContentImage({ src, alt, ...props }: ContentImageProps) {
  const resolved = resolveImageSrc(typeof src === "string" ? src : "");

  if (isDirect(resolved)) {
    const { fill, className, width, height, style, priority } = props;
    const fillStyle = fill
      ? { position: "absolute" as const, inset: 0, width: "100%", height: "100%" }
      : {};
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolved}
        alt={alt || ""}
        width={fill ? undefined : (width as number | undefined)}
        height={fill ? undefined : (height as number | undefined)}
        className={className}
        style={{ ...fillStyle, ...(style as object) }}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onError={(e) => {
          const el = e.currentTarget;
          if (!el.src.endsWith(PLACEHOLDER_IMAGE)) el.src = PLACEHOLDER_IMAGE;
        }}
      />
    );
  }

  return <Image {...props} src={resolved} alt={alt || ""} />;
}
