/**
 * Equal Earth (Šavrič, Patterson & Jenny 2018), as d3-geo computes it, written
 * as the longitude/latitude whose Web Mercator position is the Equal Earth
 * position. MapLibre has no Equal Earth projection, so the world outline is
 * pre-projected this way (scripts/already-known-equal-earth.mjs) and the site
 * marker goes through the same function. K must equal the script's K, which
 * it also writes into the outline file.
 */
export const K = 1.1601223204418578;

const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2;

export function equalEarthLngLat(lon: number, lat: number): [number, number] {
  const lambda = (lon * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;
  const l = Math.asin(M * Math.sin(phi));
  const l2 = l * l, l6 = l2 * l2 * l2;
  const x = (lambda * Math.cos(l)) / (M * (A1 + 3 * A2 * l2 + l6 * (7 * A3 + 9 * A4 * l2)));
  const y = l * (A1 + A2 * l2 + l6 * (A3 + A4 * l2));
  const mx = K * x, my = K * y;
  return [(mx * 180) / Math.PI, ((2 * Math.atan(Math.exp(my)) - Math.PI / 2) * 180) / Math.PI];
}
