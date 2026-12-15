import type { Metadata } from "next";
import { projects } from "@/data/projects";

/**
 * Open Graph cards for the pages that have one of their own. Each is a
 * 1200×630 screengrab of the page itself, in public/og/, so a shared link
 * previews as the thing it opens rather than as the site's default card.
 *
 * Gated pages use this twice: on the page, and on the sign-in form that an
 * anonymous visitor (or a link unfurler) is rewritten to. The form reads the
 * `next` path and serves that page's card, so a private link still previews
 * as the page it leads to.
 */
export const OG_IMAGES: Record<string, { image: string; title: string }> = {
  "/": { image: "/og/home.jpg", title: "Futures Atlas, a catalogue of possible worlds" },
  "/plan": { image: "/og/plan.jpg", title: "The plan. Futures Atlas" },
  "/mocks/instagram": { image: "/og/instagram-preview.jpg", title: "Instagram preview. Futures Atlas" },
};

/**
 * Every project's share card: 1200×630 in public/og/projects/<id>.jpg (cropped
 * from its card image, or a screengrab of its page where it has none). A few
 * projects made their own card first; those stay.
 */
const PROJECT_OG_OVERRIDE: Record<string, string> = {
  "doom-score": "/og/doom-score-play.jpg",
  "odds-of-surviving-ai": "/og/the-odds.png",
  "max-tegmark-ai-futures": "/og/max-tegmark.png",
};
export const projectOgImage = (id: string) => PROJECT_OG_OVERRIDE[id] ?? `/og/projects/${id}.jpg`;

/**
 * Open Graph + Twitter metadata for a project, from its entry in projects.ts:
 * title, tagline as the description, and its 1200×630 card. Spread it into a
 * project's layout (so sub-pages share as the project, not as the homepage) or
 * page; pass `over` where the page has its own wording.
 */
export function projectShare(id: string, over?: { title?: string; description?: string }): Pick<Metadata, "openGraph" | "twitter"> {
  const p = projects.find((x) => x.id === id);
  if (!p) throw new Error(`projectShare: no project "${id}" in projects.ts`);
  const title = over?.title ?? p.title;
  const description = over?.description ?? p.tagline;
  const image = { url: projectOgImage(id), width: 1200, height: 630, alt: p.title };
  return {
    openGraph: { type: "website", siteName: "Futures Atlas", title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

/** The project a path belongs to (the longest matching project path). */
function projectAt(pathname: string) {
  return projects
    .filter((p): p is typeof p & { path: string } => !!p.path && (pathname === p.path || pathname.startsWith(`${p.path}/`)))
    .sort((a, b) => b.path.length - a.path.length)[0];
}

/**
 * The card for a path: its own, else its project's, else null. The sign-in
 * form uses this, so a draft project's link still previews as that project.
 */
export function ogFor(pathname: string): { image: string; title: string; description?: string } | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (OG_IMAGES[path]) return OG_IMAGES[path];
  const p = projectAt(path);
  return p ? { image: projectOgImage(p.id), title: p.title, description: p.tagline } : null;
}
