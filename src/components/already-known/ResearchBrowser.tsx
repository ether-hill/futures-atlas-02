"use client";

import { useEffect, useMemo, useState } from "react";
import { ResearchCard } from "./ResearchCard";
import { KIND_LABEL, KIND_ORDER, REGIONS, type Region, type ResearchEntry, type ResearchKind } from "@/data/already-known/research-types";

type Sort = "newest" | "oldest" | "az";
const SORT_LABEL: Record<Sort, string> = { newest: "Newest first", oldest: "Oldest first", az: "A to Z" };
const bare = (s: string) => s.replace(/^[^\p{L}\p{N}]+/u, "").toLowerCase();

/**
 * The research directory, ported from ToneGen's DirectoryBrowser: a sticky
 * left rail of search, kinds and tags beside a grid of cards grouped by kind.
 * No ranking, only kinds and tags. Within each kind the default order is
 * newest first (an entry with no year sorts last); the toolbar at the top
 * right changes the order and narrows by region or to checked entries.
 *
 * A link to one card (`#<slug>`, which is how a record's source numbers
 * arrive here) clears the filters so the card is on the page to land on.
 */
export function ResearchBrowser({ entries }: { entries: ResearchEntry[] }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<ResearchKind | null>(null);
  const [tag, setTag] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>("newest");
  const [region, setRegion] = useState<Region | "">("");
  const [checkedOnly, setCheckedOnly] = useState(false);

  useEffect(() => {
    const onHash = () => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (!id || !entries.some((e) => e.slug === id)) return;
      setKind(null);
      setTag(null);
      setQ("");
      setRegion("");
      setCheckedOnly(false);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [entries]);

  const kindCounts = useMemo(() => {
    const m = new Map<ResearchKind, number>();
    for (const e of entries) m.set(e.kind, (m.get(e.kind) ?? 0) + 1);
    return m;
  }, [entries]);

  const tagCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const e of entries) for (const t of e.tags) m.set(t, (m.get(t) ?? 0) + 1);
    return [...m.entries()]
      .filter(([, n]) => n > 1)
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 28);
  }, [entries]);

  const needle = q.trim().toLowerCase();
  const regionCounts = useMemo(() => {
    const m = new Map<Region, number>();
    for (const e of entries) for (const r of e.regions ?? []) m.set(r, (m.get(r) ?? 0) + 1);
    return m;
  }, [entries]);

  const ordered = useMemo(() => {
    const xs = [...entries];
    if (sort === "az") return xs.sort((a, b) => bare(a.name).localeCompare(bare(b.name), "en"));
    const dir = sort === "newest" ? -1 : 1;
    return xs.sort((a, b) => {
      if (a.year === undefined && b.year === undefined) return bare(a.name).localeCompare(bare(b.name), "en");
      if (a.year === undefined) return 1;
      if (b.year === undefined) return -1;
      return dir * (a.year - b.year) || bare(a.name).localeCompare(bare(b.name), "en");
    });
  }, [entries, sort]);

  const filtered = ordered.filter((e) => {
    if (kind && e.kind !== kind) return false;
    if (region && !(e.regions ?? []).includes(region)) return false;
    if (checkedOnly && !e.verified) return false;
    if (tag && !e.tags.includes(tag)) return false;
    if (!needle) return true;
    return (
      e.name.toLowerCase().includes(needle) ||
      e.tagline.toLowerCase().includes(needle) ||
      e.description.toLowerCase().includes(needle) ||
      (e.authors ?? "").toLowerCase().includes(needle) ||
      (e.quote ?? "").toLowerCase().includes(needle) ||
      e.tags.some((t) => t.includes(needle))
    );
  });

  const grouped = useMemo(() => {
    const m = new Map<ResearchKind, ResearchEntry[]>();
    for (const e of filtered) (m.get(e.kind) ?? m.set(e.kind, []).get(e.kind)!).push(e);
    return KIND_ORDER.filter((k) => m.has(k)).map((k) => [k, m.get(k)!] as const);
  }, [filtered]);

  const toggleTag = (t: string) => setTag((cur) => (cur === t ? null : t));

  return (
    <div className="rs-layout">
      <aside className="rs-rail">
        <div className="rs-panel rs-search">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the directory"
            aria-label="Search the research directory"
            className="rs-input"
          />
        </div>

        <nav className="rs-panel rs-list" aria-label="Filter by kind">
          <button type="button" className="rs-row" data-on={!kind} onClick={() => setKind(null)}>
            <span>Everything</span>
            <span className="rs-count">{entries.length}</span>
          </button>
          {KIND_ORDER.map((k) => {
            const n = kindCounts.get(k) ?? 0;
            if (!n) return null;
            return (
              <button key={k} type="button" className="rs-row" data-on={kind === k} onClick={() => setKind(kind === k ? null : k)}>
                <span>{KIND_LABEL[k]}</span>
                <span className="rs-count">{n}</span>
              </button>
            );
          })}
        </nav>

        {tagCounts.length > 0 && (
          <div className="rs-panel">
            <div className="rs-label">Tags</div>
            <div className="rs-railtags">
              {tagCounts.map(([t, n]) => (
                <button key={t} type="button" className="rs-railtag" data-on={tag === t} onClick={() => toggleTag(t)}>
                  {t} <em>{n}</em>
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>

      <div className="rs-main">
        <div className="rs-toolbar">
          <p className="rs-status" aria-live="polite">
            {tag || needle || kind || region || checkedOnly ? (
              <>
                {filtered.length} {filtered.length === 1 ? "entry" : "entries"}
                {kind ? ` in ${KIND_LABEL[kind]}` : ""}
                {region ? ` \u00b7 ${region}` : ""}
                {tag ? ` tagged \u201c${tag}\u201d` : ""}
                {needle ? ` matching \u201c${q.trim()}\u201d` : ""}
                {checkedOnly ? " \u00b7 checked only" : ""}{" "}
                <button
                  type="button"
                  className="rs-clear"
                  onClick={() => {
                    setKind(null);
                    setTag(null);
                    setQ("");
                    setRegion("");
                    setCheckedOnly(false);
                  }}
                >
                  Clear
                </button>
              </>
            ) : (
              SORT_LABEL[sort]
            )}
          </p>
          <div className="rs-controls">
            <label className="rs-select">
              <span>Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                {(Object.keys(SORT_LABEL) as Sort[]).map((k) => (
                  <option key={k} value={k}>
                    {SORT_LABEL[k]}
                  </option>
                ))}
              </select>
            </label>
            <label className="rs-select">
              <span>Region</span>
              <select value={region} onChange={(e) => setRegion(e.target.value as Region | "")}>
                <option value="">Everywhere</option>
                {REGIONS.filter((r) => regionCounts.get(r)).map((r) => (
                  <option key={r} value={r}>
                    {r} ({regionCounts.get(r)})
                  </option>
                ))}
              </select>
            </label>
            <label className="rs-check">
              <input type="checkbox" checked={checkedOnly} onChange={(e) => setCheckedOnly(e.target.checked)} />
              <span>Checked only</span>
            </label>
          </div>
        </div>

        {filtered.length === 0 && <p className="rs-empty">Nothing matches. Try clearing a filter.</p>}

        {grouped.map(([k, list]) => (
          <section key={k} className="rs-section" id={`rs-${k}`}>
            <h2 className="rs-kind">
              {KIND_LABEL[k]} <em>{list.length}</em>
            </h2>
            <div className={k === "source" ? "rs-grid rs-grid--sources" : "rs-grid"}>
              {list.map((e) => (
                <ResearchCard key={e.slug} entry={e} activeTag={tag} onTag={toggleTag} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
