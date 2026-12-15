/**
 * Physarium's pages. The overview is the project's front door; the studio
 * (the tool itself) lives one level down so the front door can introduce it.
 */
export const PHY_TITLE = "Physarium";
export const PHY_BASE = "/physarium";
/** The full tool ("Advanced"); its URL predates Basic and is kept for share links. */
export const PHY_STUDIO = `${PHY_BASE}/studio`;
/** The light version, for slower machines and first steps. */
export const PHY_BASIC = `${PHY_BASE}/basic`;

export const PHY_PAGES = [
  { href: PHY_BASE, label: "Overview" },
  { href: PHY_BASIC, label: "Basic" },
  { href: PHY_STUDIO, label: "Advanced" },
  { href: `${PHY_BASE}/gallery`, label: "Gallery" },
  { href: `${PHY_BASE}/manual`, label: "Manual" },
  { href: `${PHY_BASE}/developers`, label: "Developers" },
] as const;

/** The public repository the site (and Physarium with it) is built from. */
export const REPO = "https://github.com/ether-hill/futures-atlas-02";
export const REPO_TREE = `${REPO}/tree/main`;
export const REPO_BLOB = `${REPO}/blob/main`;
