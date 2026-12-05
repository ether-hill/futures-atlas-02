#!/usr/bin/env node
/**
 * Unlost City: the world outline for the site maps, in the Equal Earth projection.
 *
 *   npm i --no-save d3-geo d3-geo-projection topojson-client world-atlas
 *   node scripts/already-known-equal-earth.mjs
 *
 * MapLibre GL JS draws Mercator, globe and vertical-perspective only; it has
 * no Equal Earth. So the projecting happens here, once: Natural Earth land
 * and borders (world-atlas, public domain) are projected to Equal Earth with
 * d3-geo, which also cuts shapes at the antimeridian, and each projected
 * point is written as the longitude/latitude whose Web Mercator position IS
 * that Equal Earth position. MapLibre, drawing in Mercator, then shows an
 * Equal Earth map. The page projects the site marker with the same formula
 * (src/lib/already-known/equal-earth.ts), and K below must match K there.
 *
 * Output: public/unlost-city/equal-earth.json, committed. Rerun only to
 * change the outline's detail.
 */
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { geoEqualEarth, geoGraticule } from "d3-geo";
import { geoProject } from "d3-geo-projection";
import { feature, mesh } from "topojson-client";

const require = createRequire(import.meta.url);
const land50 = require("world-atlas/land-110m.json");
const countries = require("world-atlas/countries-110m.json");

const projection = geoEqualEarth().scale(1).translate([0, 0]).precision(0.01);
// x runs to ±2.7066 at the equator's ends; K maps that onto ±179.9° of Mercator.
const MAX_X = projection([180, 0])[0];
const K = (Math.PI * 0.9995) / MAX_X;
const toLngLat = ([x, y]) => {
  const mx = K * x;
  const my = -K * y; // d3's y points down
  return [+((mx * 180) / Math.PI).toFixed(2), +(((2 * Math.atan(Math.exp(my)) - Math.PI / 2) * 180) / Math.PI).toFixed(2)];
};
const mapCoords = (g) => {
  const walk = (c) => (typeof c[0] === "number" ? toLngLat(c) : c.map(walk));
  if (g.type === "GeometryCollection") return { ...g, geometries: g.geometries.map(mapCoords) };
  return { ...g, coordinates: walk(g.coordinates) };
};
const proj = (obj) => {
  const p = geoProject(obj, projection);
  if (p.type === "FeatureCollection") return p.features.map((f) => ({ ...f, geometry: mapCoords(f.geometry) }));
  if (p.type === "Feature") return [{ ...p, geometry: mapCoords(p.geometry) }];
  return [{ type: "Feature", properties: {}, geometry: mapCoords(p) }];
};
const tag = (fs, layer) => fs.filter((f) => f.geometry).map((f) => ({ type: "Feature", properties: { layer }, geometry: f.geometry }));

const sphere = tag(proj({ type: "Sphere" }), "sphere");
const graticule = tag(proj(geoGraticule().step([30, 30])()), "graticule");
const land = tag(proj(feature(land50, land50.objects.land)), "land");
const borders = tag(proj(mesh(countries, countries.objects.countries, (a, b) => a !== b)), "border");

const out = { type: "FeatureCollection", k: K, features: [...sphere, ...graticule, ...land, ...borders] };
writeFileSync("public/unlost-city/equal-earth.json", JSON.stringify(out));
console.log(`K = ${K}; ${out.features.length} features; ${(JSON.stringify(out).length / 1024).toFixed(0)} KB`);
