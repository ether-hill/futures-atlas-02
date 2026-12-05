"use client";

import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { equalEarthLngLat } from "@/lib/already-known/equal-earth";

const OUTLINE = "/unlost-city/equal-earth.json";

/**
 * Resolve a CSS colour token to rgba for MapLibre, which parses neither
 * var() nor oklch()/color-mix(). A 1px canvas fill does the conversion, so
 * the map follows the live theme tokens and holds no colour of its own.
 */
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

function paint(el: HTMLElement) {
  return {
    sphere: token(el, "--panel"),
    graticule: token(el, "--text", 0.08),
    land: token(el, "--text", 0.22),
    border: token(el, "--bg", 0.55),
    outline: token(el, "--text", 0.25),
    dot: token(el, "--accent"),
    halo: token(el, "--accent", 0.22),
    ring: token(el, "--bg"),
  };
}

/** A locator map in the Equal Earth projection, drawn by MapLibre GL JS. */
export function SiteMap({ lat, lon, site, zoom = 0 }: { lat: number; lon: number; site: string; zoom?: number }) {
  const box = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    let map: import("maplibre-gl").Map | undefined;
    let observer: MutationObserver | undefined;
    let cancelled = false;
    (async () => {
      const maplibre = await import("maplibre-gl");
      if (cancelled) return;
      // v6 finds its worker beside its own script, which the bundler moves.
      // Point it at the worker file, emitted by the bundler as an asset.
      maplibre.setWorkerUrl(new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).href);
      const c = paint(el);
      const at = equalEarthLngLat(lon, lat);
      try {
        const m = new maplibre.Map({
          container: el,
          style: {
            version: 8,
            sources: {
              world: { type: "geojson", data: OUTLINE },
              site: { type: "geojson", data: { type: "Feature", properties: {}, geometry: { type: "Point", coordinates: at } } },
            },
            layers: [
              { id: "sphere", type: "fill", source: "world", filter: ["==", ["get", "layer"], "sphere"], paint: { "fill-color": c.sphere } },
              { id: "graticule", type: "line", source: "world", filter: ["==", ["get", "layer"], "graticule"], paint: { "line-color": c.graticule, "line-width": 0.75 } },
              { id: "land", type: "fill", source: "world", filter: ["==", ["get", "layer"], "land"], paint: { "fill-color": c.land } },
              { id: "border", type: "line", source: "world", filter: ["==", ["get", "layer"], "border"], paint: { "line-color": c.border, "line-width": 0.6 } },
              { id: "outline", type: "line", source: "world", filter: ["==", ["get", "layer"], "sphere"], paint: { "line-color": c.outline, "line-width": 1 } },
              { id: "halo", type: "circle", source: "site", paint: { "circle-radius": 16, "circle-color": c.halo } },
              { id: "dot", type: "circle", source: "site", paint: { "circle-radius": 6, "circle-color": c.dot, "circle-stroke-width": 2, "circle-stroke-color": c.ring } },
            ],
          },
          // The outline spans ±179.91° (see the script's K). A box from -180
          // to 180 reads as zero wide to MapLibre, so stay inside it.
          bounds: [
            [-179.9, -65.6],
            [179.9, 65.6],
          ],
          fitBoundsOptions: { padding: 12 },
          maxZoom: 4.5,
          renderWorldCopies: false,
          dragRotate: false,
          pitchWithRotate: false,
          scrollZoom: false, // the page scrolls past it; zoom with the buttons or a pinch
          // Natural Earth is public domain; the figure caption names it and the projection.
          attributionControl: false,
        });
        map = m;
        m.touchZoomRotate.disableRotation();
        m.keyboard.disableRotation();
        m.addControl(new maplibre.NavigationControl({ showCompass: false }), "top-right");
        m.on("error", () => setFailed(true));
        // No zooming out past the whole world (maxBounds would crop the poles
        // instead: it forbids any view wider than its box).
        // Then lean in toward the site by `zoom` levels (a narrow box would
        // otherwise show the whole world small, mostly empty above and below).
        m.once("load", () => {
          if (!zoom) return m.setMinZoom(m.getZoom());
          // Fill the box with the world (maxBounds raises the zoom until no
          // empty band shows above or below), then lean in by `zoom` levels,
          // centred on the site as far as the edges allow.
          m.setMaxBounds([
            [-179.9, -65.6],
            [179.9, 65.6],
          ]);
          m.setMinZoom(m.getZoom());
          m.jumpTo({ center: at, zoom: m.getZoom() + zoom });
        });
        // Follow theme switches: the tokens change, the paint is re-read.
        observer = new MutationObserver(() => {
          if (!map?.isStyleLoaded()) return;
          const p = paint(el);
          map.setPaintProperty("sphere", "fill-color", p.sphere);
          map.setPaintProperty("graticule", "line-color", p.graticule);
          map.setPaintProperty("land", "fill-color", p.land);
          map.setPaintProperty("border", "line-color", p.border);
          map.setPaintProperty("outline", "line-color", p.outline);
          map.setPaintProperty("halo", "circle-color", p.halo);
          map.setPaintProperty("dot", "circle-color", p.dot);
          map.setPaintProperty("dot", "circle-stroke-color", p.ring);
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme", "style"] });
      } catch {
        setFailed(true); // no WebGL: the caption still says where it is
      }
    })();
    return () => {
      cancelled = true;
      observer?.disconnect();
      map?.remove();
    };
  }, [lat, lon, zoom]);

  return (
    <div
      ref={box}
      role="img"
      aria-label={`Map: where ${site} is, marked on a world map in the Equal Earth projection`}
      className="ak-map h-full w-full"
      data-failed={failed || undefined}
    />
  );
}
