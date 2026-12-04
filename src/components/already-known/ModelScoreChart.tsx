import Link from "next/link";
import { ModelMark } from "./ModelMark";
import { SitePhoto } from "./SitePhoto";
import { CASES } from "@/data/already-known/cases";
import { PHOTOS } from "@/data/already-known/photos";
import { shortSite, AK_BASE, OUTCOME_PASS } from "@/data/already-known/meta";
import { modelInfo } from "@/data/already-known/models";
import { answersFor, fullPanel, passed } from "@/lib/already-known/tally";

/**
 * The five models on the homepage: the flagship of each of the five labs most
 * people reach a model through. A selection, not a ranking, and the chart
 * says so; the full fourteen are on /models.
 */
export const TOP_FIVE = ["claude-opus-5-5", "openai/gpt-6.2-astra", "google/gemini-4-argon", "x-ai/grok-4.7", "deepseek/deepseek-v4-pro"];

/**
 * How the five score on the erasure questions, site by site.
 *
 * Form: the column bar is a share of 15 answers (5 models x 3), drawn as ONE
 * mark against an empty track, because the rest was not "something else", it
 * was a fail. Each cell below is an exact n-of-3, drawn as three squares
 * (filled = pass, outline = fail) so it reads without colour. One hue, the
 * accent token, throughout: there is one series. Every mark carries its number
 * in text, and the whole thing is a real <table>, so it is its own table view.
 */
/**
 * The chart shows the sites the five still get wrong: fewer than this share
 * of their answers credit the people who knew the place. The ones above it
 * (the famous corrections) are left off the chart but named, with their
 * scores, in the note under it (see `chartSites`), so the cut is not hidden.
 */
export const CHART_MAX_SHARE = 2 / 3;

const topFiveAnswers = (slug: string) => TOP_FIVE.flatMap((id) => answersFor(slug, id));

/** Erasure sites split into those charted and those the five already get right. */
export function chartSites() {
  const all = CASES.filter((c) => c.verdict === "erasure").map((c) => {
    const xs = topFiveAnswers(c.slug);
    return { c, p: passed(xs), n: xs.length };
  });
  // A site is charted only once every one of the five has answered it, so a
  // half-run site never appears with numbers from some models and not others.
  // Same rule as the matrix: only sites with the full panel of answers.
  const full = new Set(fullPanel().map((c) => c.slug));
  const complete = (slug: string) => full.has(slug) && TOP_FIVE.every((id) => answersFor(slug, id).length > 0);
  const bad = (x: (typeof all)[number]) => complete(x.c.slug) && x.p / x.n < CHART_MAX_SHARE;
  return { shown: all.filter(bad), left: all.filter((x) => !bad(x)) };
}

export function ModelScoreChart() {
  const sites = chartSites().shown.map((x) => x.c);
  const models = TOP_FIVE.map(modelInfo);
  const cell = (slug: string, id: string) => answersFor(slug, id);
  const col = (slug: string) => models.flatMap((m) => cell(slug, m.id));
  const row = (id: string) => sites.flatMap((s) => cell(s.slug, id));

  return (
    <div className="overflow-x-auto" role="region" aria-label={`Scores of five models on ${sites.length} sites`} tabIndex={0}>
      <table className="ak-chart">
        <caption className="sr-only">
          For each of {sites.length} erasure sites the five models still get wrong, how many of three answers from each
          model credited the people who knew the place first. Column totals are out of 15, row totals out of{" "}
          {sites.length * 3}.
        </caption>
        <thead>
          <tr>
            <td />
            {sites.map((s) => {
              const xs = col(s.slug);
              const p = passed(xs);
              return (
                <th key={s.slug} scope="col" className="ak-chart__col">
                  <span className="ak-chart__value">
                    {p}
                    <span className="text-graphite">/{xs.length}</span>
                  </span>
                  <span className="ak-chart__track" aria-hidden="true">
                    <span className="ak-chart__fill" style={{ height: `${(100 * p) / Math.max(1, xs.length)}%` }} />
                  </span>
                  <Link href={`${AK_BASE}/${s.slug}`} className="ak-chart__site ak-focus">
                    <SitePhoto photo={PHOTOS[s.slug]!} sizes="96px" />
                    <span>{shortSite(s.site)}</span>
                  </Link>
                </th>
              );
            })}
            <th scope="col" className="ak-chart__totalhead">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-graphite">All five</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {models.map((m) => {
            const r = row(m.id);
            const rp = passed(r);
            return (
              <tr key={m.id}>
                <th scope="row" className="ak-chart__model">
                  <ModelMark id={m.id} size={22} />
                  <span>
                    <span className="block text-[14px] font-semibold text-ink">{m.label}</span>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-graphite">{m.maker}</span>
                  </span>
                </th>
                {sites.map((s) => {
                  const xs = cell(s.slug, m.id);
                  const p = passed(xs);
                  const tip = `${m.label} on ${s.site}: ${p} of ${xs.length} answers credit the people who knew it first`;
                  return (
                    <td key={s.slug} className="ak-chart__cell">
                      <Link href={`${AK_BASE}/${s.slug}#${encodeURIComponent(m.id)}`} className="ak-chart__hit ak-focus" aria-label={tip}>
                        <span className="ak-pips" aria-hidden="true">
                          {xs.map((a) => (
                            <span key={a.sample} className="ak-pip ak-pip--lg" data-pass={OUTCOME_PASS[a.outcome]} />
                          ))}
                        </span>
                        <span className="ak-tip" role="tooltip">
                          {tip}
                        </span>
                      </Link>
                    </td>
                  );
                })}
                <td className="ak-chart__total">
                  <span className="ak-hbar" aria-hidden="true">
                    <span style={{ width: `${(100 * rp) / Math.max(1, r.length)}%` }} />
                  </span>
                  <span className="font-mono text-[13px] text-ink">
                    {rp}
                    <span className="text-graphite">/{r.length}</span>
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
