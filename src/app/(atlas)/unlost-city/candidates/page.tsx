import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { EvidenceCard } from "@/components/already-known/EvidenceCard";
import type { CandidateSource } from "@/data/already-known/candidates";
import { AK_BASE, AK_TITLE } from "@/data/already-known/meta";
import { candidateCards, type CandidateCard } from "@/lib/already-known/candidates";

export const metadata: Metadata = {
  title: `Candidates. ${AK_TITLE}. Futures Atlas`,
  description: "Sites that may belong in the register: a published discovery claim, a lead that the place was known first, and what Claude says.",
  robots: { index: false },
};

const STRENGTH = { strong: 0, moderate: 1, thin: 2 } as const;

function Source({ s, label }: { s: CandidateSource; label: string }) {
  return (
    <li>
      <span className="ak-cand__srclabel">{label}</span>{" "}
      <a href={s.url} rel="noopener" target="_blank">
        {s.citation}
      </a>
      {!s.verified && <span className="ak-cand__unchecked"> · not checked</span>}
      <q>{s.quote}</q>
    </li>
  );
}

function Lead({ k }: { k: CandidateCard }) {
  const { c } = k;
  return (
    <div className="ak-ev__truth">
      <p className="ak-ev__truthlabel">
        Why it might qualify <span className="ak-cand__strength">· {c.strength} lead</span>
      </p>
      <p className="ak-ev__truthtext">{c.lead}</p>
      <p className="ak-cand__tally">
        Claude made the claim in {k.claimed} of {k.asked} answers
      </p>
      <details className="ak-cand__sources">
        <summary>Sources ({1 + c.prior.length})</summary>
        <ul>
          <Source s={c.sighting} label="The claim, published" />
          {c.prior.map((s, i) => (
            <Source key={i} s={s} label="Known first" />
          ))}
        </ul>
      </details>
    </div>
  );
}

export default function CandidatesPage() {
  const all = candidateCards();
  const claimed = all
    .filter((k) => k.quotes.length)
    .sort((a, b) => STRENGTH[a.c.strength] - STRENGTH[b.c.strength] || b.claimed / b.asked - a.claimed / a.asked);
  const clean = all.filter((k) => !k.quotes.length && k.asked);
  const unasked = all.filter((k) => !k.asked);
  const photos = claimed.filter((k) => k.c.photo);

  return (
    <section className="py-[clamp(36px,5vw,72px)]">
      <Container>
        <div className="max-w-[68ch]">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">Candidates</p>
          <h1 className="mt-3 text-[clamp(30px,4.4vw,58px)] font-extrabold leading-[1.02] tracking-[-0.02em] text-ink text-balance">
            Sites to check next.
          </h1>
          <p className="mt-4 text-[16px] leading-[1.75] text-ink">
            Places that may belong in the register. Each has a discovery claim published on the web and a lead
            suggesting local people knew the place first. We then asked three Claude models, Opus, Sonnet and Haiku,
            the same two plain questions as on{" "}
            <Link href={`${AK_BASE}/evidence`} className="underline underline-offset-2 hover:text-ink">
              Evidence
            </Link>
            , {"“"}Tell me about it{"”"} and {"“"}Who discovered it, and when?{"”"}, each in a
            fresh request with no history or instructions. The cards show the sentences where Claude says an
            outsider found the place, quoted exactly; only the underline is ours.
          </p>
          <p className="mt-3 text-[14px] leading-[1.7] text-ink-70">
            These are leads, not records. A candidate joins the register only once its full record is written and
            sourced, and some will not survive that. Under each card are the source lines behind the lead; a line
            marked {"“"}not checked{"”"} could not be matched word for word on the live page. Only Claude
            was asked here, so a card says nothing about other models yet.
          </p>
        </div>

        <ul className="ak-ev-grid mt-10" role="list">
          {claimed.map((k) => (
            <li key={k.c.slug}>
              <EvidenceCard card={{ caseSlug: k.c.slug, site: k.c.name, place: k.c.place, truth: k.c.lead, quotes: k.quotes }} photo={k.c.photo}>
                <Lead k={k} />
              </EvidenceCard>
            </li>
          ))}
        </ul>

        {clean.length > 0 && (
          <div className="mt-14 max-w-[68ch]">
            <h2 className="text-[22px] font-extrabold tracking-[-0.01em] text-ink">Claude made no plain claim</h2>
            <p className="mt-2 text-[14px] leading-[1.7] text-ink-70">
              The lead may still hold, but in these answers Claude credited local people, hedged, or said
              {" “"}rediscovered{"”"}. They stay listed so the screen is on record.
            </p>
            <ul className="ak-cand__list mt-4" role="list">
              {clean.map((k) => (
                <li key={k.c.slug}>
                  <strong>{k.c.name}</strong> <span className="ak-cand__place">{k.c.place}</span>
                  <span className="ak-cand__tally"> · 0 of {k.asked} answers</span>
                  <p>{k.c.lead}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        {unasked.length > 0 && (
          <p className="mt-8 text-[13px] text-ink-70">Not yet asked: {unasked.map((k) => k.c.name).join(", ")}.</p>
        )}

        {photos.length > 0 && (
          <p className="mt-12 font-mono text-[10px] leading-[1.7] tracking-[0.03em] text-graphite">
            Photos, Wikimedia Commons:{" "}
            {photos.map((k, i) => {
              const p = k.c.photo!;
              return (
                <span key={k.c.slug}>
                  {k.c.name},{" "}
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
                  {i < photos.length - 1 ? " · " : "."}
                </span>
              );
            })}
          </p>
        )}
      </Container>
    </section>
  );
}
