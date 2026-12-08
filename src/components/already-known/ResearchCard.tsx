import Link from "next/link";
import { AK_BASE } from "@/data/already-known/meta";
import { KIND_SINGULAR, hostOf, type ResearchEntry } from "@/data/already-known/research-types";

/** Initials for the monogram shown when an entry has no image of its own. */
export function initials(name: string) {
  const words = name.replace(/\(.*?\)/g, " ").replace(/[“”"‘’]/g, "").split(/[\s/]+/).filter(Boolean);
  const letters = words.filter((w) => /[A-Za-z0-9]/.test(w[0]!)).slice(0, 2).map((w) => w[0]!.toUpperCase());
  return letters.join("") || name.slice(0, 2).toUpperCase();
}

/**
 * One research card, ported from ToneGen's DirectoryCard. Images are
 * hot-linked from the publisher, never copied, and an entry with no checked
 * image gets a monogram: a directory that invents covers would be worse than
 * one that admits a gap. A register source shows the line we cite instead.
 */
export function ResearchCard({
  entry: e,
  activeTag = null,
  onTag,
  brief = false,
}: {
  entry: ResearchEntry;
  activeTag?: string | null;
  /** Without it (a rail elsewhere) the tags are plain labels, not filters. */
  onTag?: (t: string) => void;
  /** In a rail: the same card without the long description (the details page has it). */
  brief?: boolean;
}) {
  const isSource = e.kind === "source";
  return (
    <article id={e.slug} className="rs-card" data-kind={e.kind}>
      {(!isSource || e.image) && (
        <Link className="rs-shot" href={`${AK_BASE}/research/${e.slug}`} tabIndex={-1} aria-hidden="true">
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
          {/* Only where the picture is not the work's own: see imageCaption. */}
          {e.image && e.imageCaption && <span className="rs-shot-note">{e.imageCaption}</span>}
        </Link>
      )}

      <div className="rs-body">
        <div className="rs-meta">
          <span className="rs-badge">{KIND_SINGULAR[e.kind]}</span>
          {e.era && <span className="rs-date">{e.era}</span>}
          {e.location && <span className="rs-date">{e.location}</span>}
          {!e.verified && (
            <span className="rs-unverified" title={e.verifiedHow || "The link was not reachable when this entry was written."}>
              {isSource ? "Not yet checked" : "Not fully checked"}
            </span>
          )}
        </div>

        <h3 className={isSource ? "rs-cite" : "rs-name"}>
          <Link href={`${AK_BASE}/research/${e.slug}`} className="rs-link">
            {e.name}
          </Link>
        </h3>
        {isSource ? (
          e.quote && <p className="rs-quote">{"“"}{e.quote}{"”"}</p>
        ) : (
          <p className="rs-tagline">{e.tagline}</p>
        )}
        {!brief && e.description && <p className="rs-desc">{e.description}</p>}

        {e.tags.length > 0 && (
          <div className="rs-tags">
            {e.tags.map((t) =>
              onTag ? (
                <button key={t} type="button" className="rs-tag" onClick={() => onTag(t)} data-on={activeTag === t}>
                  {t}
                </button>
              ) : (
                <span key={t} className="rs-tag">
                  {t}
                </span>
              ),
            )}
          </div>
        )}

        <div className="rs-foot">
          <a className="rs-host" href={e.url} target="_blank" rel="noopener noreferrer">
            {hostOf(e.url)} ↗
          </a>
          <span className="rs-links">
            {(e.links ?? []).slice(0, 3).map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ))}
          </span>
        </div>

        {e.imageCredit && (
          <p className="rs-credit">
            Image:{" "}
            {e.imageCreditUrl ? (
              <a href={e.imageCreditUrl} target="_blank" rel="noopener noreferrer">
                {e.imageCredit}
              </a>
            ) : (
              e.imageCredit
            )}
          </p>
        )}
      </div>
    </article>
  );
}
