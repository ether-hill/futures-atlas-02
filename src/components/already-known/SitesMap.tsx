"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { marked } from "./QuoteDeck";

export interface MapSite {
  slug: string;
  site: string;
  place: string;
  lat: number;
  lon: number;
  href: string;
  /** The published claim: shown when no model is quoted on Claims. */
  claim: string;
  truth: string;
  /** The first model sentence on the site's Claims card, as on that card. */
  quote?: { text: string; model: string; others: number };
  photo?: { src: string; alt: string; credit: string; license: string };
}

/**
 * Satellite imagery: EOxCloudless 2016 (Sentinel-2, cloud-free mosaic),
 * CC BY 4.0. 2018 onward is non-commercial, and the 2017 layer serves the
 * oceans but every land tile white (checked 2026-12-05), so 2016 it is. Hot-linked from EOX's tile server, which sends CORS
 * headers. Sentinel-2 is 10 m imagery, so tiles stop at zoom 14 and the map
 * enlarges them beyond that rather than asking for tiles that do not exist.
 */
const TILES = "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg";
const ATTRIBUTION =
  '<a href="https://cloudless.eox.at" target="_blank" rel="noopener">EOxCloudless 2016</a> by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016), <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>';

/** Token → rgba (MapLibre parses neither var() nor oklch); see SiteMap. */
function token(el: HTMLElement, name: string, alpha = 1): string {
  const probe = document.createElement("span");
  probe.style.color = `var(${name})`;
  el.appendChild(probe);
  const css = getComputedStyle(probe).color;
  probe.remove();
  const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
  ctx.fillStyle = css;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
  return `rgba(${r},${g},${b},${alpha})`;
}

/**
 * Every register site on a satellite globe. A pin opens a mini record beside
 * the map; the list under it does the same, so the map is never the only way
 * to a site (keyboard, screen readers, a failed WebGL context).
 */
export function SitesMap({ sites }: { sites: MapSite[] }) {
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("maplibre-gl").Map | null>(null);
  const [sel, setSel] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const current = sites.find((s) => s.slug === sel) ?? null;

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let cancelled = false;
    let map: import("maplibre-gl").Map | undefined;
    (async () => {
      const maplibre = await import("maplibre-gl");
      if (cancelled) return;
      maplibre.setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href);
      const pin = token(el, "--accent");
      const ring = token(el, "--paper");
      try {
        map = new maplibre.Map({
          container: el,
          style: {
            version: 8,
            projection: { type: "globe" },
            sources: {
              sat: { type: "raster", tiles: [TILES], tileSize: 256, maxzoom: 14, attribution: ATTRIBUTION },
              sites: {
                type: "geojson",
                data: {
                  type: "FeatureCollection",
                  features: sites.map((s) => ({ type: "Feature", properties: { slug: s.slug, site: s.site }, geometry: { type: "Point", coordinates: [s.lon, s.lat] } })),
                },
              },
            },
            layers: [
              { id: "sat", type: "raster", source: "sat" },
              { id: "pin-halo", type: "circle", source: "sites", paint: { "circle-radius": ["case", ["boolean", ["feature-state", "on"], false], 18, 11], "circle-color": pin, "circle-opacity": 0.3 } },
              {
                id: "pin",
                type: "circle",
                source: "sites",
                paint: { "circle-radius": ["case", ["boolean", ["feature-state", "on"], false], 8, 6], "circle-color": pin, "circle-stroke-width": 2, "circle-stroke-color": ring },
              },
            ],
          },
          center: [55, 18],
          zoom: 2.2,
          maxZoom: 16,
          // Scrolling the page past the map must not zoom it: ctrl/cmd+scroll
          // or two fingers do, and the map says so when you try.
          cooperativeGestures: true,
          attributionControl: { compact: true },
        });
        mapRef.current = map;
        map.addControl(new maplibre.NavigationControl({ visualizePitch: true }), "top-right");
        map.addControl(new maplibre.FullscreenControl(), "top-right");
        map.addControl(new maplibre.ScaleControl({ unit: "metric" }), "bottom-left");
        map.on("error", (e) => {
          // A missing tile is not a broken map; a lost context is.
          if (!(e as { tile?: unknown }).tile && !(e as { sourceId?: string }).sourceId) setFailed(true);
        });
        // Features need ids for feature-state: the index in `sites`.
        map.on("load", () => {
          const src = map!.getSource("sites") as import("maplibre-gl").GeoJSONSource;
          src.setData({
            type: "FeatureCollection",
            features: sites.map((s, i) => ({ type: "Feature", id: i, properties: { slug: s.slug, site: s.site }, geometry: { type: "Point", coordinates: [s.lon, s.lat] } })),
          });
        });
        const tip = new maplibre.Popup({ closeButton: false, closeOnClick: false, offset: 12, className: "ak-sitesmap__tip" });
        map.on("mouseenter", "pin", (e) => {
          map!.getCanvas().style.cursor = "pointer";
          const f = e.features?.[0];
          if (f) tip.setLngLat((f.geometry as GeoJSON.Point).coordinates as [number, number]).setText(String(f.properties.site)).addTo(map!);
        });
        map.on("mouseleave", "pin", () => {
          map!.getCanvas().style.cursor = "";
          tip.remove();
        });
        map.on("click", "pin", (e) => {
          const f = e.features?.[0];
          if (f) setSel(String(f.properties.slug));
        });
      } catch {
        setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
      map?.remove();
      mapRef.current = null;
    };
  }, [sites]);

  // Selecting (from a pin or the list) highlights the pin and flies there.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !map.isStyleLoaded()) return;
    sites.forEach((s, i) => map.setFeatureState({ source: "sites", id: i }, { on: s.slug === sel }));
    const s = sites.find((x) => x.slug === sel);
    if (!s) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const to = { center: [s.lon, s.lat] as [number, number], zoom: Math.max(map.getZoom(), 5.5) };
    if (reduce) map.jumpTo(to);
    else map.flyTo({ ...to, duration: 1800, essential: false });
  }, [sel, sites]);

  return (
    <div className="ak-sitesmap">
      <div className="ak-sitesmap__frame">
        <div ref={box} className="ak-sitesmap__map" role="region" aria-label={`Satellite map of the ${sites.length} sites in the register`} data-failed={failed || undefined} />
        {current && (
          <aside className="ak-sitesmap__card" aria-live="polite" aria-label={`${current.site}, a short record`}>
            <button type="button" className="ak-sitesmap__close" onClick={() => setSel(null)} aria-label="Close">
              <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
                <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
              </svg>
            </button>
            {current.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={current.photo.src.replace("/960px-", "/500px-")} alt={current.photo.alt} crossOrigin="anonymous" loading="lazy" className="ak-sitesmap__img" />
            )}
            <div className="ak-sitesmap__body">
              <p className="ak-sitesmap__place">{current.place}</p>
              <h3 className="ak-sitesmap__site">{current.site}</h3>
              <p className="ak-sitesmap__label">{current.quote ? "What the models say" : "The claim"}</p>
              <p className="ak-sitesmap__claim">
                {"“"}
                {marked(current.quote?.text ?? current.claim)}
                {"”"}
              </p>
              {current.quote && (
                <p className="ak-sitesmap__models">
                  {current.quote.model}
                  {current.quote.others > 0 && `, and ${current.quote.others} other model${current.quote.others === 1 ? "" : "s"}`}
                </p>
              )}
              <p className="ak-sitesmap__label">What the record shows</p>
              <p className="ak-sitesmap__truth">{current.truth}</p>
              <Link href={current.href} className="ak-sitesmap__more">
                The full record {"→"}
              </Link>
              {current.photo && (
                <p className="ak-sitesmap__credit">
                  Photo: {current.photo.credit} · {current.photo.license} · Wikimedia Commons
                </p>
              )}
            </div>
          </aside>
        )}
      </div>
      <ul className="ak-sitesmap__list" aria-label="Sites on the map">
        {sites.map((s) => (
          <li key={s.slug}>
            <button type="button" onClick={() => setSel(s.slug)} aria-pressed={s.slug === sel}>
              {s.site}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
