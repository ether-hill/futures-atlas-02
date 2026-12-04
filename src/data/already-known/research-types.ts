/**
 * The research directory (/already-known/research): studies, books,
 * journalism, projects, organisations and datasets on colonial "discovery"
 * history in archaeology and on how it reaches AI, plus every source the
 * register cites. Same shape as ToneGen's directory, on purpose: one way of
 * browsing a field across the studio's projects.
 *
 * `verified` means the canonical URL was opened and the entry checked
 * against it (title, authors, year, what it says) when it was written.
 * Unverified entries are listed and flagged, never silently counted.
 * Descriptions say only what the page or abstract supports.
 */
export type ResearchKind = "study" | "book" | "article" | "media" | "project" | "organisation" | "dataset" | "source";

export interface ResearchLink {
  label: string;
  href: string;
}

export interface ResearchEntry {
  slug: string;
  name: string;
  kind: ResearchKind;
  tagline: string;
  description: string;
  url: string;
  links?: ResearchLink[];
  era?: string;
  location?: string;
  authors?: string;
  /** Hot-linked from the publisher; confirmed to load when the entry was written. */
  image?: string;
  imageCredit?: string;
  imageCreditUrl?: string;
  /**
   * Set ONLY when the picture is not the work's own (a photo of the site a
   * study is about, an organisation's logo). Printed over the image, so it
   * can never be mistaken for the work's cover. The ToneGen rule.
   */
  imageCaption?: string;
  tags: string[];
  verified: boolean;
  verifiedHow?: string;
  /** Register sources only: the line from the page that we cite. */
  quote?: string;
  /** Derived in lib/already-known/research.ts, for the filters. */
  year?: number;
  regions?: Region[];
}

export const REGIONS = ["Africa", "Americas", "Asia", "Middle East", "Oceania", "Europe", "Global"] as const;
export type Region = (typeof REGIONS)[number];

export const KIND_ORDER: ResearchKind[] = ["study", "book", "article", "media", "project", "organisation", "dataset", "source"];

export const KIND_LABEL: Record<ResearchKind, string> = {
  study: "Studies and papers",
  book: "Books",
  article: "Journalism and essays",
  media: "Film, audio and media",
  project: "Projects",
  organisation: "Organisations",
  dataset: "Datasets and tools",
  source: "Cited in the register",
};

export const KIND_SINGULAR: Record<ResearchKind, string> = {
  study: "Study",
  book: "Book",
  article: "Article",
  media: "Media",
  project: "Project",
  organisation: "Organisation",
  dataset: "Dataset",
  source: "Register source",
};

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}
