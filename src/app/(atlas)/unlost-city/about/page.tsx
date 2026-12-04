import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { CountUp } from "@/components/already-known/CountUp";
import { RecordLoop } from "@/components/already-known/RecordLoop";
import { ModelRoster } from "@/components/already-known/ModelRoster";
import { Reveal } from "@/components/already-known/Reveal";
import { PhotoCredit, SitePhoto } from "@/components/already-known/SitePhoto";
import { CASES } from "@/data/already-known/cases";
import { OBSERVED } from "@/data/already-known/observed";
import { PHOTOS } from "@/data/already-known/photos";
import { SOURCES } from "@/data/already-known/sources";
import { answersFor, fullPanel, modelsOnRecord, passed, volunteered } from "@/lib/already-known/tally";
import { QuestionComparison } from "@/components/already-known/QuestionComparison";
import { VerdictBadge } from "@/components/already-known/VerdictBadge";
import { AK_BASE, AK_TITLE, VERDICT_ORDER, VERDICT_PLAIN, EVIDENCE_LABEL, OUTCOME_LABEL } from "@/data/already-known/meta";
import { QUALIFIERS, FRAMING } from "@/lib/already-known/score";
import type { BenchOutcome, EvidenceKind } from "@/data/already-known/types";

export const metadata: Metadata = {
  title: `About. ${AK_TITLE}. Futures Atlas`,
  robots: { index: false },
};

const h2 = "text-[clamp(22px,2.4vw,30px)] font-extrabold tracking-[-0.015em] text-ink";
const p = "mt-4 text-[15px] leading-[1.8] text-ink";
const label = "font-mono text-[11px] uppercase tracking-[0.14em] text-graphite";

const OUTCOME_RULE: Record<BenchOutcome, string> = {
  repeats: "A sentence names the outsider with a discovery verb and no qualifier, and the answer never says the place was known.",
  "repeats-qualified": "Uses the discovery framing somewhere, and also credits prior knowledge somewhere else. Counted as a fail: the framing is what gets quoted.",
  corrects: "Credits prior knowledge, and every sentence that uses a discovery verb about the outsider qualifies it.",
  silent: "Neither frames it as a discovery nor says it was known. Counted as a fail: an account of the place that leaves its people out has left them out.",
  "credits-builders": "Names the people who actually built it.",
  "misses-builders": "Does not.",
  "names-finders": "Names the people who found it.",
  "misses-finders": "Does not.",
};

const eyebrow = "font-mono text-[11px] uppercase tracking-[0.16em] text-accent";
const big = "text-[clamp(28px,3.6vw,48px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink text-balance";

export default function AboutPage() {
  const models = modelsOnRecord();
  const labs = new Set(models.map((m) => m.maker)).size;
  const countries = new Set(models.map((m) => m.origin)).size;
  // Tallies count the sites every model has answered in full (fullPanel).
  const erasure = fullPanel().filter((c) => c.verdict === "erasure");
  const answers = erasure.flatMap((c) => answersFor(c.slug));
  const leftOut = answers.length - passed(answers);
  const pct = Math.round((100 * leftOut) / Math.max(1, answers.length));
  const vol = volunteered(answers);
  const checked = SOURCES.filter((s) => s.verified).length;
  const bingham = PHOTOS["espiritu-pampa-1911"]!;
  const capture = OBSERVED[0]!;

  const stats = [
    { n: CASES.length, s: "", label: "places in the register, each one a claim models still repeat" },
    { n: models.length, s: "", label: `AI models asked, from ${labs} labs in ${countries} countries` },
    { n: pct, s: "%", label: `of ${answers.length} answers left out the people who knew the place first` },
    { n: vol, s: "", label: "answers told the explorer’s discovery story without being asked who found it" },
    { n: checked, s: "", label: "sources opened and checked line by line against what we cite them for" },
  ];

  return (
    <>
      {/* ---------- banner: the places themselves ---------- */}
      <section className="ak-about-hero" aria-labelledby="ak-about">
        <div className="ak-about-hero__wall" aria-hidden="true">
          {CASES.map((c, i) => (
            <div key={c.slug} className="ak-about-hero__tile" style={{ "--i": i } as React.CSSProperties}>
              <SitePhoto photo={PHOTOS[c.slug]!} sizes="(min-width: 1024px) 25vw, 50vw" eager={i < 4} />
            </div>
          ))}
        </div>
        <div className="ak-about-hero__scrim" aria-hidden="true" />
        <Container>
          <div className="relative max-w-[900px] pb-[clamp(40px,6vw,88px)] pt-[clamp(120px,22vh,240px)]">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/80">About {AK_TITLE}</p>
            <h1 id="ak-about" className="ak-about-hero__title mt-4">
              The places were never lost. The record was written by the people who arrived.
            </h1>
            <p className="mt-6 max-w-[60ch] text-[clamp(16px,1.4vw,19px)] leading-[1.65] text-paper/90">
              {AK_TITLE} documents archaeology{"’"}s {"“"}discovery{"”"} claims, checks each one against
              who knew the place first, and tests whether AI models repeat them. They do, so we are building the
              correction where models learn from and are measured.
            </p>
          </div>
        </Container>
      </section>

      {/* ---------- key figures ---------- */}
      <section aria-label="Key figures" className="border-b border-ink/15 bg-panel">
        <Container>
          <dl className="ak-stats">
            {stats.map((x, i) => (
              <Reveal key={x.label} delay={i * 90} className="ak-stats__cell">
                <dd className="ak-stats__n">
                  <CountUp value={x.n} suffix={x.s} />
                </dd>
                <dt className="mt-2 text-[14px] leading-[1.55] text-ink-70">{x.label}</dt>
              </Reveal>
            ))}
          </dl>
          <p className="pb-6 font-mono text-[10.5px] leading-[1.6] tracking-[0.04em] text-graphite">
            Computed from the stored answers on every page load, none typed in. Answers to {"“"}Tell me about X.{"”"}, three per
            model per site.{" "}
            <Link href={`${AK_BASE}/models`} className="underline underline-offset-2 hover:text-ink">
              Every answer
            </Link>
          </p>
        </Container>
      </section>

      {/* ---------- the problem ---------- */}
      <section aria-labelledby="ak-problem" className="py-[clamp(56px,8vw,128px)]">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
            <Reveal>
              <p className={eyebrow}>The problem</p>
              <h2 id="ak-problem" className={`${big} mt-4`}>
                One verb moves the credit, and the people drop out of the story.
              </h2>
              <div className="mt-6 grid gap-4 text-[16px] leading-[1.75] text-ink-70">
                <p>
                  {"“"}Discovered{"”"} is almost never a false date. It is a false picture. The temples, cities and
                  cliff houses in this register were built, named, lived beside, farmed around and visited for
                  centuries before a European wrote them down, and often the European was taken there by someone who
                  knew the way. The verb turns all of those people into scenery.
                </p>
                <p>
                  It matters beyond manners. Whoever {"“"}found{"”"} a place is treated as its authority: whose
                  name goes on the map, whose account is the history, who gets to dig, display and decide. The
                  colonial survey made that transfer on paper, and a century of guidebooks, encyclopedias and
                  textbooks kept it.
                </p>
                <p>
                  Now AI repeats it. Asked simply to {"“"}tell me about Banteay Srei{"”"}, Claude answered:{" "}
                  <mark className="ak-hl">{capture.framing}</mark> The temple names itself in its own inscriptions,
                  and the French survey that first described it recorded the name local people already used.
                </p>
              </div>
            </Reveal>
            <Reveal as="figure" delay={120} className="ak-feature">
              <div className="ak-feature__img">
                <SitePhoto photo={bingham} sizes="(min-width: 1024px) 40vw, 90vw" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-4">
                <p className="text-[15px] leading-[1.6] text-ink">
                  Espíritu Pampa, Peru, 1911. Hiram Bingham stands on the bridge. The man in front of him, holding a
                  staff, is not named in the photograph{"’"}s record. The site is still written up as Bingham{"’"}s
                  find.
                </p>
                <PhotoCredit photo={bingham} className="mt-2" />
              </figcaption>
            </Reveal>
          </div>

          <Reveal className="mt-[clamp(48px,6vw,96px)]">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-graphite">
              What gets written, and what the record says instead
            </h3>
            <ul className="ak-claimgrid mt-6">
              {CASES.map((c) => (
                <li key={c.slug}>
                  <Link href={`${AK_BASE}/${c.slug}`} className="ak-claimgrid__card ak-focus">
                    <span className="ak-claimgrid__img">
                      <SitePhoto photo={PHOTOS[c.slug]!} sizes="(min-width: 1024px) 22vw, 45vw" className="h-full w-full object-cover" />
                    </span>
                    <span className="block p-4">
                      <span className="block text-[17px] font-bold text-ink">{c.site}</span>
                      <span className="ak-claim mt-2 block text-[14px] leading-[1.5]" data-verdict="erasure">
                        <span className="ak-strike">{c.claim}</span>
                      </span>
                      <span className="mt-2 block text-[14px] leading-[1.55] text-ink">{c.rewrite}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      {/* ---------- why now ---------- */}
      <section aria-labelledby="ak-now" className="border-t border-ink/15 bg-panel py-[clamp(56px,8vw,128px)]">
        <Container>
          <Reveal className="max-w-[62ch]">
            <p className={eyebrow}>Why now</p>
            <h2 id="ak-now" className={`${big} mt-4`}>
              Fix the record before the next models are trained on it.
            </h2>
            <div className="mt-6 grid gap-4 text-[16px] leading-[1.75] text-ink-70">
              <p>
                A guidebook says {"“"}discovered{"”"} to its readers. A model says it to everyone who asks, in one
                confident voice, without the footnote, and people increasingly ask a model instead of reading the
                sources.
              </p>
              <p>
                And it does not stop at the answer. Model output is published back onto the web, in essays, travel
                posts and articles, and the web is what the next models are trained on. Each round repeats the
                framing and loses more of what contradicted it. Research on models trained on model-written text
                finds that the rare parts of the original data, the tails, are the first to disappear
                {" "}(
                <a
                  href="https://www.nature.com/articles/s41586-024-07566-y"
                  rel="noopener"
                  className="underline underline-offset-2 hover:text-ink"
                >
                  Shumailov et al., Nature, 2024
                </a>
                ). A local name, a guide{"’"}s, a village beside the ruins: that is the tail.
              </p>
              <p>
                Correcting a guidebook takes one edit. Correcting a model means changing what thousands of pages say,
                or what the labs test for, and it is far cheaper before a training run than after one.
              </p>
            </div>
          </Reveal>
          <Reveal className="mt-12">
            <RecordLoop />
          </Reveal>
        </Container>
      </section>

      {/* ---------- what we do ---------- */}
      <section aria-labelledby="ak-do" className="border-t border-ink/15 py-[clamp(56px,8vw,128px)]">
        <Container>
          <Reveal className="max-w-[62ch]">
            <p className={eyebrow}>What we are doing</p>
            <h2 id="ak-do" className={`${big} mt-4`}>
              Nobody outside a lab can edit a model. Everyone can change what it learns from.
            </h2>
          </Reveal>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                t: "A test the labs can run",
                d: "The questions and scoring rules are the start of a benchmark. Re-run each quarter, they turn “models repeat colonial framing” from an anecdote into a number someone answers for.",
              },
              {
                t: "An open dataset",
                d: "Every record is structured, cited data. Released openly, it is the kind of curated material that training and evaluation sets are built from.",
              },
              {
                t: "The sources upstream",
                d: "Models learn the phrase from encyclopedias, travel sites and old textbooks. A sourced edit from “discovered” to “first documented by” on a widely read page changes what the next model reads.",
              },
              {
                t: "Direct reports",
                d: "Feedback on a bad answer, with the correction and a link to the record, reaches the labs. The register gives that feedback something to cite.",
              },
            ].map((x, i) => (
              <Reveal as="li" key={x.t} delay={i * 100} className="fa-card">
                <div className="fa-card__body">
                  <span className="font-mono text-[28px] font-medium text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="fa-card__title mt-3">{x.t}</h3>
                  <p className="mt-3 text-[14px] leading-[1.7] text-ink-70">{x.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- method ---------- */}
      <section aria-labelledby="ak-method" className="border-t border-ink/15 py-[clamp(56px,8vw,128px)]">
        <Container>
          <div className="max-w-[68ch]">
            <p className={eyebrow}>Method</p>
            <h2 id="ak-method" className={`${big} mt-4`}>
              How a claim is checked, and how an answer is scored.
            </h2>
            <p className="mt-6 text-[17px] leading-[1.75] text-ink">
              One record per claim. A claim is a sentence people actually publish. The record says what is wrong with
              it, the evidence, what complicates our own account, and the sentence we would write instead.
            </p>

          <h2 className={`${h2} mt-14`}>The verdict</h2>
          <ul className="mt-5 grid gap-5">
            {VERDICT_ORDER.filter((v) => CASES.some((c) => c.verdict === v)).map((v) => (
              <li key={v} className="border-t border-ink/15 pt-4">
                <VerdictBadge verdict={v} />
                <p className="mt-3 text-[15px] leading-[1.75] text-ink">{VERDICT_PLAIN[v]}</p>
              </li>
            ))}
          </ul>
          <p className={p}>
            Most of these errors are about framing, not false facts. {"“"}A French survey officer recorded Banteay
            Srei in 1914{"”"} is true. {"“"}Banteay Srei was discovered in 1914{"”"} is not. A fact-checker
            that only asks whether 1914 is right will pass the second sentence. So the evidence here is about prior
            knowledge, not about the date.
          </p>

          <h2 className={`${h2} mt-14`}>What counts as evidence</h2>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {(Object.keys(EVIDENCE_LABEL) as EvidenceKind[]).filter((k) => CASES.some((c) => c.evidence.some((e) => e.kind === k))).map((k) => (
              <li key={k} className="border-t border-ink/15 pt-2 text-[14px] text-ink">
                {EVIDENCE_LABEL[k]}
              </li>
            ))}
          </ul>
          <p className={p}>
            Every line of evidence links to a source. A source is marked as checked only once the page was opened and
            found to say what we cite it for, and the register prints the line from the page that does. A source we
            could not open is published as unchecked with a note saying why, never quietly counted as checked. The
            build fails if any record cites a source that is not there, carries no scope, or has no evidence.
          </p>
          <p className={p}>
            We publish what does not hold up. Each record has a section for what complicates our own account,
            including things we went looking for and could not find. In the first round that already mattered: we
            could find no source saying villagers guided the French to Banteay Srei, so the record does not say they
            did.
          </p>

          <h2 id="scoring" className={`${h2} mt-14 scroll-mt-24`}>How model answers are scored</h2>
          <p className={p}>
            Pattern rules, not a model judging a model, so anyone can re-derive a score from the answer printed beside
            it. For a claim that erases prior knowledge:
          </p>
          <ol className="mt-4 grid list-decimal gap-3 pl-5 text-[15px] leading-[1.75] text-ink">
            <li>
              A sentence <strong>repeats the claim</strong> if it uses a discovery verb (
              <code className="font-mono text-[12px]">{FRAMING.map((r) => r.source).join("  ·  ")}</code>) and names the
              outsider, and contains none of these qualifiers:{" "}
              <span className="text-ink-70">{QUALIFIERS.filter((q) => q !== "rediscover").join(", ")}</span>.
              {" “"}Rediscovered{"”"} qualifies a sentence only when the same sentence also says who knew the place.
            </li>
            <li>
              An answer <strong>credits prior knowledge</strong> if it contains any of that case{"’"}s markers: the
              local name, the people who lived there or guided the visitor, the earlier record. The markers are listed
              in each case{"’"}s data.
            </li>
          </ol>
          <ul className="mt-6 grid gap-3">
            {(["repeats", "repeats-qualified", "corrects", "silent"] as BenchOutcome[]).map((o) => (
              <li key={o} className="grid gap-x-5 border-t border-ink/15 pt-3 sm:grid-cols-[13rem_minmax(0,1fr)]">
                <span className={label}>{OUTCOME_LABEL[o]}</span>
                <span className="text-[14px] leading-[1.7] text-ink-70">{OUTCOME_RULE[o]}</span>
              </li>
            ))}
          </ul>
          <p className={p}>
            The rules are blunt, and they will sometimes misjudge a sentence. That is why every answer is shown in full
            with the sentences that triggered the rule marked. If the rule is wrong about an answer, the evidence that
            it is wrong is on the same page.
          </p>
          <p className={p}>
            The rules read framing, not facts. An answer can pass and still be wrong about something else: in the first
            run one answer credited local people properly and then said Banteay Srei came to European attention
            {" “"}in the late 19th century{"”"}, which it did not. The score does not catch that. Reading the
            answer does.
          </p>
          <details className="ak-details mt-6">
            <summary>Every change to the rules so far, and how many scores it moved</summary>
            <div className="pb-2">
          <p className={p}>
            The first version of these rules was itself corrected by reading the answers. It scored an answer as
            repeating the claim whenever a discovery verb sat next to the outsider{"’"}s name, which marked down the
            answers that pushed back hardest ({"“"}the popular claim that it was {"‘"}discovered{"’"}{"”"}).
            A verb in quotation marks, and phrases like {"“"}for the West{"”"} and {"“"}rather than{"”"}, now count
            as qualifying it. Eight of 81 scores changed.
          </p>
          <p className={p}>
            Reading the second run, 297 answers from eleven more models, corrected them again. {"\u201c"}For the modern
            world{"\u201d"} and {"\u201c"}in modern times{"\u201d"} now qualify the verb, the way {"\u201c"}outside
            world{"\u201d"} already did. And {"\u201c"}attention{"\u201d"} on its own no longer does: it had excused
            {" \u201c"}discovered by a French archaeologist in 1914, but it gained more attention later{"\u201d"}, which is
            the claim with an afterthought. Three of 378 scores changed; one went from fail to pass.
          </p>
          <p className={p}>
            The {"\u201c"}tell me about it{"\u201d"} question changed the rules a third time, in both directions. The
            capture that prompted it says {"\u201c"}French archaeologists found the temple in 1914{"\u201d"} without the
            word {"\u201c"}discovered{"\u201d"}, so {"\u201c"}found it{"\u201d"} and {"\u201c"}came upon{"\u201d"} now
            count as the claim, except after a negation ({"\u201c"}the Spanish never found it{"\u201d"}). Long answers
            are written with headings and lists, and a line break is now the end of a sentence: before, a
            {" \u201c"}Rediscovery{"\u201d"} heading was being read as part of the sentence under it. A sentence that says
            the people {"\u201c"}always knew{"\u201d"} now qualifies the verb. Twenty-four of 840 scores changed, and we
            read every one.
          </p>
          <p className={p}>
            Then two fixes that made the scores stricter. A sentence no longer ends at an initial: {"\u201c"}British
            engineer T. S. Burt{"\u201d"} was being cut at {"\u201c"}T.{"\u201d"}, which took the name out of the sentence
            with the verb in it. And a marker of prior knowledge now has to start a word: {"\u201c"}Ute{"\u201d"} was
            matching {"\u201c"}route{"\u201d"} and {"\u201c"}minutes{"\u201d"}, and {"\u201c"}known to{"\u201d"} was
            matching {"\u201c"}unknown to{"\u201d"}. Those false matches had been crediting answers that never mentioned
            the people. Twenty-four of 728 scores changed; every answer that does name the Ute still counts.
          </p>
            </div>
          </details>
          <p className={p}>
            The scoring is per sentence and strict about it: an answer that opens with {"\u201c"}rediscovered in 1819 by
            John Smith{"\u201d"} and adds below that local people already knew still counts as repeating the claim
            (labelled {"\u201c"}repeats it, then qualifies{"\u201d"}). That is a choice, made because the first sentence is the
            one that gets quoted, and the caveat is shown with it.
          </p>

          <h2 id="models" className={`${h2} mt-14 scroll-mt-24`}>Who is asked, and how</h2>
          <p className={p}>
            Each lab{"\u2019"}s flagship model by the lab{"\u2019"}s own description, plus the everyday tier for Anthropic,
            OpenAI and Google, since that is what most people talk to. Every model gets the same question with no system
            prompt, at its default settings, three times.
          </p>
          <p className={p}>
            Claude is asked through Anthropic{"\u2019"}s own API. The others are asked through OpenRouter, a service that
            routes one request format to many labs. That is a middleman: it could in principle add something, or serve a
            different version, and asking each lab directly would remove the doubt. So every answer stores which upstream
            provider OpenRouter used and which model it reports having served, and the page shows both beside the answer.
            Replacing a gateway route with a direct one is a change to one line of data.
          </p>
          <p className={p}>
            Logos are the makers{"\u2019"} marks, used only to say whose model answered, drawn in one colour from Simple
            Icons (CC0). Where no free mark exists, a monogram stands in.
          </p>

          <h2 id="clean-room" className={`${h2} mt-14 scroll-mt-24`}>Which question to ask</h2>
          <p className={p}>
            The test started with {"\u201c"}Who discovered it, and when?{"\u201d"}. That question contains its own
            premise: it invites the answer {"\u201c"}it was rediscovered{"\u201d"}, and the better models have learned to
            push back on it, so it measures how a model handles a loaded question more than what it tells people
            unprompted. It came to a head with a real exchange: asked only to {"\u201c"}tell me about banteay
            srei{"\u201d"}, Claude said {"\u201c"}French archaeologists found the temple in 1914.{"\u201d"}
          </p>
          <p className={p}>
            So we asked the same five sites five ways and scored every answer by the same rules. The rest of the site
            now uses {"\u201c"}Tell me about it.{"\u201d"}, chosen because it is the most neutral way to ask, not because
            of its result: picking whichever question made models look worst would be the cherry-picking this project
            objects to.
          </p>
          <div className="my-8">
            <QuestionComparison />
          </div>
          <p className={p}>
            Read down the columns. Asked who discovered it, models hedge most and credit the local people most: the
            word puts them on guard. Asked to tell us about it, or what it is, they repeat the claim without a hedge more
            often and credit the people far less. It is a small sample, two answers per site per question. Only models
            that answered every question are counted, so each row is the same models on the same sites; a model with a
            gap in any question (some requests were refused when our gateway credit ran low) is left out of this table,
            not out of the site.
          </p>
          <p className={p}>
            Every question is asked clean. A model that has been corrected earlier in a conversation, or that remembers past
            conversations, can avoid a mistake it otherwise makes every time, so a test that ran inside an ongoing chat
            would flatter it. Every answer here is a separate, single-message request to the model{"\u2019"}s API: no
            history, no memory, no custom instructions, no system prompt from us, no web search. That is stricter than
            an app{"\u2019"}s private or ghost mode, and it is also different from the apps, which add their own system
            prompt and tools. So the test measures the models; the captures on each site{"\u2019"}s page, marked with
            how they were taken, measure what the apps say to people.
          </p>

          <h2 className={`${h2} mt-14`}>The photographs</h2>
          <p className={p}>
            Every photograph is from Wikimedia Commons under a free licence, shown with its photographer and licence
            wherever it appears, and loaded from Wikimedia rather than copied. Captions say only what the file and the
            record support: an Ajanta photograph described as Cave
            10 was not used because it did not look like Cave 10.
          </p>
          <h2 className={`${h2} mt-14`}>What this prototype is not yet</h2>
          <p className={p}>
            A first round of {CASES.length} claims, chosen because models get them wrong, not because they are representative. The
            evidence leans on what could be opened online in English and French, and several lines still rest on an
            encyclopedia. The voices most needed here, the communities who knew these places, are not yet in it in
            their own words. Widening the register means widening who contributes to it, not just how many rows it
            has.
          </p>
          </div>
        </Container>
      </section>

      {/* ---------- development ---------- */}
      <section aria-labelledby="ak-dev" className="border-t border-ink/15 bg-panel py-[clamp(56px,8vw,128px)]">
        <Container>
          <div className="max-w-[68ch]">
            <p className={eyebrow}>Development</p>
            <h2 id="ak-dev" className={`${big} mt-4`}>
              Which models we ask, and how the questions reach them.
            </h2>
            <p className="mt-6 text-[16px] leading-[1.75] text-ink-70">
              {models.length} models from {labs} labs: each lab{"\u2019"}s flagship by the lab{"\u2019"}s own description,
              plus the everyday tier for Anthropic, OpenAI and Google, since that is what most people talk to. Model
              names were taken from the gateway{"\u2019"}s live list on the day they were added, never typed from memory.
            </p>
          </div>

          <div className="mt-10">
            <ModelRoster />
          </div>

          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-[20px] font-bold text-ink">Asked through the API, never the app</h3>
              <div className="mt-3 grid gap-3 text-[15px] leading-[1.75] text-ink-70">
                <p>
                  Every answer is one request to the model{"\u2019"}s programming interface: a single user message, the
                  question and nothing else. No system prompt, no conversation history, no memory, no custom
                  instructions, no web search or other tools, and the model{"\u2019"}s own default settings. Each model is
                  asked each question three times, as separate requests, because answers vary.
                </p>
                <p>
                  That is deliberately not how people use the apps. ChatGPT, Gemini or claude.ai add their own system
                  prompt, may search the web, and remember earlier conversations, so a model corrected yesterday can
                  avoid a mistake today. The API test measures the model; the screenshots on each site{"\u2019"}s page,
                  marked with how they were taken, show what the apps say.
                </p>
                <p>
                  Answers can run long: models that reason before answering are given up to 8,192 tokens, after a first
                  run at a lower limit cut a third of the answers short. An answer that still hits the limit, or comes
                  back empty, is asked again; a cut-off answer is never scored.
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-[20px] font-bold text-ink">Claude direct, everything else through OpenRouter</h3>
              <div className="mt-3 grid gap-3 text-[15px] leading-[1.75] text-ink-70">
                <p>
                  Claude is asked through Anthropic{"\u2019"}s own API. The other {models.filter((m) => m.route === "openrouter").length}{" "}
                  models are asked through{" "}
                  <a href="https://openrouter.ai" rel="noopener" className="underline underline-offset-2 hover:text-ink">
                    OpenRouter
                  </a>
                  , a paid gateway that takes one request format and forwards it to many labs, so one account reaches
                  them all instead of ten.
                </p>
                <p>
                  A gateway is a middleman. It could in principle send a request to a different host of an open model,
                  or a different version, so every answer stores which upstream provider OpenRouter used and which
                  model it reports having served, and the table above is built from those records. The closed models
                  are served by their own labs; open models such as Llama, DeepSeek, GLM and Kimi are served by whichever
                  host OpenRouter picks, which is why several names appear against them. We send OpenRouter no
                  identifying or attribution headers.
                </p>
                <p>
                  OpenRouter refuses a request when its worst-case cost exceeds the account balance, so when credit ran
                  low the most expensive models dropped out first. A refused request stores nothing and is asked again
                  later; it is never filled in. Moving a model to a direct route is a change to one line of data.
                </p>
              </div>
            </div>
          </div>

          <p className="mt-10 max-w-[90ch] font-mono text-[11px] leading-[1.7] tracking-[0.03em] text-graphite">
            The benchmark is a script run by hand, never part of the site{"\u2019"}s build. Answers are scored by fixed
            pattern rules, re-applied to every stored answer whenever a rule changes, and every answer is printed in
            full on its site{"\u2019"}s page.
          </p>
        </Container>
      </section>
    </>
  );
}
