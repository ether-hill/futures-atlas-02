import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { HeroField } from "@/components/HeroField";
import { Reveal } from "@/components/Reveal";
import { ProjectGrid } from "@/components/ProjectCard";
import { homepageProjects } from "@/data/projects";
import { FeedMasonry } from "@/components/FeedMasonry";
import { editorPosts, livePosts } from "@/data/posts";
import { prototypesFor } from "@/data/prototypes";
import { getListingEditor } from "@/lib/editor";
import { HeroMontage } from "@/components/physarium/HeroMontage";
import {
  PHY_BASIC,
  PHY_STUDIO,
  PHY_TAGLINE,
  PHY_TITLE,
} from "@/data/physarium/meta";
import { StackBanner } from "@/components/StackBanner";
import { loadMarks } from "@/app/mocks/stack-games/marks";
import { OG_IMAGES } from "@/lib/og";

export const metadata: Metadata = {
  openGraph: { images: [OG_IMAGES["/"].image] },
  twitter: { card: "summary_large_image", images: [OG_IMAGES["/"].image] },
};

// The stack banner plays the About page's inventory as a game of falling
// blocks; marks are inlined server-side so each brick carries its brand colour.
const marks = loadMarks();

/** The homepage hero: the Physarium montage (true) or Field Dynamics with "Mapping foresight" (false). */
const PHYSARIUM_HERO = true;

export default async function Home() {
  // The homepage strip is public-facing: always live projects only, even for a
  // signed-in editor. Drafts are visible on /projects, not here.
  const isEditor = Boolean(await getListingEditor());
  const recent = homepageProjects.slice(0, 6);
  // The feed is staging-only (STAGING_ONLY in src/middleware.ts). Production
  // does not link to it, so the homepage does not carry it either — a masonry
  // of posts whose every card leads to a 404 is worse than no masonry.
  const feedHere = process.env.VERCEL_ENV !== "production";
  // Newest fifteen, but never a set with no video in it: the masonry plays them
  // in place, and chronology alone can leave every one of them just out of range.
  const source = isEditor ? editorPosts : livePosts;
  const latestPosts = (() => {
    const head = source.slice(0, 15);
    if (head.some((p) => p.kind === "video")) return head;
    const vid = source.find((p) => p.kind === "video");
    return vid ? [...head.slice(0, 14), vid] : head;
  })();

  /**
   * A per-request seed for the bench card's opening face.
   *
   * Computed on the SERVER and passed down so both renders agree: a
   * Math.random() at mount would give the client a different first specimen than
   * the HTML it is hydrating, and React tears the tree down over that.
   */
  const benchSeed = Date.now();

  return (
    <div>
      {/* Hero, an always-black stage (does not follow the light theme) with
          Generatives "Field Dynamics" flowing behind the headline */}
      <section
        data-fa-hero
        /* The body reserves the bar's height on every page, so the hero has to
           climb back over it to run full bleed — otherwise the visualisation
           starts below a strip of page background. The inner padding already
           clears the bar, so nothing lands underneath it. */
        className="relative mt-[calc(-1*var(--fa-nav-h))] flex min-h-[100svh] items-end overflow-hidden border-b border-ink bg-black"
      >
        {/* Since 2026-12-15 the Physarium montage, everywhere, in place of Field
            Dynamics. Set PHYSARIUM_HERO to false to bring "Mapping foresight" back. */}
        {PHYSARIUM_HERO ? (
          <>
            <HeroMontage
              src="/physarium/hero.mp4?v=2"
              poster="/physarium/hero.jpg?v=2"
              videoClass="absolute inset-0 h-full w-full object-cover"
              pauseClass="absolute bottom-[clamp(16px,2vw,28px)] right-[clamp(16px,2vw,28px)] z-[2] grid h-11 w-11 place-items-center rounded-full border border-paper/35 bg-black/45 font-mono text-[12px] text-paper backdrop-blur-sm transition-colors hover:border-paper"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
            />
          </>
        ) : (
          <HeroField />
        )}
        <Container className="relative z-[1] pt-[clamp(96px,16vh,200px)] pb-[clamp(44px,7vh,84px)]">
          {PHYSARIUM_HERO ? (
            <Reveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper/70">
                A slime-mould studio
              </p>
              <h1 className="mt-4 max-w-[16ch] text-[clamp(40px,8vw,120px)] font-extrabold leading-[0.92] tracking-[-0.03em] !text-paper text-balance">
                {PHY_TITLE}
              </h1>
              <p className="mt-7 max-w-[620px] text-[clamp(13px,1.4vw,16px)] leading-[1.7] text-paper/80">
                {PHY_TAGLINE}
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  href={PHY_BASIC}
                  className="inline-flex items-center gap-2.5 rounded-[2px] bg-accent px-[22px] py-3.5 font-mono text-[12px] uppercase tracking-[0.1em] text-paper transition-colors hover:bg-accent-press"
                >
                  Start with Basic <span className="text-[14px]">→</span>
                </Link>
                <Link
                  href={PHY_STUDIO}
                  className="inline-flex items-center gap-2.5 rounded-[2px] border-[1.5px] border-paper/35 px-[22px] py-3.5 font-mono text-[12px] uppercase tracking-[0.1em] text-paper transition-colors hover:border-paper"
                >
                  Open Advanced
                </Link>
                <Link
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-[14px] py-3.5 font-mono text-[12px] uppercase tracking-[0.1em] text-paper/75 transition-colors hover:text-paper"
                >
                  Browse the atlas <span className="text-[14px]">↓</span>
                </Link>
              </div>
            </Reveal>
          ) : (
            <Reveal>
              <h1 className="max-w-[16ch] text-[clamp(40px,8vw,120px)] font-extrabold leading-[0.92] tracking-[-0.03em] !text-paper text-balance">
                Mapping foresight
              </h1>
              <p className="mt-7 max-w-[620px] text-[clamp(13px,1.4vw,16px)] leading-[1.7] text-paper/70">
                Speculative-design projects, open-source tools, apps and
                prototypes exploring compute: quantum systems, AI, and the power
                structures driving them.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <Link
                  href="#projects"
                  className="inline-flex items-center gap-2.5 rounded-[2px] bg-accent px-[22px] py-3.5 font-mono text-[12px] uppercase tracking-[0.1em] text-paper transition-colors hover:bg-accent-press"
                >
                  Browse the atlas <span className="text-[14px]">↓</span>
                </Link>
              </div>
            </Reveal>
          )}
        </Container>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="scroll-mt-20 bg-surface py-[clamp(58px,9vw,130px)]"
      >
        <Container>
          <Reveal>
            <h2 className="max-w-[20ch] text-[clamp(32px,4.6vw,68px)] font-extrabold leading-[0.98] tracking-[-0.022em] text-ink text-balance">
              Recent projects
            </h2>
            <p className="mb-[clamp(30px,5vw,56px)] mt-6 max-w-[620px] text-[clamp(13px,1.4vw,16px)] leading-[1.7] text-ink/70">
              Tools, games and live simulations, mostly about compute and who
              ends up owning it.
            </p>
          </Reveal>

          <Reveal>
            <ProjectGrid items={recent} showVisibility={isEditor} />
            <div className="mt-[clamp(32px,5vw,56px)] flex justify-center">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2.5 rounded-[2px] border-[1.5px] border-ink/25 px-[22px] py-3.5 font-mono text-[12px] uppercase tracking-[0.1em] text-ink transition-colors hover:border-ink"
              >
                View all projects <span className="text-[14px]">→</span>
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* The feed, as a masonry of the newest posts — videos play in place */}
      {feedHere ? (
        <FeedMasonry
          posts={latestPosts}
          showVisibility={isEditor}
          benchSeed={benchSeed}
          prototypes={prototypesFor(isEditor)}
        />
      ) : null}

      {/* Tech banner, the whole band links to the About page's stack + workflow */}
      <section className="border-t border-ink/15 bg-band">
        <Container className="py-[clamp(56px,9vw,120px)]">
          <Reveal>
            <Link href="/about" className="group block">
              <p className="eyebrow mb-6">Built in the open</p>
              <h2 className="max-w-[24ch] text-[clamp(28px,4.2vw,60px)] font-extrabold leading-[1.02] tracking-[-0.022em] !text-paper text-balance">
                Every project documents the AI systems and creative code it&rsquo;s
                made with.
              </h2>
              <div className="mt-[clamp(28px,4vw,48px)]">
                <StackBanner marks={marks} />
              </div>
              <span className="mt-[clamp(28px,4vw,44px)] inline-flex items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.1em] text-paper/80 underline-offset-4 transition-colors group-hover:text-paper group-hover:underline">
                The full stack <span className="text-[14px]">→</span>
              </span>
            </Link>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
