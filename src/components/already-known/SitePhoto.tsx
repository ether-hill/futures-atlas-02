import { PHOTOS, srcFor } from "@/data/already-known/photos";
import type { Case, Photo } from "@/data/already-known/types";

/**
 * A hot-linked Commons photograph. `crossOrigin="anonymous"` is not optional:
 * CORS mode is what keeps Wikimedia's tracking cookie off the visitor (the
 * Standing Waves rule). Pair it with <PhotoCredit> wherever it appears.
 */
export function SitePhoto({
  photo,
  sizes,
  className = "",
  eager = false,
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photo.src}
      srcSet={`${srcFor(photo, 500)} 500w, ${photo.src} 960w, ${srcFor(photo, 1280)} 1280w, ${srcFor(photo, 1920)} 1920w`}
      sizes={sizes}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      crossOrigin="anonymous"
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}

/** Credit and licence. Removing it is a licence breach, not a design tidy-up. */
export function PhotoCredit({ photo, caption = false, className = "" }: { photo: Photo; caption?: boolean; className?: string }) {
  return (
    <p className={`font-mono text-[10.5px] leading-[1.6] tracking-[0.04em] text-graphite ${className}`}>
      {caption && <span className="text-ink-70">{photo.caption} </span>}
      Photo: {photo.credit} ·{" "}
      {photo.licenseUrl ? (
        <a href={photo.licenseUrl} rel="noopener license" className="underline underline-offset-2 hover:text-ink">
          {photo.license}
        </a>
      ) : (
        photo.license
      )}{" "}
      ·{" "}
      <a href={photo.sourceUrl} rel="noopener" className="underline underline-offset-2 hover:text-ink">
        Wikimedia Commons
      </a>
    </p>
  );
}

/** One credit line for a set of thumbnails (the mosaic, the matrix headers). */
export function CreditList({ cases, className = "" }: { cases: Case[]; className?: string }) {
  return (
    <p className={`font-mono text-[10px] leading-[1.7] tracking-[0.03em] text-graphite ${className}`}>
      Photos, Wikimedia Commons:{" "}
      {cases.map((c, i) => {
        const p = PHOTOS[c.slug]!;
        return (
          <span key={c.slug}>
            {c.site},{" "}
            <a href={p.sourceUrl} rel="noopener" className="underline underline-offset-2 hover:text-ink">
              {p.credit}
            </a>{" "}
            {p.licenseUrl ? (
              <a href={p.licenseUrl} rel="noopener license" className="underline underline-offset-2 hover:text-ink">
                {p.license}
              </a>
            ) : (
              p.license
            )}
            {i < cases.length - 1 ? " · " : "."}
          </span>
        );
      })}
    </p>
  );
}
