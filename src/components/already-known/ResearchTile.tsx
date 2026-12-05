import Link from "next/link";
import { AK_BASE } from "@/data/already-known/meta";
import { KIND_SINGULAR, hostOf, type ResearchEntry } from "@/data/already-known/research-types";
import { initials } from "./ResearchCard";

/**
 * The small research card for rails: picture, kind, year, title, host. The
 * whole tile opens the entry's details page, where the description, tags,
 * links and credit live. Same rules as ResearchCard: images hot-linked, a
 * caption ON any picture that is not the work's own, a monogram where there
 * is no picture.
 */
export function ResearchTile({ entry: e }: { entry: ResearchEntry }) {
  return (
    <Link href={`${AK_BASE}/research/${e.slug}`} className="rs-tile ak-focus" data-kind={e.kind}>
      <span className="rs-shot">
        {e.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={e.image}
            alt=""
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            data-fit={/^logo/i.test(e.imageCaption ?? "") ? "contain" : undefined}
          />
        ) : (
          <span className="rs-mono" data-kind={e.kind}>
            {initials(e.name)}
          </span>
        )}
        {e.image && e.imageCaption && <span className="rs-shot-note">{e.imageCaption}</span>}
      </span>
      <span className="rs-tile__body">
        <span className="rs-tile__meta">
          {KIND_SINGULAR[e.kind]}
          {e.year ? ` · ${e.year}` : ""}
        </span>
        <span className="rs-tile__name">{e.name}</span>
        <span className="rs-tile__host">{hostOf(e.url)}</span>
      </span>
    </Link>
  );
}
