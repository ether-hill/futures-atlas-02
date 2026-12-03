import Link from "next/link";
import { SourceRefs } from "./SourceRefs";
import { CASES } from "@/data/already-known/cases";
import { SOURCES } from "@/data/already-known/sources";
import { CHANNELS, CRAWL_CHECKED } from "@/data/already-known/channels";
import { AK_BASE } from "@/data/already-known/meta";
import { fmtDate } from "@/lib/already-known/tally";

/**
 * Four kinds of source the register caught repeating the claim, each with
 * its own sightings, verbatim and linked. Not a ranking of any model's
 * training data (see channels.ts for why nobody outside a lab can draw one).
 */
export function SourceChannels() {
  const anyCrawl = CHANNELS.some((ch) => ch.examples.some((e) => e.crawl));
  return (
    <>
      <ol className="grid gap-px overflow-hidden border border-ink/15 bg-ink/15 sm:grid-cols-2">
        {CHANNELS.map((ch, n) => (
          <li key={ch.id} className="flex flex-col gap-4 bg-surface" style={{ padding: "var(--space-card)" }}>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[12px] text-graphite">{String(n + 1).padStart(2, "0")}</span>
              <h3 className="text-[clamp(20px,1.9vw,26px)] font-extrabold tracking-[-0.012em] text-ink">{ch.name}</h3>
            </div>
            <div className="text-[14px] leading-[1.7] text-ink-70">
              <p>{ch.why}</p>
              {ch.weightSourceIds && <SourceRefs ids={ch.weightSourceIds} />}
            </div>
            <ul className="mt-auto grid gap-3">
              {ch.examples.map((e) => {
                const c = CASES.find((x) => x.slug === e.caseSlug)!;
                const src = SOURCES.find((s) => s.id === e.sourceId)!;
                return (
                  <li key={e.sourceId + e.wording} className="border-t border-ink/15 pt-3">
                    <p className="ak-claim text-[17px] leading-[1.45]">
                      {"“"}
                      <mark className="ak-hl">{e.wording}</mark>
                      {"”"}
                    </p>
                    <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-graphite">
                      <a href={src.url} rel="noopener" className="underline underline-offset-2 hover:text-ink">
                        {src.citation.split(",")[0]}
                      </a>{" "}
                      on{" "}
                      <Link href={`${AK_BASE}/${c.slug}`} className="underline underline-offset-2 hover:text-ink">
                        {c.site}
                      </Link>
                      {e.crawl ? ` · in Common Crawl ${e.crawl}` : ""}
                    </p>
                  </li>
                );
              })}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-5 max-w-[80ch] text-[13px] leading-[1.7] text-graphite">
        These are the four kinds of page the register found the claims on, not a measured ranking: no major lab publishes
        what its current models were trained on, so nobody outside can say which source taught a model a sentence. The
        weights quoted are from the two labs that did publish theirs, for older models.
        {anyCrawl &&
          ` Where a page is marked as in Common Crawl, the public web archive most published training sets start from, that exact address was looked up in its index on ${fmtDate(CRAWL_CHECKED)}.`}
      </p>
    </>
  );
}
