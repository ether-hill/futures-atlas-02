// Person pages v02. One WebGL surface holding everything gathered about a person,
// a text and line overlay, a camera, and a story that moves the camera across the surface.
const slug = new URLSearchParams(location.search).get('p') || (s => s[0] === 'story-maps' ? s[1] : s[0])(location.pathname.split('/').filter(Boolean));
const base = `people/${slug}/`;
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const rich = s => esc(s).replace(/&lt;(\/?)(i|b)&gt;/g, '<$1$2>');
const J = (u, opt) => fetch(u, opt).then(r => r.ok ? r.json() : null).catch(() => null);

const [D, story0, atlasMeta, land] = await Promise.all([J(base + 'dossier.json'), J(base + 'story.json', { cache: 'no-store' }), J(base + 'atlas.json'), J('vendor/land-110m.json')]);
if (!D) { document.body.innerHTML = '<p style="padding:40px">No dossier for this person yet. <a href="./">Back to all people</a></p>'; throw new Error('no dossier'); }
await Promise.all([document.fonts.load('700 40px "Hanken Grotesk"'), document.fonts.load('400 40px "Hanken Grotesk"'), document.fonts.load('italic 400 40px "Hanken Grotesk"'), document.fonts.load('600 40px "Hanken Grotesk"')]).catch(() => {});

const P = D.person; const surname = P.name.split(' ').at(-1);
document.title = P.name; $('#who').textContent = P.name; // a map with its own project URL (D.ownPath) links to its own film and raw pages, and has no "All maps" to go back to
const OWN = D.ownPath || slug; if (D.ownPath) document.querySelector('#rail a[href="./"]')?.remove();
$('#m-film').href = `${OWN}/film`; if (D.film === false) $('#m-film').style.display = 'none';
const openRaw = location.hash === '#raw';      // read now: start-up rewrites the hash
if (D.raw) { $('#m-raw').href = `${OWN}#raw`; $('#m-raw').hidden = false; }
// a phone, on a map that asks for it (D.mobileUX): the rail is a bar along the bottom, the map is laid out
// for a portrait screen with headings big enough to read, and a tap zooms to the picture first; the drawer
// opens from a "View details" button
const MOB = !!D.mobileUX && matchMedia('(max-width: 760px)').matches;
if (MOB) document.body.classList.add('mob');
let HEADS = 1;          // heading size, as a multiple of the desktop one
let focusO = null;      // on a phone: the picture zoomed to, whose details the button opens
// what a person or place is to the subject: "To Gulielma" on a life, the dossier's own label on a topic
const REL = P.relLabel || `To ${P.name.split(' ')[0]}`;
// Colours come from style.css's variables, which flip under html.dark (set by the site nav), so the surface
// follows the site's theme. readTheme() re-reads them; the observer at the foot redraws when the class changes.
let INK, MUTED, LINE, ACCENT, BG, CARD, COVER, LAND, LAND_EDGE, FA_BLUE, FA_BLUE_TEXT;
function readTheme() {
  const cs = getComputedStyle(document.documentElement), v = (n, d) => cs.getPropertyValue(n).trim() || d;
  INK = v('--ink', '#17191b'); MUTED = v('--muted', '#6f7377'); LINE = v('--line', '#d3d2cc'); ACCENT = v('--accent', '#1f6f5c'); BG = v('--bg', '#f1f1ee');
  CARD = v('--card', '#e7e6e0'); COVER = v('--cover', '#e9e7df'); LAND = v('--land', '#e3e2dc'); LAND_EDGE = v('--land-edge', '#c9c8c1');
  FA_BLUE = v('--fa-blue', '#1e7cbd'); FA_BLUE_TEXT = v('--fa-blue-text', FA_BLUE);   // futures-atlas-core --fa-accent, as sRGB
}
readTheme();
const FONT = '"Hanken Grotesk", system-ui, sans-serif';

// =====================================================================================
// Layout. Things are grouped by what they have to do with the person (home and family, the work,
// the people who wrote to them), not by what kind of file they are. A layout only sets targets;
// the frame loop moves every object from where it is to where it should be.
// =====================================================================================
const objs = [], byId = new Map();
let logoMarks = [], texts = [], oldTexts = [], rules = [], zones = {}, TL = { events: [] }, WORLD = { x: 0, y: 0, w: 1, h: 1 };
const MAP = { pts: [], obj: null, home: null };
let toneBtns = [];   // play buttons drawn under a heading (groups with `tones`), in world units

// =====================================================================================
// Tones. A group may carry the frequencies its figures match (`tones`: m, c, n, dish Hz,
// plate Hz); each plays as a plain sine wave, any number at once, until it is stopped.
// One engine serves the buttons on the surface and the ones in the list, keyed by Hz.
// =====================================================================================
const TONES = { ac: null, out: null, on: new Map() };
const fmtHz = hz => hz >= 1000 ? `${hz.toLocaleString('en-GB')} Hz` : `${hz} Hz`;
function toggleTone(hz) {
  if (!TONES.ac) {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ac.createDynamicsCompressor(), master = ac.createGain(); master.gain.value = 0.7;
    comp.connect(master); master.connect(ac.destination); TONES.ac = ac; TONES.out = comp;
  }
  const ac = TONES.ac; if (ac.state === 'suspended') ac.resume();
  const key = String(hz), on = TONES.on.get(key), t = ac.currentTime;
  if (on) { // a short fade either way, or the wave clicks as it starts and stops
    on.g.gain.cancelScheduledValues(t); on.g.gain.setValueAtTime(on.g.gain.value, t); on.g.gain.linearRampToValueAtTime(0, t + 0.08); on.o.stop(t + 0.1); TONES.on.delete(key);
  } else {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = hz;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(hz > 3000 ? 0.08 : 0.16, t + 0.08); // high sines are piercing at the same level
    o.connect(g); g.connect(TONES.out); o.start(t); TONES.on.set(key, { o, g });
  }
  syncTones();
}
function stopAllTones() { for (const k of [...TONES.on.keys()]) toggleTone(+k); }
const toneBar = document.createElement('div'); toneBar.id = 'tonebar'; toneBar.hidden = true; toneBar.setAttribute('aria-live', 'polite');
toneBar.innerHTML = '<span></span><button type="button">Stop all</button>'; document.body.appendChild(toneBar);
toneBar.querySelector('button').onclick = stopAllTones;
function syncTones() {
  const n = TONES.on.size; toneBar.hidden = !n;
  toneBar.querySelector('span').textContent = n ? `${n} tone${n > 1 ? 's' : ''} playing: ${[...TONES.on.keys()].map(k => fmtHz(+k)).join(', ')}` : '';
  document.querySelectorAll('button.tone[data-hz]').forEach(b => { const on = TONES.on.has(b.dataset.hz); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); b.querySelector('i').textContent = on ? '■' : '▶'; });
  dirty = true;
}
addEventListener('pagehide', stopAllTones);
const meas = document.createElement('canvas').getContext('2d');
const fontOf = st => `${st.italic ? 'italic ' : ''}${st.weight || 400} ${st.size}px ${FONT}`;
function wrap(t, st, maxW) {
  meas.font = fontOf(st); const out = []; let line = '';
  for (const w of String(t).split(/\s+/)) { const test = line ? line + ' ' + w : w; if (line && meas.measureText(test).width > maxW) { out.push(line); line = w; } else line = test; }
  if (line) out.push(line); return out;
}
function addText(x, y, w, blocks, extra = {}) {
  const lines = []; let cy = 0;
  for (const b of blocks) {
    if (!b.t) continue; cy += b.gap || 0; const lh = (b.lh || 1.22) * b.size; let ls = wrap(b.t, b, w);
    if (b.max && ls.length > b.max) { ls = ls.slice(0, b.max); ls[b.max - 1] = ls[b.max - 1].replace(/[\s,;:.]+\S*$/, '') + ' …'; }
    for (const l of ls) { lines.push({ t: l, y: cy + b.size * 0.82, st: b }); cy += lh; }
  }
  const o = { x, y, w, h: cy, lines, ...extra }; texts.push(o); return o;
}
const AR = i => i.tile ? i.ar : i.video ? i.video.w / i.video.h : i.img ? i.img.w / i.img.h : (i.kind === 'paper' ? 0.72 : i.kind === 'org' || i.kind === 'topic' ? 1.5 : 0.8);
function put(item, x, y, w, h, extra = {}) {
  let o = byId.get(item.id);
  if (!o) { o = { id: item.id, item, x: 0, y: 0, w: 0, h: 0, a: 0, tex: [null, null], dim: 0, seen: 0, hv: 0, fresh: true }; objs.push(o); byId.set(item.id, o); }
  o.T = { x, y, w, h }; o.zone = extra.zone; o.label = null; Object.assign(o, extra); o.live = true; return o;
}
function justified(list, x0, y0, W, H, gap, labelH, place) {
  let y = y0, i = 0;
  while (i < list.length) {
    let j = i, sum = 0;
    while (j < list.length) { sum += AR(list[j]); j++; if (sum * H + gap * (j - i - 1) >= W) break; }
    const n = j - i, natural = sum * H + gap * (n - 1);
    let h = H * (W - gap * (n - 1)) / (sum * H);
    if (natural < W * 0.86) h = H;
    h = Math.min(h, H * 1.35);
    let x = x0; for (let k = i; k < j; k++) { const w = AR(list[k]) * h; place(list[k], x, y, w, h); x += w + gap; }
    y += h + labelH + gap; i = j;
  }
  return y - y0;
}
const kind = k => D.items.filter(i => i.kind === k);
const byYear = (a, b) => (a.year ?? 9999) - (b.year ?? 9999);
const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
const firstSentence = s => { const m = String(s || '').match(/^.{20,180}?[.!?](\s|$)/); return (m ? m[0] : String(s || '').slice(0, 150)).trim(); };
const isPic = it => it.kind === 'portrait' || it.kind === 'picture' || it.kind === 'artwork' || it.kind === 'find' || it.kind === 'mode';
const titleOf = it => isPic(it) ? (it.caption || firstSentence(it.text) || it.title) : it.title;
const subOf = it => {
  if (it.kind === 'person') return [it.born && it.died ? `${it.born} to ${it.died}` : it.born ? `born ${it.born}` : '', it.note || (it.rel ? cap(it.rel) : it.sub)].filter(Boolean).join('. ');
  if (it.kind === 'book') return [it.year, ...(it.facts || [])].filter(Boolean).join(', ');
  if (it.kind === 'place') return it.note || (it.rel ? cap(it.rel) : it.sub);
  if (it.kind === 'page') return it.year ? String(it.year) : '';
  if (isPic(it)) return it.year ? String(it.year) : '';
  return it.sub || '';
};
const ZT = D.zones || {};
const plates = kind('plate').sort((a, b) => a.n - b.n), photos = kind('photo'), locs = kind('locality');
const FIX = { Perichhna: 'Perichaena' };
{ let last = 'Caption not read'; for (const p of plates) { const g = p.figures?.[0]?.name?.split(' ')[0]; if (g) last = FIX[g] || g; p.genus = last; } for (const ph of photos) ph.genus = (ph.species || '').split(' ')[0]; }
const pictures = D.items.filter(isPic).filter(i => i.img).sort(byYear);
const heroVideo = D.heroVideo ? { id: 'hero:video', kind: 'video', title: D.heroVideo.caption || '', video: D.heroVideo } : null;
const hero = heroVideo || D.items.find(i => i.id === D.hero) || pictures.find(i => i.kind === 'portrait' && i.img.h >= i.img.w) || pictures.find(i => i.kind === 'portrait') || null;

// which group does a thing belong to? A curated list wins; otherwise go by its relation to the person.
const FAMILY = new Set(['father', 'mother', 'sibling', 'spouse', 'child', 'relative']), HOME = new Set(['place of birth', 'place of death', 'residence', 'burial place']);
function groups() {
  const used = new Set([hero?.id]); const out = [];
  const take = list => list.filter(i => i && !used.has(i.id) && used.add(i.id));
  for (const g of D.groups || []) { const its = take([...(g.items || []).map(id => D.items.find(i => i.id === id)), ...(g.kinds ? D.items.filter(i => g.kinds.includes(i.kind)).sort(byYear) : [])]); if (its.length || g.map) out.push({ ...g, items: its }); }
  const left = D.items.filter(i => !used.has(i.id) && !i.mapOnly && !['plate', 'photo', 'locality'].includes(i.kind)).sort((a, b) => (a.kind === 'paper' ? byYear(a, b) : 0));
  const auto = [
    ['self', `Pictures of ${P.name}`, i => i.kind === 'portrait'],
    ['family', 'Family and home', i => (i.kind === 'person' && FAMILY.has(i.rel)) || (i.kind === 'place' && HOME.has(i.rel))],
    ['works', 'Books and pages', i => ['book', 'page', 'figure', 'artwork'].includes(i.kind)],
    ['papers', 'Papers and reports', i => i.kind === 'paper'],
    ['circle', `People connected to ${surname}`, i => i.kind === 'person'],
    ['places', 'Places', i => i.kind === 'place', true],
    ['societies', 'Societies, subjects and other pictures', i => ['org', 'topic', 'picture'].includes(i.kind)],
  ];
  for (const [id, title, test, map] of auto) { const its = take(left.filter(test)); if (!its.length) continue; const ex = out.find(g => g.id === id); if (ex) ex.items.push(...its); else out.push({ id, title, items: its, map: map && !out.some(g => g.map) }); }
  if (locs.length && !out.some(g => g.map)) out.push({ id: 'places', title: 'On the map', items: [], map: true });
  return out;
}
const GROUPS = groups();
const COLW = 8200, COLGAP = 1300, PLW = 13600;
let landCanvas = null, proj = null, paintLand = () => {};
if (land) {
  const landF = topojson.feature(land, land.objects.land); proj = d3.geoNaturalEarth1().fitExtent([[0, 0], [8192, 4096]], D.mapView ? { type: 'Feature', geometry: { type: 'MultiPoint', coordinates: D.mapView } } : landF); // mapView: [[lon, lat], [lon, lat]] to frame a region instead of the world
  landCanvas = document.createElement('canvas'); landCanvas.width = 8192; landCanvas.height = 4096; paintLand = () => {
  const c = landCanvas.getContext('2d'); c.fillStyle = BG; c.fillRect(0, 0, 8192, 4096); const p = d3.geoPath(proj, c); c.beginPath(); p(landF); c.fillStyle = LAND; c.fill(); c.strokeStyle = LAND_EDGE; c.lineWidth = 2.5; c.stroke(); }; paintLand();
}
const mapItem = { id: 'map', kind: 'map', title: 'Map' };
const echoes = new Map(); const echo = it => { if (!echoes.has(it.id)) echoes.set(it.id, { ...it, id: 'echo:' + it.id, echoOf: it.id }); return echoes.get(it.id); };
let arrange = { plates: plates.length ? 'genus' : 'book' };

function head(id, x, y, W, title, note) {
  const t = addText(x, y, W, [{ t: ZT[id] || title, size: 300 * HEADS, weight: 700, lh: 1.04 }, { t: note, size: 84 * Math.max(1, HEADS * .62), color: MUTED, gap: 40 * HEADS, lh: 1.25 }], { zone: id, head: true });
  return t.h + 150 * HEADS;
}
// the frequencies under a heading: one cell per mode, its two tones as play buttons
// four tones under a heading, side by side: the plate's frequency for each of the four commonest modes
// (the dish's where the plate has none), each a play button and its number, nothing else
const toneHz = g => g.tones.slice(0, 4).map(t => t.plate ?? t.dish).filter(hz => hz != null).sort((a, b) => a - b);
function toneRows(g, x, y, W) {
  const hzs = toneHz(g), cols = 4, gap = 160, cw = (W - gap * (cols - 1)) / cols, BH = 150, FS = 80;
  const t0 = addText(x, y, W, [{ t: 'Common frequencies for these shapes', size: 96, weight: 700 }], { zone: g.id, head: true });
  const by = y + t0.h + 50;
  let bx = x;
  hzs.forEach(hz => {
    const label = fmtHz(hz); meas.font = `600 ${FS}px ${FONT}`; const w = BH + 36 + meas.measureText(label).width + 30;
    toneBtns.push({ x: bx, y: by, w, h: BH, hz, label, fs: FS, zone: g.id }); bx += w + 170;
  });
  return t0.h + 50 + BH + 200;
}
function toneAt(x, y) { return toneBtns.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) || null; }
function drawTones(alpha, k, v) {
  if (!toneBtns.length || 80 * k < 4) return;
  ctx.globalAlpha = alpha * clamp((80 * k - 4) / 2, 0, 1); ctx.font = `600 80px ${FONT}`;
  for (const b of toneBtns) {
    if (b.x > v.x + v.w || b.x + b.w < v.x || b.y > v.y + v.h || b.y + b.h < v.y) continue;
    const on = TONES.on.has(String(b.hz)), hov = toneHover === b, r = b.h / 2, cx = b.x + r, cy = b.y + r;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7);
    if (on) { ctx.fillStyle = FA_BLUE; ctx.fill(); ctx.fillStyle = BG; ctx.fillRect(cx - r * 0.3, cy - r * 0.3, r * 0.6, r * 0.6); }
    else { if (hov) { ctx.fillStyle = FA_BLUE; ctx.fill(); } else { ctx.lineWidth = Math.max(7, 1.2 / k); ctx.strokeStyle = INK; ctx.stroke(); } ctx.fillStyle = hov ? BG : INK; ctx.beginPath(); ctx.moveTo(cx - r * 0.26, cy - r * 0.38); ctx.lineTo(cx + r * 0.42, cy); ctx.lineTo(cx - r * 0.26, cy + r * 0.38); ctx.closePath(); ctx.fill(); }
    ctx.fillStyle = on || hov ? FA_BLUE_TEXT : INK; ctx.fillText(b.label, b.x + b.h + 36, cy + b.fs * 0.36);
  }
}
let toneHover = null;
// Source logos: each SVG fetched once and recoloured to the text colour (INK), so they follow the theme
const logoSrc = new Map(), logoImg = new Map();
function logoFor(L) {
  const key = L.src + INK; if (logoImg.has(key)) return logoImg.get(key);
  logoImg.set(key, null);
  const make = txt => { const im = new Image(); im.onload = () => { logoImg.set(key, im); dirty = true; }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(txt.replace(/#[0-9a-fA-F]{3,6}\b/g, INK).replace(/currentColor/g, INK).replace(/<svg\b/, `<svg fill="${INK}"`)); };
  if (logoSrc.has(L.src)) logoSrc.get(L.src).then(make);
  else { const p = fetch(base + L.src).then(r => r.text()); logoSrc.set(L.src, p); p.then(make); }
  return null;
}
function drawLogos(alpha, k, v) {
  for (const m of logoMarks) {
    if (m.x > v.x + v.w || m.x + m.s < v.x || m.y > v.y + v.h || m.y + m.s < v.y) continue;
    const im = logoFor(m.L); if (!im) continue; const ar = (im.naturalWidth || 1) / (im.naturalHeight || 1);
    const w = ar >= 1 ? m.s : m.s * ar, h = ar >= 1 ? m.s / ar : m.s;
    ctx.globalAlpha = alpha * (lit && !lit.has('zone:hero') ? 0.35 : 1); ctx.drawImage(im, m.x + (m.s - w) / 2, m.y + (m.s - h) / 2, w, h);
  }
}
// the title block (video, title, intro, logos): a click there frames it
const inHero = (x, y) => { const z = zones.hero; return !!(D.logos && z && x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h); };
const logoAt = (x, y) => logoMarks.find(m => x >= m.x && x <= m.x + m.s && y >= m.y && y <= m.y + m.s) || null;
function flow(id, list, x, y, W, H, opt = {}) {
  const s = H / 760, gap = opt.gap ?? 70 * s + 30, labelLines = opt.labelLines ?? 2, labelH = (48 + labelLines * 46) * Math.max(0.75, s);
  return justified(list, x, y, W, H, gap, labelH, (it, ix, iy, w, h) => {
    if (it.tile) { meas.font = `700 100px ${FONT}`; const longest = Math.max(...it.title.split(' ').map(wd => meas.measureText(wd).width)); const fs = Math.min(h * 0.27, w * 0.92 * 100 / longest); addText(ix, iy + h * 0.08, w * 0.96, [{ t: it.title, size: fs, weight: 700, lh: 1.02 }, { t: it.sub, size: h * 0.085, color: MUTED, gap: h * 0.05 }], { zone: id, head: true, tile: true }); return; }
    const o = put(it, ix, iy, w, h, { zone: id });
    if (!it.img && it.kind === 'paper') { addText(ix + w * 0.1, iy + h * 0.07, w * 0.8, [{ t: (it.sub || '').split(',')[0] || 'Paper', size: h * 0.036, color: MUTED, lh: 1.2, max: 2 }], { of: it.id }); addText(ix + w * 0.1, iy + h * 0.24, w * 0.8, [{ t: it.title, size: h * 0.062, weight: 650, lh: 1.14, max: 7 }], { of: it.id }); addText(ix + w * 0.1, iy + h * 0.84, w * 0.8, [{ t: P.name, size: h * 0.036, lh: 1.2 }, { t: String(it.year || ''), size: h * 0.036, color: MUTED, gap: 2 }], { of: it.id }); rules.push({ x1: ix + w * 0.1, y1: iy + h * 0.2, x2: ix + w * 0.9, y2: iy + h * 0.2, w: 2, c: INK, of: it.id }); }
    else if (!it.img) { meas.font = `700 100px ${FONT}`; const longest = Math.max(...it.title.replace(/\(.*?\)/g, '').trim().split(/\s+/).map(wd => meas.measureText(wd).width)); const big = Math.min(h * 0.15, w * 0.84 * 100 / longest); const tt = addText(ix + w * 0.08, iy + h * 0.1, w * 0.84, [{ t: it.title.replace(/\s*\(.*?\)/g, ''), size: big, weight: 700, lh: 1.06, max: 4 }], { of: it.id }); addText(ix + w * 0.08, iy + h * 0.1 + tt.h + h * 0.04, w * 0.84, [{ t: it.kind === 'person' ? subOf(it) : firstSentence(it.text) || it.sub, size: h * 0.05, color: MUTED, lh: 1.25, max: Math.max(1, Math.floor((h * 0.78 - tt.h) / (h * 0.0625))) }], { of: it.id }); }
    const fs = clamp(34 * s, 26, 44);
    o.label = addText(ix, iy + h + 18 * s + 8, Math.max(w, fs * 7), [{ t: it.img ? titleOf(it) : '', size: fs, weight: 600, lh: 1.18, max: opt.titleLines || 2 }, { t: it.kind === 'photo' ? 'Photograph by Barry Webb' : !it.img ? '' : it.kind === 'paper' ? String(it.year || '') : subOf(it), size: fs * 0.9, color: MUTED, lh: 1.2, max: 2, gap: 4, italic: it.kind === 'plate' }], { of: it.id });
  }) - gap;
}
function layout() {
  oldTexts = texts; texts = []; logoMarks = []; rules = []; toneBtns = []; zones = {}; TL = { events: [] }; MAP.pts = []; for (const o of objs) o.live = false;
  // ---- column A starts with the person
  const col = [{ x: 0, y: 0 }, { x: COLW + COLGAP, y: 0 }, { x: (COLW + COLGAP) * 2, y: 0 }]; // a third only when a group asks for col: 2 (plates then move right)
  // the title block: picture, name, intro, sources. Wd wide, every size times S
  const placeHero = (c, Wd, S) => {
    let tx = c.x, hh = 0;
    if (hero) { const h = 1900 * S, w = h * AR(hero); put(hero, c.x, c.y, w, h, { zone: 'hero', ...(hero.video ? { noPick: true, noBorder: true } : {}) }); tx = c.x + w + 220 * S; hh = h; }
    const dates = P.born?.year ? `${P.born.year} to ${P.died?.year ?? ''}`.trim() : '';
    const t = addText(tx, c.y + 40 * S, Wd - (tx - c.x), [{ t: P.name, size: 520 * S, weight: 700, lh: 0.96 }, { t: dates, size: 190 * S, color: MUTED, gap: 90 * S }, { t: cap((P.tagline || P.description || '').replace(/\s*\(\d{4}.*?\)\s*$/, '')), size: (D.logos ? 190 : 130) * S, gap: 70 * S, lh: 1.2 }], { zone: 'hero', head: true });
    if (hero && titleOf(hero)) addText(tx, c.y + Math.max(t.h + 200 * S, hh - 150 * S), Wd - (tx - c.x), [{ t: titleOf(hero), size: 54 * S, color: MUTED, max: 3 }], { of: hero.id });
    // the sources' logos in a row under the intro: the mark, then the name set in the page's type
    let lb = 0;
    if (D.logos?.length) {
      const LS = 280 * S, FS = 104 * S, ly = c.y + 40 * S + t.h + 180 * S; let lx = tx; meas.font = `600 ${FS}px ${FONT}`;
      for (const L of D.logos) { logoMarks.push({ x: lx, y: ly, s: LS, L }); addText(lx + LS + 60 * S, ly + LS / 2 - FS * 0.61, 1600 * S, [{ t: L.name, size: FS, weight: 600 }], { zone: 'hero', head: true }); lx += LS + 60 * S + meas.measureText(L.name).width + 220 * S; }
      lb = ly + LS - c.y + 120 * S;
    }
    zones.hero = { x: c.x, y: c.y, w: Wd, h: Math.max(hh, t.h + 300 * S, lb), title: P.name }; return zones.hero.h;
  };
  // on a phone the title block runs across the top of the whole map (placed once the columns are known)
  const heroWide = MOB && D.layout === 'columns';
  if (!heroWide) col[0].y += placeHero(col[0], COLW, 1) + 900;
  {
    const c = col[0];
    if (D.events?.length && P.born?.year) {
      const y0 = P.born.year, y1 = P.died?.year || Math.max(...D.events.map(e => e.year)) + 1; const top00 = c.y; c.y += head('life', c.x, c.y, COLW, `Timeline of ${P.name.split(' ')[0]}’s life, ${y0} to ${y1}`, ''); const top0 = c.y;
      const pad = 120, X = yr => c.x + pad + (yr - y0) / (y1 - y0) * (COLW - pad * 2 - 700);
      const lanes = [-1, 1, -2, 2, -3, 3], end = {}; const LH = 430, BW = 760;
      const placed = D.events.map(e => { const x = X(e.year); const lane = lanes.find(l => (end[l] ?? -1e9) < x - 60) ?? lanes.at(-1); end[lane] = x + BW; return { e, x, lane }; });
      const up = Math.max(0, ...placed.filter(p => p.lane < 0).map(p => -p.lane)), down = Math.max(0, ...placed.filter(p => p.lane > 0).map(p => p.lane));
      const axisY = top0 + up * LH + 60;
      rules.push({ x1: c.x, y1: axisY, x2: c.x + COLW, y2: axisY, w: 3, c: INK });
      for (let yr = Math.ceil(y0 / 10) * 10; yr <= y1; yr += 10) rules.push({ x1: X(yr), y1: axisY - 26, x2: X(yr), y2: axisY + 26, w: 2, c: MUTED });
      for (const p of placed) {
        const top = p.lane < 0 ? axisY + p.lane * LH : axisY + (p.lane - 1) * LH + 90;
        const t2 = addText(p.x + 28, top, BW - 60, [{ t: String(p.e.year), size: 96, weight: 700, lh: 1.05 }, { t: p.e.text, size: 54, lh: 1.22, gap: 8, max: 4 }], { event: p.e, zone: 'life' });
        rules.push({ x1: p.x, y1: p.lane < 0 ? top : axisY, x2: p.x, y2: p.lane < 0 ? axisY : top + t2.h, w: 2, c: INK, dot: [p.x, axisY] });
        TL.events.push({ e: p.e, x: p.x + 28, y: top, w: BW - 60, h: t2.h });
      }
      addText(c.x, axisY + 60, 700, [{ t: String(y0), size: 150, weight: 700 }], { zone: 'life', head: true, tile: true }); addText(c.x + COLW - 400, axisY + 60, 700, [{ t: String(y1), size: 150, weight: 700 }], { zone: 'life', head: true, tile: true });
      zones.life = { x: c.x, y: top00, w: COLW, h: (top0 - top00) + (up + down) * LH + 260, title: 'Life' }; c.y = top0 + (up + down) * LH + 260 + 1000;
    }
  }
  // ---- the groups: each into the shorter column, or top-down in columns (D.layout === 'columns')
  const placeGroup = (g, c) => {
    const y0 = c.y;
    c.y += head(g.id, c.x, c.y, COLW, g.title, g.note || '');
    if (g.tones?.length) c.y += toneRows(g, c.x, c.y, COLW);
    if (g.map && landCanvas) {
      const MH = COLW * 0.5; const m = put(mapItem, c.x, c.y, COLW, MH, { zone: g.id, canvas: landCanvas, noBorder: true, noPick: true }); MAP.obj = m;
      const uv = (lon, lat) => { const [px, py] = proj([lon, lat]); return [px / 8192, py / 4096]; };
      for (const l of locs) { const [u, v] = uv(l.lon, l.lat); MAP.pts.push({ u, v, r: 9 + 9 * Math.sqrt(l.count || 1), item: l, loc: true }); }
      for (const p of D.items.filter(i => i.kind === 'place' && i.lat != null)) { const [u, v] = uv(p.lon, p.lat); MAP.pts.push({ u, v, r: 16, item: p, place: true }); }
      const hm = D.items.find(i => i.id === D.home) || D.items.find(i => i.kind === 'place' && i.rel === 'place of birth' && i.lat != null); MAP.home = hm ? uv(hm.lon, hm.lat) : null;
      MAP.pts.sort((a, b) => b.r - a.r); MAP.zone = g.id; c.y += MH + 500;
    }
    if (g.items.length) c.y += flow(g.id, g.items, c.x, c.y, COLW, g.rowH || 1000, { titleLines: 3 });
    zones[g.id] = { x: c.x, y: y0, w: COLW, h: c.y - y0, title: g.title }; c.y += 1300;
  };
  let cols = col;
  if (D.layout === 'columns') {
    // a dry run measures every group, then the groups fill columns in order; the
    // number of columns is the one that makes the whole map about as wide as the screen
    const nT = texts.length, nR = rules.length, nB = toneBtns.length;
    const measure = () => GROUPS.map(g => { const c = { x: 0, y: 0 }; placeGroup(g, c); texts.length = nT; rules.length = nR; toneBtns.length = nB; return c.y; });
    // on a phone the map takes the shape of the space between the site bar and the bottom bar
    const pitch = COLW + COLGAP, aspect = MOB ? innerWidth / Math.max(240, innerHeight - 128) : Math.max(1.5, innerWidth / innerHeight);
    const columns = hs => clamp(Math.round(Math.sqrt(aspect * (col[0].y + hs.reduce((a, b) => a + b, 0)) / pitch)), 2, GROUPS.length + 1);
    // window.__fxHeads: the reel recorder's heading scale for desktop (the site itself leaves it at 1)
    HEADS = MOB ? 1 : (window.__fxHeads || 1); let hs = measure(), N = columns(hs);
    // headings about 19px tall on a phone when the whole map is on screen
    // a phone picks the number of columns that shows the whole map biggest: each count is filled the way
    // the real fill works, the title block across the top included, and scored by its fit to the screen
    // groups in order, cut into n runs whose longest is as short as it can be: [height, first group of each column]
    const split = (hs, n) => {
      const m = hs.length, pre = [0]; hs.forEach(h => pre.push(pre.at(-1) + h));
      const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(Infinity)), B = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0)); D[0][0] = 0;
      for (let c = 1; c <= n; c++) for (let j = 1; j <= m; j++) for (let i = c - 1; i < j; i++) { const v = Math.max(D[c - 1][i], pre[j] - pre[i]); if (v < D[c][j]) { D[c][j] = v; B[c][j] = i; } }
      const starts = []; for (let c = n, j = m; c > 0; c--) { starts.unshift(B[c][j]); j = B[c][j]; }
      return [D[n][m], starts];
    };
    const fill = (hs, n) => split(hs, n)[0];
    const best = hs => { let bn = 2, bk = 0; for (let n = 2; n <= Math.min(8, GROUPS.length); n++) { const w = n * pitch - COLGAP, h = fill(hs, n) + (heroWide ? w * .3 : 0), k = Math.min((innerWidth - 40) / w, (innerHeight - 200) / h); if (k > bk) { bk = k; bn = n; } } return [bn, bk]; };
    if (MOB) { for (let it = 0; it < 3; it++) { const [n, kFit] = best(hs); N = n; HEADS = clamp(9.5 / kFit / 300, 1, 9); hs = measure(); } N = best(hs)[0]; }
    const total = col[0].y + hs.reduce((a, b) => a + b, 0), target = total / N;
    cols = Array.from({ length: N }, (_, i) => ({ x: i * pitch, y: i ? 0 : col[0].y }));
    // the phone's title block, as wide as the map, sized like a desktop one a quarter of its width
    if (heroWide) { const Wd = N * pitch - COLGAP, S = Wd * .234 / 1900, top = placeHero({ x: 0, y: 0 }, Wd, S) + 900 * S; for (const c of cols) c.y = top; }
    let ci = 0, filled = col[0].y > 0;
    if (MOB) { const st = split(hs, N)[1]; GROUPS.forEach((g, i) => { while (ci < N - 1 && st[ci + 1] <= i) ci++; placeGroup(g, cols[ci]); }); }
    else GROUPS.forEach((g, i) => { if (ci < N - 1 && filled && cols[ci].y + hs[i] / 2 > target) { ci++; filled = false; } placeGroup(g, cols[ci]); filled = true; });
  } else for (const g of GROUPS) placeGroup(g, g.col != null ? col[g.col] : col[0].y <= col[1].y ? col[0] : col[1]);
  // ---- plates: a third column, arranged four ways
  let px = (COLW + COLGAP) * (GROUPS.some(g => g.col === 2) ? 3 : 2), py = 0, hasPl = plates.length || photos.length;
  if (hasPl) {
    const mode = arrange.plates; const tile = (title, sub) => ({ tile: true, ar: 1.35, title, sub });
    let seq = [], tail = photos;
    if (mode === 'genus') {
      const order = [...new Set(plates.map(p => p.genus))];
      for (const g of order) { const ps = plates.filter(p => p.genus === g); seq.push(tile(g, `${ps.length} plate${ps.length > 1 ? 's' : ''}`), ...ps); }
    } else if (mode === 'named') {
      const G = plates.filter(p => p.tags.includes('named-by-gulielma')), A = plates.filter(p => p.tags.includes('named-by-arthur') && !G.includes(p)), R = plates.filter(p => !G.includes(p) && !A.includes(p));
      seq = [tile('Named by Gulielma', `${G.length} plates`), ...G, tile('Named by Arthur', `${A.length} plates`), ...A, tile('Named by others', `${R.length} plates`), ...R];
    } else if (mode === 'colour') {
      const Cc = plates.filter(p => p.tags.includes('colour')), M = plates.filter(p => !p.tags.includes('colour'));
      seq = [tile('In colour', `${Cc.length} plates`), ...Cc, tile('Monochrome', `${M.length} plates`), ...M];
    } else seq = plates;
    const y0 = py; py += head('plates', px, py, PLW, `${plates.length} plates`, { genus: 'Grouped by genus.', named: 'Grouped by who named the species on them.', colour: 'Grouped by how they were printed.', book: 'In the order of the book.' }[mode]);
    py += flow('plates', seq, px, py, PLW, 600, { labelLines: 3, titleLines: 1 });
    zones.plates = { x: px, y: y0, w: PLW, h: py - y0, title: 'Plates' }; py += 1100;
    if (photos.length) {
      // a modern exhibition: each species once, the Listers' plate first, then the photographs of it
      const y1 = py; const bySp = new Map(); for (const ph of photos) { if (!bySp.has(ph.species)) bySp.set(ph.species, []); bySp.get(ph.species).push(ph); }
      const ex = [];
      for (const [sp, phs] of bySp) { const pl = D.items.find(i => i.id === phs[0].plate); ex.push(tile(sp, pl ? `${pl.title}, and ${phs.length} photograph${phs.length > 1 ? 's' : ''}` : `${phs.length} photographs`)); if (pl) ex.push(echo(pl)); ex.push(...phs); }
      py += head('photos', px, py, PLW, `${photos.length} photographs`, 'Each species once: the plate from the Monograph, then the photographs of the living thing.');
      py += flow('photos', ex, px, py, PLW, 820, { titleLines: 1 }); zones.photos = { x: px, y: y1, w: PLW, h: py - y1, title: 'Photographs' };
    }
  }
  WORLD = { x: -500, y: -600, w: (cols !== col ? cols.length * (COLW + COLGAP) - COLGAP : hasPl ? px + PLW : GROUPS.some(g => g.col === 2) ? COLW * 3 + COLGAP * 2 : COLW * 2 + COLGAP) + 1000, h: Math.max(...cols.map(c => c.y), col[0].y, col[1].y, col[2].y, py) + 300 };
}
// move from the current arrangement to the new one
let trans = null;
function relayout({ instant = false, bloom = false } = {}) {
  layout(); const now = performance.now(); const cx = WORLD.x + WORLD.w / 2, cy = WORLD.y + WORLD.h / 2;
  const order = objs.filter(o => o.live).sort((a, b) => (a.T.y - b.T.y) || (a.T.x - b.T.x));
  const nth = {};
  order.forEach((o, i) => {
    const k = nth[o.zone] = (nth[o.zone] ?? -1) + 1;
    if (o.fresh || bloom) { o.x = o.T.x; o.y = o.T.y + Math.min(260, o.T.h * 0.28); o.w = o.T.w; o.h = o.T.h; o.a = 0; o.fresh = false; }
    if (instant) { Object.assign(o, o.T); o.a = 1; o.F = null; return; }
    o.F = { x: o.x, y: o.y, w: o.w, h: o.h, a: o.a }; o.t0 = now + (bloom ? (o === MAP.obj ? 500 : 700 + Math.min(2600, k * (o.zone === 'plates' ? 9 : 55))) : Math.min(520, i * 2.2));
  });
  for (const o of objs) if (!o.live) o.a = 0;
  trans = instant ? null : { t0: now, dur: bloom ? 4300 : 1700, bloom }; dirty = true;
  KMIN = Math.min(innerWidth / WORLD.w, innerHeight / WORLD.h) * 0.7;
}
const mapXY = p => [MAP.obj.x + p.u * MAP.obj.w, MAP.obj.y + p.v * MAP.obj.h];
const mapXYT = (u, v) => [MAP.obj.T.x + u * MAP.obj.T.w, MAP.obj.T.y + v * MAP.obj.T.h];

// =====================================================================================
// Camera
// =====================================================================================
const glc = $('#gl'), ov = $('#ov'), ctx = ov.getContext('2d');
let vw = innerWidth, vh = innerHeight, dpr = Math.min(devicePixelRatio || 1, window.__fxDPR || 2);
const cam = { x: 0, y: 0, k: 0.05 };
let anim = null, zt = null, vel = null, dirty = true, lastT = performance.now();
let KMIN = 0.01; const KMAX = 4.5;
let capSide = true;
// the panels that slide out from the rail; one at a time
const LEFT = ['#panel', '#sources', '#list', '#filter', '#storymenu', '#editor'];
// Everything analysed: the raw map in a frame that fills the space beside the rail; the rail stays as it is
function rawBox(open) {
  const rv = $('#rawview'); if (!D.raw || open === !rv.hidden) return;
  if (open) { closeLeft('#rawview'); const f = rv.querySelector('iframe'); if (!f.getAttribute('src')) f.src = `${slug}/raw?embed=1`; }
  rv.hidden = !open; $('#m-raw').classList.toggle('on', open); document.body.classList.toggle('raw-open', open);
  history.replaceState(null, '', `${location.pathname}${location.search}${open ? '#raw' : mode === 'story' && cur >= 0 ? `#s${cur + 1}` : ''}`);
}
function closeLeft(keep) {
  if (keep !== '#rawview') rawBox(false);
  if (keep !== '#panel') closePanel();
  if (keep !== '#sources' && !$('#sources').hidden) { $('#sources').hidden = true; $('#m-sources').classList.remove('on'); }
  if (keep !== '#list' && !$('#list').hidden) { $('#list').hidden = true; $('#m-list').classList.remove('on'); }
  if (keep !== '#filter') filterBox(false);
  if (keep !== '#storymenu' && $('#storymenu') && !$('#storymenu').hidden) storyMenu(false);
  if (keep !== '#editor' && !$('#editor').hidden) $('#m-edit').onclick();
}
const insets = () => {
  const wide = vw > 900; const i = { l: 24, r: 24, t: 74, b: 30 };
  const rail = $('#rail'); if (rail) { const rr = rail.getBoundingClientRect(); if (rr.height > rr.width) i.l = rr.right + 24; else if (rr.top > vh / 2) i.b = vh - rr.top + 12; else i.t = rr.bottom + 12; }
  if (wide) { const open = LEFT.map(q => $(q)).filter(e => e && !e.hidden); if (open.length) i.l = Math.max(...open.map(e => e.offsetLeft + e.offsetWidth)) + 24; }
  if (MOB && mode !== 'story' && story.steps.length) i.b += 64;
  if (mode === 'story') { if (wide && capSide) i.r = 476; else i.b += wide ? 166 : 220; i.b += 62; }
  return i;
};
function fit(r, pad = 0.9, ins = insets()) {
  const aw = Math.max(80, vw - ins.l - ins.r), ah = Math.max(80, vh - ins.t - ins.b);
  const k = clamp(Math.min(aw / r.w, ah / r.h) * pad, KMIN * 0.5, KMAX);
  return { k, x: r.x + r.w / 2 - ((ins.l - ins.r) / 2) / k, y: r.y + r.h / 2 - ((ins.t - ins.b) / 2) / k };
}
// top: fill the width with r and pin its top under the bar, so a tall group runs on below the screen
function fitTop(r, pad = 0.94) {
  const ins = insets(), aw = Math.max(80, vw - ins.l - ins.r), ah = Math.max(80, vh - ins.t - ins.b);
  const k = clamp(aw / r.w * pad, KMIN * 0.5, KMAX);
  if (r.h * k <= ah) return fit(r, pad, ins);
  return { k, x: r.x + r.w / 2 - ((ins.l - ins.r) / 2) / k, y: r.y - (ins.t + Math.min(56, vh * .05) - vh / 2) / k };
}
function flyTo(r, { pad, dur, then, maxK, top } = {}) {
  const t = top ? fitTop(r, pad) : fit(r, pad); if (maxK && t.k > maxK) { const ins = insets(); t.k = maxK; t.x = r.x + r.w / 2 - ((ins.l - ins.r) / 2) / t.k; t.y = r.y + r.h / 2 - ((ins.t - ins.b) / 2) / t.k; } zt = null; vel = null;
  const i = d3.interpolateZoom.rho(1.25)([cam.x, cam.y, vw / cam.k], [t.x, t.y, vw / t.k]);
  anim = { i, t0: performance.now(), dur: dur ?? clamp(i.duration * 1.15, 700, 3200), then }; dirty = true;
}
const ease = u => u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
function viewRect() { return { x: cam.x - vw / 2 / cam.k, y: cam.y - vh / 2 / cam.k, w: vw / cam.k, h: vh / cam.k }; }
const toWorld = (sx, sy) => [cam.x + (sx - vw / 2) / cam.k, cam.y + (sy - vh / 2) / cam.k];

// =====================================================================================
// WebGL: one quad per image, three levels of detail (atlas, small, full)
// =====================================================================================
const gl = glc.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
const prog = gl.createProgram();
gl.attachShader(prog, sh(gl.VERTEX_SHADER, `#version 300 es
in vec2 a; uniform vec4 uRect; uniform vec3 uCam; uniform vec2 uView; uniform vec4 uUV; out vec2 v;
void main(){ vec2 p = (uRect.xy + a * uRect.zw - uCam.xy) * uCam.z; v = uUV.xy + a * uUV.zw; gl_Position = vec4(p.x / (uView.x * .5), -p.y / (uView.y * .5), 0., 1.); }`));
gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision mediump float; in vec2 v; uniform sampler2D tA; uniform sampler2D tB; uniform float uMix; uniform float uTex; uniform float uAlpha; uniform vec3 uColor; uniform vec3 uBg; out vec4 o;
void main(){ vec3 c = uColor; if (uTex > .5) { c = texture(tA, v).rgb; } if (uTex > 1.5) { c = mix(c, texture(tB, v).rgb, uMix); } o = vec4(mix(uBg, c, uAlpha), 1.); }`));
gl.linkProgram(prog); gl.useProgram(prog);
const U = Object.fromEntries(['uRect', 'uCam', 'uView', 'uUV', 'tA', 'tB', 'uMix', 'uTex', 'uAlpha', 'uColor', 'uBg'].map(n => [n, gl.getUniformLocation(prog, n)]));
const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
const al = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(al); gl.vertexAttribPointer(al, 2, gl.FLOAT, false, 0, 0);
gl.uniform1i(U.tA, 0); gl.uniform1i(U.tB, 1);
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
const rgba = (h, a) => `rgba(${hex(h).map(x => Math.round(x * 255)).join(',')},${a})`;
let cBG, cLINE, cCARD, cINK, cACC, cCOVER;
const glColours = () => { cBG = hex(BG); cLINE = hex(LINE); cCARD = hex(CARD); cINK = hex(INK); cACC = hex(ACCENT); cCOVER = hex(COVER); };
glColours();
const aniso = gl.getExtension('EXT_texture_filter_anisotropic');
function makeTex(src) {
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  return t;
}
let atlasTex = null;
// the hero video: one texture, refreshed each frame the video moves and the hero is on screen;
// paused when it is off screen, and never started under reduced motion (the poster stands in)
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let vid = null, vidTex = null, posterTex = null, vidSeen = false;
if (heroVideo) {
  vid = document.createElement('video'); vid.muted = true; vid.loop = true; vid.playsInline = true; vid.preload = 'auto';
  vid.setAttribute('muted', ''); vid.setAttribute('playsinline', ''); vid.src = base + heroVideo.video.src;
  if (heroVideo.video.poster) { const im = new Image(); im.onload = () => { posterTex = makeTex(im); dirty = true; }; im.src = base + heroVideo.video.poster; }
  if (!calm) vid.play().catch(() => {});
}
function videoTex() {
  if (!vid || calm || vid.readyState < 2) return posterTex;
  if (!vidTex) { vidTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, vidTex); for (const [p, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, p, v); }
  gl.bindTexture(gl.TEXTURE_2D, vidTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, vid); return vidTex;
}
if (atlasMeta) { const im = new Image(); im.onload = () => { atlasTex = makeTex(im); dirty = true; }; im.src = base + 'atlas.jpg?v=' + (atlasMeta.v || 0); }
let mapTex = null;

// loading: nearest to the centre of the view first, a few at a time, one upload per frame
const queue = [], uploads = []; let active = 0; const live = [[], []]; const CAP = [140, 28];
function want(o, lod) { if (o.tex[lod] || !o.item.img) return; o.tex[lod] = { state: 'queued' }; queue.push({ o, lod }); pump(); }
function pump() {
  if (active >= 5 || !queue.length) return;
  const v = viewRect(); const d = j => Math.hypot(j.o.x + j.o.w / 2 - cam.x, j.o.y + j.o.h / 2 - cam.y) - (j.lod ? 0 : 1e5 * 0);
  queue.sort((a, b) => d(a) - d(b));
  while (active < 5 && queue.length) {
    const j = queue.shift();
    if (!hits(j.o, v, 0.6)) { j.o.tex[j.lod] = null; continue; }      // scrolled away before its turn
    active++;
    fetch(base + (j.lod ? j.o.item.img.src : j.o.item.img.sm)).then(r => r.blob()).then(b => createImageBitmap(b)).then(bmp => { uploads.push({ ...j, bmp }); dirty = true; }).catch(() => { j.o.tex[j.lod] = null; }).finally(() => { active--; pump(); });
  }
}
const hits = (o, v, m = 0) => o.x < v.x + v.w * (1 + m) && o.x + o.w > v.x - v.w * m && o.y < v.y + v.h * (1 + m) && o.y + o.h > v.y - v.h * m;
function doUploads(now) {
  let n = 0;
  while (uploads.length && n < 2) {
    const u = uploads.shift(); n += u.lod ? 2 : 1;
    u.o.tex[u.lod] = { state: 'ready', tex: makeTex(u.bmp), t0: now }; u.bmp.close?.(); live[u.lod].push(u.o);
  }
  for (const lod of [0, 1]) while (live[lod].length > CAP[lod]) {            // free the least recently seen
    let wi = -1, ws = Infinity; for (let i = 0; i < live[lod].length; i++) if (live[lod][i].seen < ws) { ws = live[lod][i].seen; wi = i; }
    if (now - ws < 1500) break; const o = live[lod].splice(wi, 1)[0]; gl.deleteTexture(o.tex[lod].tex); o.tex[lod] = null;
  }
  if (uploads.length) dirty = true;
}
function quad(x, y, w, h) { gl.uniform4f(U.uRect, x, y, w, h); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
let lit = null;         // Set of ids kept bright; everything else steps back
let flt = null;         // Set of ids a reader's filter keeps; the rest nearly vanish (D.filters)
let soft = true, softT = 1;   // the fade lifts as soon as the reader moves or clicks, and returns when the story moves on
let hover = null, selected = null;
function drawGL(now, dt) {
  gl.viewport(0, 0, glc.width, glc.height); gl.clearColor(...cBG, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.uniform3f(U.uCam, cam.x, cam.y, cam.k); gl.uniform2f(U.uView, vw, vh); gl.uniform3f(U.uBg, ...cBG);
  const v = viewRect(); const px = 1 / cam.k; let moving = false;
  const sT = soft && mode === 'story' ? 1 : 0; if (softT !== sT) { softT += clamp(sT - softT, -dt * 4, dt * 2.2); moving = true; }
  if (MAP.obj && landCanvas && !mapTex) { mapTex = makeTex(landCanvas); MAP.obj.tex[1] = { state: 'ready', tex: mapTex, t0: 0 }; }
  for (const o of objs) {
    if (o.a <= 0.003 && !o.F) continue;
    const target = lit && !lit.has(o.id) && o !== MAP.obj ? 1 : 0;
    if (o.dim !== target && now >= (o.dimAt || 0)) { o.dim += clamp(target - o.dim, -dt * 3.2, dt * 3.2); moving = true; } else if (o.dim !== target) moving = true;
    const ft = flt && o.item?.facets && !flt.has(o.id) ? 1 : 0; o.fd ??= 0; if (o.fd !== ft) { o.fd += clamp(ft - o.fd, -dt * 5, dt * 5); moving = true; }
    const hvT = o === hover && !o.noPick ? 1 : 0; if (o.hv !== hvT) { o.hv += clamp(hvT - o.hv, -dt * 7, dt * 7); moving = true; }
    if (!hits(o, v)) continue;
    o.seen = now; const a = o.a * (1 - o.dim * 0.42 * softT) * (1 - o.fd * 0.9); const focus = false; const sw = o.w * cam.k * dpr;
    if (o.item.img && !o.F) { if (sw > 150 || !atlasMeta?.rects[o.item.echoOf || o.id]) want(o, 0); if (sw > 620) want(o, 1); }
    const g = o.hv * 0.022 * (1 - o.hv * 0.3); const X = o.x - o.w * g, Y = o.y - o.h * g, W = o.w * (1 + 2 * g), H = o.h * (1 + 2 * g);
    if (!o.noBorder) { const b = (o === selected ? 1.5 : 1) * px; gl.uniform1f(U.uTex, 0); gl.uniform1f(U.uAlpha, o === selected || o === hover ? o.a : a); gl.uniform3f(U.uColor, ...(o === selected || focus ? cINK : o === hover ? cACC : cLINE)); quad(X - b, Y - b, W + 2 * b, H + 2 * b); }
    if (o.item.video) { vidSeen = true; const vt = videoTex(); gl.uniform1f(U.uAlpha, a); if (vt) { gl.uniform1f(U.uTex, 1); gl.uniform4f(U.uUV, 0, 0, 1, 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, vt); } else { gl.uniform1f(U.uTex, 0); gl.uniform3f(U.uColor, ...cINK); } quad(X, Y, W, H); if (vid && !vid.paused) moving = true; continue; }
    const full = o.tex[1]?.state === 'ready' ? o.tex[1] : null, sm = o.tex[0]?.state === 'ready' ? o.tex[0] : null;
    const top = full || sm; const ar = atlasMeta?.rects[o.item.echoOf || o.id];
    gl.uniform1f(U.uAlpha, a); gl.uniform3f(U.uColor, ...(o.item.img ? cCARD : cCOVER));
    if (!top && !(ar && atlasTex)) { gl.uniform1f(U.uTex, 0); quad(X, Y, W, H); continue; }
    const fadeIn = top ? clamp((now - top.t0) / 260, 0, 1) : 1; if (fadeIn < 1) moving = true;
    const under = full && sm ? sm : null;
    if (top && (fadeIn >= 1 || !(under || (ar && atlasTex)))) {
      gl.uniform1f(U.uTex, 1); gl.uniform4f(U.uUV, 0, 0, 1, 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, top.tex); quad(X, Y, W, H);
    } else if (top && under) {
      gl.uniform1f(U.uTex, 2); gl.uniform1f(U.uMix, fadeIn); gl.uniform4f(U.uUV, 0, 0, 1, 1); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, under.tex); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, top.tex); quad(X, Y, W, H); gl.activeTexture(gl.TEXTURE0);
    } else {
      gl.uniform1f(U.uTex, 1); gl.uniform4f(U.uUV, ...ar); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, atlasTex); quad(X, Y, W, H);
      if (top) { gl.enable(gl.BLEND); gl.blendColor(0, 0, 0, fadeIn); gl.blendFunc(gl.CONSTANT_ALPHA, gl.ONE_MINUS_CONSTANT_ALPHA); gl.uniform4f(U.uUV, 0, 0, 1, 1); gl.bindTexture(gl.TEXTURE_2D, top.tex); quad(X, Y, W, H); gl.disable(gl.BLEND); }
    }
  }
  if (vid && !calm) { if (vidSeen && vid.paused) vid.play().catch(() => {}); else if (!vidSeen && !vid.paused) vid.pause(); } vidSeen = false;
  return moving;
}

// =====================================================================================
// Overlay: type, hairlines, map points, marked passages
// =====================================================================================
let arrive = 0, stepArcs = false;      // when the camera last settled on a story step
function drawText(list, mul, k, v) {
  // exact glyph outlines, not ones snapped to the pixel grid at each zoom: snapped letters hop a pixel
  // at a time while the camera zooms slowly, which reads as the type jiggling
  ctx.textRendering = 'geometricPrecision';
  // and a rotation too small to see (0.1 px over a 1000 px line): Chrome snaps the baseline of text
  // that is exactly level to whole pixels, so each line would hop a pixel at its own moment in a zoom
  const M = ctx.getTransform(), TILT = 1e-4;
  for (const t of list) {
    if (t.x > v.x + v.w || t.x + Math.max(t.w, 400) < v.x || t.y > v.y + v.h || t.y + t.h < v.y) continue;
    let alpha = mul; if (lit && !t.head && softT > 0) { const o = t.of && byId.get(t.of); if (o) alpha *= 1 - (o.dim ?? 0) * 0.42 * softT; }
    
    if (alpha < 0.01) continue;
    for (const l of t.lines) {
      const px = l.st.size * k; if (px < 4) continue;
      // set in device pixels at a fractional size, so the type scales continuously with the camera
      ctx.globalAlpha = alpha * clamp((px - 4) / 2, 0, 1); ctx.font = fontOf({ ...l.st, size: l.st.size * M.a }); ctx.fillStyle = l.st.color || INK; const X = M.a * t.x + M.e, Y = M.d * (t.y + l.y) + M.f; ctx.setTransform(1, TILT, -TILT, 1, X, Y); ctx.fillText(l.t, 0, 0);
    }
  }
  ctx.setTransform(M);
}
function drawOverlay(now) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, vw, vh);
  const k = cam.k; ctx.setTransform(k * dpr, 0, 0, k * dpr, (vw / 2 - cam.x * k) * dpr, (vh / 2 - cam.y * k) * dpr);
  const v = viewRect(); ctx.textBaseline = 'alphabetic'; let busy = false;
  const tIn = trans ? clamp((now - trans.t0 - (trans.dur - 520)) / 480, 0, 1) : 1, tOut = trans ? 1 - clamp((now - trans.t0) / 260, 0, 1) : 0;
  const early = trans?.bloom ? clamp((now - trans.t0 - 600) / 800, 0, 1) : tIn;   // timeline and map come in with the first items
  for (const r of rules) {
    if (Math.max(r.x1, r.x2) < v.x || Math.min(r.x1, r.x2) > v.x + v.w || Math.max(r.y1, r.y2) < v.y || Math.min(r.y1, r.y2) > v.y + v.h) continue;
    const ro = r.of && byId.get(r.of); ctx.globalAlpha = ro ? ro.a * (ro.F ? 0 : 1) : early; ctx.strokeStyle = r.c; ctx.lineWidth = Math.max(r.w, 1 / k); ctx.beginPath(); ctx.moveTo(r.x1, r.y1); ctx.lineTo(r.x2, r.y2); ctx.stroke();
    if (r.dot) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(r.dot[0], r.dot[1], Math.max(13, 3 / k), 0, 7); ctx.fill(); }
  }
  // marked passages: each line is drawn across in turn when the story lands on the page
  for (const o of objs) if (o.item.boxes && o.a > 0.5 && !o.F && hits(o, v) && o.w * k > 60) {
    const al = o.a; const bs = o.item.boxes; const t = o.hl0 == null ? 1e9 : now - o.hl0; let last = 0;
    ctx.globalAlpha = al; ctx.fillStyle = rgba(ACCENT, .2);
    bs.forEach(([bx0, by0, bw, bh], i) => { const p = clamp((t - i * 170) / 420, 0, 1); if (p <= 0) return; if (p < 1) busy = true; last = i + p; ctx.fillRect(o.x + bx0 * o.w - o.w * 0.006, o.y + by0 * o.h - o.h * 0.003, (bw * o.w + o.w * 0.012) * (1 - Math.pow(1 - p, 3)), bh * o.h + o.h * 0.006); });
    if (t < 0) busy = true;
    if (last > 0) { const b0 = bs[0], bl = bs.at(-1); ctx.fillStyle = ACCENT; ctx.fillRect(o.x + Math.min(...bs.map(b => b[0])) * o.w - o.w * 0.022, o.y + b0[1] * o.h, o.w * 0.007, (bl[1] + bl[3] - b0[1]) * o.h * Math.min(1, last / bs.length)); }
  }
  // map: the routes home, then the places
  if (MAP.obj && MAP.obj.a > 0.05 && hits(MAP.obj, v)) {
    const taken = []; const M = MAP.obj; const dimMap = lit && !lit.has('map');
    if (MAP.home && !dimMap) {
      const [hx, hy] = [M.x + MAP.home[0] * M.w, M.y + MAP.home[1] * M.h]; const run = stepArcs ? (now - arrive) / 1000 : 9;
      ctx.lineWidth = Math.max(1.2 / k, 2.2); ctx.strokeStyle = ACCENT; ctx.lineCap = 'round';
      MAP.pts.forEach((p, i) => {
        if (!p.loc) return; const [x, y] = mapXY(p); const d = Math.hypot(x - hx, y - hy); if (d < 30) return;
        const on = !lit || !lit.geo || lit.geo(p); const isH = hover && hover.id === p.item.id, isS = selected && selected.id === p.item.id;
        const prog = stepArcs ? clamp((run - ((i * 37) % 100) / 100 * 1.6) / 1.5, 0, 1) : 1; if (stepArcs && prog < 1) busy = true; if (prog <= 0) return;
        ctx.globalAlpha = (isH || isS ? 0.95 : stepArcs ? 0.34 : 0.13) * (on ? 1 : 0.15) * M.a * early;
        const mx = (x + hx) / 2, my = (y + hy) / 2 - d * 0.22; const e = 1 - Math.pow(1 - prog, 2);
        // partial quadratic curve from the place towards home
        const qx = x + (mx - x) * e, qy = y + (my - y) * e, ex = x + 2 * e * (mx - x) + e * e * (hx - 2 * mx + x), ey = y + 2 * e * (my - y) + e * e * (hy - 2 * my + y);
        ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(qx, qy, ex, ey); ctx.stroke();
        if (stepArcs && prog < 1) { ctx.globalAlpha = 0.9; ctx.fillStyle = ACCENT; ctx.beginPath(); ctx.arc(ex, ey, Math.max(3 / k, 7), 0, 7); ctx.fill(); }
      });
    }
    for (const p of MAP.pts) {
      const [x, y] = mapXY(p); if (x < v.x || x > v.x + v.w || y < v.y || y > v.y + v.h) continue;
      const on = !lit || lit.has(p.item.id) || (lit.has('map') && !lit.geo) || (lit.geo && lit.geo(p)); const isSel = selected && selected.id === p.item.id, isHov = hover && hover.id === p.item.id;
      ctx.globalAlpha = (on ? 1 : 0.45) * M.a * early;
      if (p.loc) { ctx.beginPath(); ctx.arc(x, y, p.r * (isHov ? 1.25 : 1), 0, 7); ctx.fillStyle = isSel || isHov ? rgba(ACCENT, .75) : rgba(INK, .2); ctx.fill(); ctx.strokeStyle = isSel || isHov ? ACCENT : rgba(INK, .55); ctx.lineWidth = Math.max(1.4, 1 / k); ctx.stroke(); }
      else { const s = Math.max(15, 5 / k); ctx.fillStyle = ACCENT; ctx.fillRect(x - s / 2, y - s / 2, s, s); }
      const fs = 13 / k; const want = isHov || isSel || (on && (p.place ? k > 0.11 : p.r * k > 13));
      if (want) {
        ctx.font = `${p.place ? 600 : 400} ${fs}px ${FONT}`; const tw = ctx.measureText(p.item.title).width; const lx = x + (p.place ? fs * 0.7 : p.r + 5 / k), ly = y + fs * 0.34;
        const box = [lx, ly - fs, lx + tw, ly + fs * 0.3];
        if (isHov || isSel || !taken.some(b => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) { taken.push(box); ctx.fillStyle = p.place ? ACCENT : INK; ctx.fillText(p.item.title, lx, ly); }
      }
    }
  }
  if (tOut > 0) drawText(oldTexts, tOut, k, v);
  if (trans?.bloom) { const hIn = clamp((now - trans.t0) / 500, 0, 1); drawText(texts.filter(t => t.head && !t.tile), hIn, k, v); drawText(texts.filter(t => t.zone === 'life' && !(t.head && !t.tile)), early, k, v); drawText(texts.filter(t => t.zone !== 'life' && !(t.head && !t.tile)), clamp((now - trans.t0 - 2600) / 900, 0, 1), k, v); }
  else drawText(texts, tIn, k, v);
  drawTones(trans?.bloom ? clamp((now - trans.t0) / 500, 0, 1) : tIn, k, v);
  drawLogos(trans?.bloom ? clamp((now - trans.t0) / 500, 0, 1) : tIn, k, v);
  ctx.globalAlpha = 1; return busy;
}

// =====================================================================================
// Frame loop
// =====================================================================================
function resize() {
  vw = innerWidth; vh = innerHeight; dpr = Math.min(devicePixelRatio || 1, window.__fxDPR || 2);
  for (const c of [glc, ov]) { c.width = Math.round(vw * dpr); c.height = Math.round(vh * dpr); }
  KMIN = Math.min(vw / WORLD.w, vh / WORLD.h) * 0.7; dirty = true;
}
addEventListener('resize', () => { resize(); if (mode === 'story' && cur >= 0) frameStep(cur, 500); });
const perf = { gl: 0, ov: 0, n: 0 };
let drift = false, panAnim = null;
function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000); lastT = now;
  if (trans) {
    let busy = false;
    for (const o of objs) if (o.F) {
      const u = clamp((now - o.t0) / 950, 0, 1); const e = 1 - Math.pow(1 - u, 4); const F = o.F, T = o.T;
      o.x = F.x + (T.x - F.x) * e; o.y = F.y + (T.y - F.y) * e; o.w = F.w + (T.w - F.w) * e; o.h = F.h + (T.h - F.h) * e; o.a = F.a + (1 - F.a) * Math.min(1, u * 2.2);
      if (u >= 1) o.F = null; else busy = true;
    }
    if (!busy && now - trans.t0 > trans.dur) { trans = null; oldTexts = []; }
    dirty = true;
  }
  if (anim) {
    const u = clamp((now - anim.t0) / anim.dur, 0, 1); const [x, y, w] = anim.i(ease(u)); cam.x = x; cam.y = y; cam.k = vw / w; dirty = true;
    if (u >= 1) { const then = anim.then; anim = null; then?.(); }
  }
  if (zt) {
    const a = 1 - Math.exp(-dt * 13); const [wx, wy] = toWorld(zt.sx, zt.sy); const nk = cam.k * Math.pow(zt.k / cam.k, a);
    cam.k = nk; cam.x = wx - (zt.sx - vw / 2) / nk; cam.y = wy - (zt.sy - vh / 2) / nk; dirty = true; if (Math.abs(Math.log(zt.k / cam.k)) < 0.002) zt = null;
  }
  if (vel) { cam.x -= vel.x * dt / cam.k; cam.y -= vel.y * dt / cam.k; const f = Math.exp(-dt * 4.2); vel.x *= f; vel.y *= f; dirty = true; if (Math.hypot(vel.x, vel.y) < 6) vel = null; }
  if (panAnim && !anim && !zt && !vel) { const u = clamp((now - panAnim.t0) / panAnim.dur, 0, 1); const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; cam.x = panAnim.x0 + (panAnim.x1 - panAnim.x0) * e; cam.y = panAnim.y0 + (panAnim.y1 - panAnim.y0) * e; dirty = true; if (u >= 1) panAnim = null; }
  // while a story step is held the camera keeps easing in, very slowly
  if (drift && !anim && !zt && !vel && mode === 'story' && now - arrive < 14000 && cam.k < KMAX) { const f = Math.exp(dt * 0.0075); const ins = insets(); const sx = (ins.l + vw - ins.r) / 2, sy = (ins.t + vh - ins.b) / 2; const [wx, wy] = toWorld(sx, sy); cam.k *= f; cam.x = wx - (sx - vw / 2) / cam.k; cam.y = wy - (sy - vh / 2) / cam.k; dirty = true; }
  if (!anim) { cam.x = clamp(cam.x, WORLD.x, WORLD.x + WORLD.w); cam.y = clamp(cam.y, WORLD.y, WORLD.y + WORLD.h); }
  if (uploads.length) doUploads(now);
  if (dirty) { dirty = false; const a = performance.now(); if (drawGL(now, dt)) dirty = true; const b = performance.now(); if (drawOverlay(now)) dirty = true; const c = performance.now(); perf.gl += b - a; perf.ov += c - b; perf.n++; placeArrange(); }
  placeLens(now, dt);
  if (MOB) { const show = !!focusO && panel.hidden; if (detBtn.hidden === show) { detBtn.hidden = !show; document.body.classList.toggle('focus', show); } }
  requestAnimationFrame(frame);
}

// =====================================================================================
// Pointer, wheel, keys
// =====================================================================================
const pts = new Map(); let down = null, pinch = null;
const locObj = it => { const p = MAP.pts.find(q => q.item === it); if (!p || !MAP.obj) return null; const [x, y] = mapXYT(p.u, p.v); return { id: it.id, item: it, point: true, T: { x: x - 160, y: y - 120, w: 320, h: 240 } }; };
const find = id => byId.get(id) || (D.items.find(i => i.id === id && (i.kind === 'locality')) ? locObj(D.items.find(i => i.id === id)) : null);
function pick(sx, sy) {
  const [x, y] = toWorld(sx, sy); const M = MAP.obj;
  if (M && M.a > 0.5 && x > M.x && x < M.x + M.w && y > M.y && y < M.y + M.h) {
    let best = null, bd = 1e9; for (const p of MAP.pts) { const [qx, qy] = mapXY(p); const d = Math.hypot(qx - x, qy - y); const r = Math.max(p.r, 12 / cam.k); if (d < r && d - p.r < bd) { bd = d - p.r; best = p; } }
    if (best) return best.loc ? locObj(best.item) : byId.get(best.item.id) || null;
  }
  for (let i = objs.length - 1; i >= 0; i--) { const o = objs[i]; if (!o.noPick && o.live && o.a > 0.5 && !(o.fd > 0.5) && x >= o.x && x <= o.x + o.w && y >= o.y && y <= o.y + o.h) return o; }
  for (const e of TL.events) if (e.e.item && x >= e.x && x <= e.x + e.w && y >= e.y && y <= e.y + e.h) return byId.get(e.e.item) || null;
  return null;
}
// a group's heading: tapping it zooms to that group alone (maps with D.mobileUX)
function headAt(x, y) {
  if (!D.mobileUX || mode !== 'all') return null;
  return texts.find(t => t.head && !t.tile && t.zone && t.zone !== 'hero' && zones[t.zone] && x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) || null;
}
// on a phone a tap zooms to the picture; a second tap, or the button, opens its details
function focusItem(o) {
  if (focusO === o && panel.hidden) { openItem(o, { fly: false }); return; }
  closePanel(); focusO = o; selected = o; dirty = true; drift = false; flyTo(o.T, { pad: 0.92 });
}
function interrupt() { anim = null; drift = false; panAnim = null; stopPlay(); hideHint(); if (soft) { soft = false; dirty = true; } }
ov.addEventListener('pointerdown', e => {
  ov.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); interrupt(); vel = null; zt = null;
  if (pts.size === 1) down = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, lx: e.clientX, ly: e.clientY, lt: performance.now(), vx: 0, vy: 0 };
  if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; down = null; }
});
ov.addEventListener('pointermove', e => {
  mouse = { x: e.clientX, y: e.clientY };
  if (!pts.has(e.pointerId)) {
    const tb = toneAt(...toWorld(e.clientX, e.clientY)); if (tb !== toneHover) { toneHover = tb; dirty = true; }
    const h = tb ? null : pick(e.clientX, e.clientY); if ((h?.id) !== (hover?.id)) { hover = h; dirty = true; } ov.classList.toggle('hit', !!(h || tb || (!h && headAt(...toWorld(e.clientX, e.clientY))) || (D.logos && logoAt(...toWorld(e.clientX, e.clientY))))); ov.classList.toggle('zin', !h && !tb && inHero(...toWorld(e.clientX, e.clientY))); return;
  }
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pts.size === 1 && down) {
    const dx = e.clientX - down.lx, dy = e.clientY - down.ly; const now = performance.now(), dtt = Math.max(1, now - down.lt);
    down.moved += Math.abs(dx) + Math.abs(dy); if (down.moved > 5) ov.classList.add('drag');
    cam.x -= dx / cam.k; cam.y -= dy / cam.k; down.vx = down.vx * 0.6 + (dx / dtt * 1000) * 0.4; down.vy = down.vy * 0.6 + (dy / dtt * 1000) * 0.4; down.lx = e.clientX; down.ly = e.clientY; down.lt = now; dirty = true;
  } else if (pts.size === 2 && pinch) {
    const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const [wx, wy] = toWorld(pinch.mx, pinch.my); cam.k = clamp(cam.k * d / pinch.d, KMIN, KMAX); cam.x = wx - (mx - vw / 2) / cam.k; cam.y = wy - (my - vh / 2) / cam.k; pinch = { d, mx, my }; dirty = true;
  }
});
function pointerEnd(e) {
  if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); ov.classList.remove('drag');
  if (down && pts.size === 0) {
    if (down.moved < 6 && performance.now() - down.t < 500) { const tb = toneAt(...toWorld(e.clientX, e.clientY)); const lg = !tb && D.logos && logoAt(...toWorld(e.clientX, e.clientY)); if (tb) toggleTone(tb.hz); else if (lg) window.open(lg.L.url, '_blank', 'noopener'); else { const h = pick(e.clientX, e.clientY), hd = !h && headAt(...toWorld(e.clientX, e.clientY)); if (h) { if (MOB && !h.point) focusItem(h); else openItem(h); } else if (hd) { closePanel(); focusO = null; selected = null; flyTo(zones[hd.zone], { pad: 0.94, top: true }); } else if (inHero(...toWorld(e.clientX, e.clientY))) { closePanel(); focusO = null; flyTo(resolve({ zone: 'hero' }), { pad: 0.96 }); } else { closePanel(); if (focusO) { focusO = null; selected = null; dirty = true; } } } }
    else if (performance.now() - down.lt < 80 && Math.hypot(down.vx, down.vy) > 120) vel = { x: down.vx, y: down.vy };
  }
  if (pts.size < 2) pinch = null; if (pts.size === 0) down = null;
  if (pts.size === 1) { const p = [...pts.values()][0]; down = { x: p.x, y: p.y, t: 0, moved: 99, lx: p.x, ly: p.y, lt: performance.now(), vx: 0, vy: 0 }; }
}
ov.addEventListener('pointerup', pointerEnd); ov.addEventListener('pointercancel', pointerEnd);
ov.addEventListener('pointerleave', () => { mouse = null; if (hover) { hover = null; dirty = true; } });
ov.addEventListener('wheel', e => {
  e.preventDefault(); interrupt(); vel = null;
  const unit = e.deltaMode === 1 ? 32 : 1; const f = Math.exp(-e.deltaY * unit * (e.ctrlKey ? 0.011 : 0.0017));
  zt = { k: clamp((zt ? zt.k : cam.k) * f, KMIN, KMAX), sx: e.clientX, sy: e.clientY }; dirty = true;
}, { passive: false });
ov.addEventListener('dblclick', e => { const [wx, wy] = toWorld(e.clientX, e.clientY); if (toneAt(wx, wy) || (D.logos && logoAt(wx, wy)) || inHero(wx, wy)) return; const h = pick(e.clientX, e.clientY); if (!h) { zt = { k: clamp(cam.k * 2.2, KMIN, KMAX), sx: e.clientX, sy: e.clientY }; dirty = true; } });
addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) return;
  if (e.key === '0') { resetView(); return; }
  if (e.key === 'Escape') { if (!$('#lightbox').hidden) { $('#lightbox').hidden = true; return; } closePanel(); $('#sources').hidden = true; $('#list').hidden = true; return; }
  if (!story.steps.length) return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); stopPlay(); if (mode !== 'story') setMode('story'); else go(cur + 1); }
  if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); stopPlay(); if (mode === 'story') go(cur - 1); }
  if (e.key === ' ') { e.preventDefault(); if (mode !== 'story') setMode('story'); togglePlay(); }
});

// =====================================================================================
// Story
// =====================================================================================
let story = story0 && Array.isArray(story0.steps) ? story0 : { steps: [] };
// Several stories in one file: { stories: [{ id, title, blurb }], steps: [{ story: id, ... }] }. Each story is a
// chapter on the bar, the Story button opens a menu of them, and playing stops at the end of each one.
const STORIES = () => Array.isArray(story.stories) ? story.stories : null;
const storyOf = s => STORIES()?.find(x => x.id === s?.story) || null;
const chapOf = s => storyOf(s)?.title ?? s?.chapter ?? '';
const storyRange = i => { const id = story.steps[i]?.story; let a = i, b = i; if (!STORIES()) return [0, story.steps.length - 1]; while (a > 0 && story.steps[a - 1].story === id) a--; while (b < story.steps.length - 1 && story.steps[b + 1].story === id) b++; return [a, b]; };
let mode = 'all', cur = -1, playing = false, playTimer = 0;
const union = rs => { const x0 = Math.min(...rs.map(r => r.x)), y0 = Math.min(...rs.map(r => r.y)), x1 = Math.max(...rs.map(r => r.x + r.w)), y1 = Math.max(...rs.map(r => r.y + r.h)); return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; };
const withLabel = o => o.label ? { x: o.T.x, y: o.T.y, w: o.T.w, h: o.T.h + o.label.h + 40 } : o.T;
const idsFor = sel => {
  if (!sel) return [];
  if (sel.items) return sel.items;
  if (sel.item) return [sel.item];
  if (sel.tag) return D.items.filter(i => i.tags?.includes(sel.tag)).map(i => i.id);
  if (sel.kind) return D.items.filter(i => i.kind === sel.kind).map(i => i.id);
  if (sel.zone) return objs.filter(o => o.live && o.zone === sel.zone).map(o => o.id);
  return [];
};
function geoRect([lon, lat, span = 20]) { const [u0, v0] = proj([lon - span / 2, lat + span / 3.4]), [u1, v1] = proj([lon + span / 2, lat - span / 3.4]); const [x0, y0] = mapXYT(u0 / 8192, v0 / 4096), [x1, y1] = mapXYT(u1 / 8192, v1 / 4096); return { x: Math.min(x0, x1), y: Math.min(y0, y1), w: Math.abs(x1 - x0), h: Math.abs(y1 - y0) }; }
function resolve(t) {
  if (!t || t.all) return WORLD;
  if (t.rect) return { x: t.rect[0], y: t.rect[1], w: t.rect[2], h: t.rect[3] };
  if (t.map && MAP.obj) return { x: MAP.obj.T.x - 100, y: MAP.obj.T.y - 100, w: MAP.obj.T.w + 200, h: MAP.obj.T.h + 200 };
  if (t.geo && MAP.obj) return geoRect(t.geo);
  if (t.item && t.sub) { const o = byId.get(t.item); if (o) return { x: o.T.x + o.T.w * t.sub[0], y: o.T.y + o.T.h * t.sub[1], w: o.T.w * t.sub[2], h: o.T.h * t.sub[3] }; }
  if (t.item && t.quote) { const o = byId.get(t.item); const bs = o?.item.boxes; if (bs) { const y0 = bs[0][1], y1 = bs.at(-1)[1] + bs.at(-1)[3]; const hh = Math.max(0.3, (y1 - y0) * 2.6); const cy = (y0 + y1) / 2; return { x: o.T.x, y: o.T.y + o.T.h * clamp(cy - hh / 2, 0, 1 - hh), w: o.T.w, h: o.T.h * hh }; } }
  // the tone row under a heading; the "Common Frequencies" title and the mode labels sit above the buttons
  if (t.tones) { const bs = toneBtns.filter(b => b.zone === t.tones); if (bs.length) { const u = union(bs); const y0 = u.y - 360; return { x: u.x - 120, y: y0 - 120, w: Math.max(u.w, COLW) + 240, h: u.y + u.h - y0 + 240 }; } }
  if (t.zone && t.rel && zones[t.zone]) { const z = zones[t.zone]; return { x: z.x + z.w * t.rel[0], y: z.y + z.h * t.rel[1], w: z.w * t.rel[2], h: z.h * t.rel[3] }; }
  if (t.zones && !t.items) { const zs = t.zones.map(z => zones[z]).filter(Boolean); if (zs.length) { const x = Math.min(...zs.map(z => z.x)), y = Math.min(...zs.map(z => z.y)); return { x: x - 150, y: y - 150, w: Math.max(...zs.map(z => z.x + z.w)) - x + 300, h: Math.max(...zs.map(z => z.y + z.h)) - y + 300 }; } }
  if (t.zone && zones[t.zone] && !t.items) return { x: zones[t.zone].x - 150, y: zones[t.zone].y - 150, w: zones[t.zone].w + 300, h: zones[t.zone].h + 300 };
  const os = idsFor(t).map(id => find(id)).filter(o => o && (o.point || o.live));
  return os.length ? union(os.map(withLabel)) : WORLD;
}
function setLit(sel) {
  const now = performance.now();
  if (!sel) lit = null;
  else {
    lit = new Set(idsFor(sel)); if (sel.zone) lit.add('zone:' + sel.zone); for (const z of sel.zones || []) { lit.add('zone:' + z); for (const o of objs) if (o.zone === z) lit.add(o.id); }
    for (const id of [...lit]) { const z = byId.get(id)?.zone; if (z && (sel.item || sel.items)) lit.add('near:' + z); }
    if (sel.geo && MAP.obj) { const r = geoRect(sel.geo); lit.geo = p => { const [x, y] = mapXYT(p.u, p.v); return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h; }; lit.add('map'); }
    if (sel.map) lit.add('map');
  }
  // the change runs across the surface as a wave, not all at once
  const changed = objs.filter(o => o.live && ((lit && !lit.has(o.id) && o !== MAP.obj ? 1 : 0) !== Math.round(o.dim))).sort((a, b) => (a.T.y - b.T.y) || (a.T.x - b.T.x));
  const step = Math.min(9, 900 / Math.max(1, changed.length)); changed.forEach((o, i) => { o.dimAt = now + i * step; });
  dirty = true;
}
const chapters = () => { const out = []; story.steps.forEach((s, i) => { const name = chapOf(s); if (!out.length || out.at(-1).name !== name) out.push({ name, start: i, n: 1 }); else out.at(-1).n++; }); return out; };
function renderChapters() {
  const el = $('#chapters'); const ch = chapters();
  el.innerHTML = ch.map((c, i) => `<li data-i="${c.start}" style="--n:${c.n}" title="${esc(c.name)}">${esc(c.name)}</li>`).join('');
  el.querySelectorAll('li').forEach(li => li.onclick = () => { stopPlay(); if (mode !== 'story') setMode('story', +li.dataset.i); else go(+li.dataset.i); });
}
function markChapters() {
  const ch = chapters(); $('#chapters').querySelectorAll('li').forEach((li, i) => { const c = ch[i]; if (!c) return; const p = clamp((cur - c.start + 1) / c.n, 0, 1); li.style.setProperty('--p', p); li.classList.toggle('now', cur >= c.start && cur < c.start + c.n); });
}
function frameStep(i, dur) {
  const s = story.steps[i]; if (!s) return; drift = false; const r = resolve(s.target); const t = s.target || {};
  capSide = vw > 900; $('#caption').classList.remove('below');      // the caption and its buttons never move
  // never blow a small picture up past its own pixels
  let maxK = KMAX; const o = t.item && !t.sub && !t.quote && byId.get(t.item); if (o && o.item?.img) maxK = Math.max(0.05, 1.7 * o.item.img.w / o.T.w);
  // a step that opens the item's drawer stays back: the item at half the size of the drawer's picture
  let rr = r; if (o && s.open === t.item) { const hk = halfK(o); if (hk < maxK) { maxK = hk; rr = o.T; } }
  // fit: 'width' fills the width with the group and starts at its top; the bottom may run off the screen
  if (t.fit === 'width') { const ins = insets(), aw = Math.max(80, vw - ins.l - ins.r), ah = Math.max(80, vh - ins.t - ins.b); const kk = aw * 0.97 / r.w, top = 70 / kk; rr = { x: r.x, y: r.y - top, w: r.w, h: Math.min(r.h + top, r.w * ah / aw) }; }      // 70px clear of the title chip
  flyTo(rr, { pad: t.all ? 0.96 : 0.97, dur, then: onArrive, maxK });
}
function setArrange(mode) { if (!plates.length || arrange.plates === mode) return false; arrange.plates = mode; relayout(); markArrange(); return true; }
// What a step switched on (a filter, a detail panel, tones) is switched off again when the story moves on.
const stepOwn = { filter: false, panel: false, tones: [] };
function stepActions(s) {
  if (stepOwn.filter && !s?.filter) { for (const k in fsel) fsel[k].clear(); applyFilter(); filterBox(false); stepOwn.filter = false; }
  if (s?.filter) { for (const k in fsel) fsel[k].clear(); for (const [k, vs] of Object.entries(s.filter)) fsel[k] = new Set(vs.map(String)); applyFilter(); filterBox(!MOB); stepOwn.filter = true; }
  // on a phone a step does not open the drawer over its own caption: the picture is marked and the
  // "View details" button opens it
  if (stepOwn.panel && !s?.open) { closePanel(); if (MOB) { focusO = null; selected = null; dirty = true; } stepOwn.panel = false; }
  if (s?.open) { const o = byId.get(s.open); if (o) { if (MOB) { closePanel(); focusO = o; selected = o; dirty = true; } else openItem(o, { fly: false, keepPlay: true }); stepOwn.panel = true; } }
  const want = new Set((s?.tones || []).map(String));
  for (const k of stepOwn.tones) if (!want.has(k) && TONES.on.has(k)) toggleTone(+k);
  stepOwn.tones = stepOwn.tones.filter(k => want.has(k));
}
function stepTones(s) { for (const hz of s?.tones || []) { const k = String(hz); if (!TONES.on.has(k)) { toggleTone(hz); stepOwn.tones.push(k); } } }
function go(i, { dur } = {}) {
  if (!story.steps.length) return; i = clamp(i, 0, story.steps.length - 1); const first = cur < 0; cur = i; const s = story.steps[i];
  stepActions(s);
  setArrange(s.arrange || 'genus'); soft = true; panAnim = null;
  setLit(s.lit); stepArcs = !!s.arcs; arrive = Infinity;
  for (const id of idsFor(s.target?.item ? s.target : s.lit)) { const o = byId.get(id); if (o?.item.boxes) o.hl0 = Infinity; }
  frameStep(i, dur);
  const tx = $('#caption .text'); tx.classList.add('swap');
  setTimeout(() => { tx.innerHTML = (s.title ? `<strong class="st">${rich(s.title)}</strong>` : '') + rich(s.text || ''); tx.classList.remove('swap'); }, first ? 0 : 260);
  { const [a, b] = storyRange(i); $('#caption .count').textContent = STORIES() ? `${i - a + 1} of ${b - a + 1}` : `${i + 1} of ${story.steps.length}`; } $('#prev').disabled = i === 0; $('#next').disabled = i === story.steps.length - 1;
  markChapters(); history.replaceState(null, '', `${location.pathname}${location.search}#s${i + 1}`); editorSync?.();
}
function onArrive() {
  const now = performance.now(); arrive = now; drift = false; dirty = true; const s = story.steps[cur]; stepTones(s);
  for (const o of objs) if (o.hl0 === Infinity) o.hl0 = now + 150;
  if (s?.pan) { const t = fit(resolve(s.pan.to), 0.97); panAnim = { x0: cam.x, y0: cam.y, x1: t.x, y1: t.y + (cam.k - t.k) * 0, t0: now + 500, dur: (s.pan.seconds || 14) * 1000 }; }
  if (!playing) return; const words = (s?.text || '').split(/\s+/).length; clearTimeout(playTimer); playTimer = setTimeout(() => { if (!playing) return; if (cur >= storyRange(cur)[1]) stopPlay(); else go(cur + 1); }, Math.max(clamp(words * 270 + 1300, 3400, 12000) + (s?.arcs ? 2500 : 0), s?.pan ? (s.pan.seconds || 14) * 1000 + 800 : 0, s?.lens?.path ? s.lens.path.length * (DWELL + TRAVEL) * 1000 : 0));
}
function stopPlay() { if (!playing) return; playing = false; clearTimeout(playTimer); $('#play').textContent = '▶'; $('#play').setAttribute('aria-label', 'Play the story'); }
function togglePlay() { if (playing) return stopPlay(); playing = true; soft = true; dirty = true; $('#play').textContent = '❚❚'; $('#play').setAttribute('aria-label', 'Pause'); if (cur >= storyRange(cur)[1]) go(STORIES() ? storyRange(cur)[0] : 0); else if (!anim) onArrive(); }
function setMode(m, at) {
  if (m === 'story' && !story.steps.length) m = 'all';
  rawBox(false); focusO = null; mode = m; $('#m-story').classList.toggle('on', m === 'story'); $('#m-all').classList.toggle('on', m === 'all');
  $('#caption').classList.toggle('away', m !== 'story'); $('#chapters').classList.toggle('away', m !== 'story');
  document.body.classList.toggle('in-story', m === 'story');
  $('#resume').hidden = m === 'story' || !story.steps.length; $('#arrange').hidden = m === 'story' || !plates.length;
  if (m === 'story') { hideHint(); go(at ?? Math.max(cur, 0)); }
  else { stopPlay(); stepActions(null); drift = false; stepArcs = false; arrive = 0; for (const o of objs) o.hl0 = null; setLit(null); history.replaceState(null, '', location.pathname + location.search); }
}
function markArrange() { $('#arrange').value = arrange.plates; }
$('#arrange').onchange = e => { if (setArrange(e.target.value)) { closePanel(); flyTo(resolve({ zone: 'plates' }), { pad: 0.95 }); } e.target.blur(); };
// the control sits at the right-hand end of the plates heading and travels with it
// The magnifier on the surface. In a story step it tours the details the step lists ({ lens: { path: [[fx, fy], ...], mag } }
// or a single { at }); whenever the pointer is over a large enough picture it leaves the tour and follows the pointer.
const LENS_KINDS = new Set(['plate', 'figure', 'artwork']);      // the magnifier is for plates and illustrations only
const lensable = it => !!(D.panel?.lens && it?.img);      // the drawer's magnifier, for maps that ask for it (panel.lens); otherwise ordinary zoom does that job
const DWELL = 2.8, TRAVEL = 1.7; let mouse = null, lensPos = null, lensFor = null;
function lensTarget(now) {
  // 2. the story's own tour
  const s = mode === 'story' ? story.steps[cur] : null; const o = s?.lens && s.target?.item && byId.get(s.target.item);
  if (!o || !o.item.img || anim || trans || arrive === Infinity || !arrive) return null;
  if (mouse && hover === o && !down) { const sx = (o.x - cam.x) * cam.k + vw / 2, sy = (o.y - cam.y) * cam.k + vh / 2; return { o, fx: (mouse.x - sx) / (o.w * cam.k), fy: (mouse.y - sy) / (o.h * cam.k), mag: s.lens.mag || 3, quick: true }; }
  const pts = s.lens.path || [s.lens.at]; const tt = (now - arrive) / 1000 - 0.4; const seg = DWELL + TRAVEL; const i = clamp(Math.floor(tt / seg), 0, pts.length - 1); const into = tt - i * seg;
  let [fx, fy] = pts[i]; if (into > DWELL && i < pts.length - 1) { const u = clamp((into - DWELL) / TRAVEL, 0, 1), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; fx += (pts[i + 1][0] - fx) * e; fy += (pts[i + 1][1] - fy) * e; }
  return { o, fx, fy, mag: s.lens.mag || 3, moving: tt < (pts.length - 1) * seg + 0.1 };
}
function placeLens(now = performance.now(), dt = 0.016) {
  const el = $('#slens'); const t = lensTarget(now);
  if (!t) { el.classList.remove('on'); lensPos = null; return false; }
  const o = t.o; if (lensFor !== o.id || !lensPos) { lensPos = { fx: t.fx, fy: t.fy, mag: t.mag }; lensFor = o.id; }
  const k = 1 - Math.exp(-dt * (t.quick ? 22 : 9)); lensPos.fx += (t.fx - lensPos.fx) * k; lensPos.fy += (t.fy - lensPos.fy) * k; lensPos.mag += (t.mag - lensPos.mag) * (1 - Math.exp(-dt * 6));
  const sx = (o.x - cam.x) * cam.k + vw / 2, sy = (o.y - cam.y) * cam.k + vh / 2, sw = o.w * cam.k, sh = o.h * cam.k; const { fx, fy, mag } = lensPos; const S = LENS;
  const src = `url("${base + o.item.img.src}")`; if (el.dataset.src !== src) { el.style.backgroundImage = src; el.dataset.src = src; }
  el.style.left = (sx + fx * sw - S / 2) + 'px'; el.style.top = (sy + fy * sh - S / 2) + 'px';
  el.style.backgroundSize = `${sw * mag}px ${sh * mag}px`; el.style.backgroundPosition = `${-(fx * sw * mag - S / 2)}px ${-(fy * sh * mag - S / 2)}px`; el.firstChild.textContent = mag.toFixed(1) + '×'; el.classList.add('on');
  return true;
}
function placeArrange() { const el = $('#arrange'); const z = zones.plates; if (!z || mode !== 'all' || trans) { el.style.visibility = 'hidden'; return; } const sx = (z.x + z.w - cam.x) * cam.k + vw / 2, sy = (z.y + 150 - cam.y) * cam.k + vh / 2; const ok = cam.k > 0.03 && sx > 220 && sx < vw + 40 && sy > 70 && sy < vh - 40 && panel.hidden; el.style.visibility = ok ? 'visible' : 'hidden'; if (ok) { const touch = matchMedia('(pointer: coarse)').matches; el.style.fontSize = clamp(300 * cam.k * 0.62, touch ? 16 : 11, 19) + 'px'; el.style.left = Math.min(sx, vw - 12) + 'px'; el.style.top = sy + 'px'; } }
$('#resume button').onclick = () => setMode('story', cur < 0 || cur >= story.steps.length - 1 ? 0 : cur);
let hintTimer = 0;
function showHint() {}      // the hint is switched off
function hideHint() { $('#hint').classList.add('away'); }
$('#restart').onclick = () => { stopPlay(); go(STORIES() ? storyRange(Math.max(cur, 0))[0] : 0); };
// put the view back: the whole surface in Everything, the current step in the story
function resetView() { interrupt(); focusO = null; closePanel(); if (mode === 'story' && cur >= 0) { soft = true; frameStep(cur, 900); } else flyTo(WORLD, { pad: 0.96 }); }
$('#recentre').onclick = () => { rawBox(false); resetView(); };
$('#m-raw').onclick = e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); rawBox($('#rawview').hidden); };
addEventListener('keydown', e => { if (e.key === 'Escape') rawBox(false); });
$('#prev').onclick = () => { stopPlay(); go(cur - 1); }; $('#next').onclick = () => { stopPlay(); go(cur + 1); }; $('#play').onclick = togglePlay;
$('#m-story').onclick = () => { if (!story.steps.length) openEditor(); else if (STORIES()) storyMenu(); else setMode('story', cur < 0 ? 0 : cur); };
// the menu of stories, under the Story button
const smenu = document.createElement('div'); smenu.id = 'storymenu'; smenu.className = 'fbox'; smenu.hidden = true; smenu.setAttribute('role', 'menu'); document.body.appendChild(smenu);
function storyMenu(open = smenu.hidden) {
  smenu.hidden = !open; $('#m-story').setAttribute('aria-expanded', String(open)); if (!open) { $('#m-story').classList.remove('open'); return; }
  closeLeft('#storymenu'); $('#m-story').classList.add('open');
  smenu.innerHTML = '<button class="fx" aria-label="Close">×</button><h4>Stories</h4>' + STORIES().map((st, n) => { const i = story.steps.findIndex(x => x.story === st.id); const k = story.steps.filter(x => x.story === st.id).length; return i < 0 ? '' : `<button role="menuitem" data-i="${i}"${mode === 'story' && story.steps[cur]?.story === st.id ? ' class="now"' : ''}><b>${n + 1}. ${esc(st.title)}</b>${st.blurb ? `<span>${esc(st.blurb)}</span>` : ''}<small>${k} step${k > 1 ? 's' : ''}</small></button>`; }).join('');
  smenu.querySelector('.fx').onclick = () => storyMenu(false);
  smenu.querySelectorAll('button[data-i]').forEach(b => b.onclick = () => { storyMenu(false); stopPlay(); setMode('story', +b.dataset.i); togglePlay(); });
}
addEventListener('pointerdown', e => { if (!smenu.hidden && !smenu.contains(e.target) && !$('#m-story').contains(e.target)) storyMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !smenu.hidden) storyMenu(false); });
$('#m-all').onclick = () => { rawBox(false); focusO = null; setMode('all'); closePanel(); flyTo(WORLD, { pad: 0.96 }); showHint(); };

// =====================================================================================
// Detail sheet
// =====================================================================================
const panel = $('#panel');
// how far to zoom for an item whose detail drawer is open: on the map it shows at half the size of the drawer's picture
function halfK(o) {
  if (!D.panel?.detailHalf || panel.hidden || !o?.T) return Infinity;
  const cs = getComputedStyle(panel), pw = panel.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  if (pw < 50 || panel.offsetWidth > vw * 0.8) return Infinity;
  const ar = o.T.w / o.T.h, fh = Math.min(pw / ar, vh * 0.58);
  return Math.min(pw, fh * ar) / 2 / o.T.w;
}
function closePanel() { if (panel.hidden) return; panel.hidden = true; selected = MOB && focusO ? focusO : null; dirty = true; }
const detBtn = $('#detbtn'); detBtn.onclick = () => { if (focusO) openItem(focusO, { fly: false }); };
panel.querySelector('.close').onclick = closePanel;
const linkTo = (id, label) => `<button class="link" data-go="${esc(id)}">${esc(label)}</button>`;
// A magnifier like the one in the Source Library reader: a square lens that follows the pointer and shows
// the full-size scan under it. Scroll over the picture to change the strength.
// Same behaviour and look as the reading lens in the Source Library reader (ReaderV2Bits): a 220px square
// centred on the pointer, 2.4x to start, the wheel dials it between 1.5x and 6x, soft shadow, hairline border.
const LENS = 220; let lensOn = true; try { lensOn = localStorage.getItem('pp-lens') !== '0'; } catch {}
function loupe(img, full) {
  const host = img.parentElement; host.style.position = 'relative'; let lens = null, mag = 2.4, last = null;
  const move = e => {
    last = e; const r = img.getBoundingClientRect(), hr = host.getBoundingClientRect(); const x = e.clientX - r.left, y = e.clientY - r.top;
    if (!lensOn || x < 0 || y < 0 || x > r.width || y > r.height) { if (lens) lens.hidden = true; return; }
    if (!lens) { lens = document.createElement('div'); lens.className = 'lens'; lens.innerHTML = '<span></span>'; lens.style.backgroundImage = `url("${full}")`; host.appendChild(lens); }
    const nat = img.naturalWidth / img.naturalHeight, box = r.width / r.height; const dw = nat > box ? r.width : r.height * nat, dh = nat > box ? r.width / nat : r.height; const ox = (r.width - dw) / 2, oy = (r.height - dh) / 2;
    const px = (x - ox) / dw, py = (y - oy) / dh;
    lens.hidden = false; lens.style.left = (e.clientX - hr.left - LENS / 2) + 'px'; lens.style.top = (e.clientY - hr.top - LENS / 2) + 'px';
    lens.style.backgroundSize = `${dw * mag}px ${dh * mag}px`; lens.style.backgroundPosition = `${-(px * dw * mag - LENS / 2)}px ${-(py * dh * mag - LENS / 2)}px`; lens.firstChild.textContent = mag.toFixed(1) + '×';
  };
  host.addEventListener('mousemove', move); host.addEventListener('mouseleave', () => { if (lens) lens.hidden = true; });
  host.addEventListener('wheel', e => { if (!lensOn) return; e.preventDefault(); e.stopPropagation(); mag = clamp(mag * Math.exp(-e.deltaY * 0.0022), 1.5, 6); move(e); }, { passive: false });
  return { refresh: () => { if (last) move(last); } };
}
const KIND = { plate: 'Plate', photo: 'Photograph', person: 'Person', place: 'Place', org: 'Society', topic: 'Subject', book: 'Book', paper: 'Paper', page: 'Page', figure: 'Figure', portrait: 'Photograph', picture: 'Picture', artwork: 'Illustration', locality: 'Locality', find: 'Find', mode: 'Computed figure' };
const thumb = it => it.img ? `<button class="th" data-go="${esc(it.id)}" title="${esc(titleOf(it))}"><img src="${esc(base + it.img.sm)}" style="aspect-ratio:${it.img.w}/${it.img.h}" alt=""><span>${esc(it.kind === 'plate' ? it.title : titleOf(it)).slice(0, 60)}</span></button>` : `<button class="th txt" data-go="${esc(it.id)}"><span>${esc(titleOf(it)).slice(0, 80)}</span></button>`;
function related(it, o) {
  const out = []; const add = (label, list) => { list = list.filter(x => x && x.id !== it.id); if (list.length) out.push([label, list.slice(0, 9)]); };
  if (it.kind === 'plate') { add('Photographs of the same species', photos.filter(p => p.plate === it.id)); add(`Other ${it.genus || ''} plates`, plates.filter(p => p.genus === it.genus)); }
  else if (it.kind === 'photo') { add('The plate of this species', [D.items.find(i => i.id === it.plate)]); add('More photographs of it', photos.filter(p => p.species === it.species)); }
  else if (it.kind === 'locality') add('Plates of species recorded here', plates.filter(p => p.species?.some(s => it.species.includes(s.name))));
  else if (o.zone) add(`Also in “${zones[o.zone]?.title || 'this group'}”`, objs.filter(x => x.live && x.zone === o.zone && !x.noPick).sort((a, c) => Math.abs(a.T.y - o.T.y) - Math.abs(c.T.y - o.T.y) || Math.abs(a.T.x - o.T.x) - Math.abs(c.T.x - o.T.x)).map(x => x.item));
  return out;
}
function openItem(o, { fly = true, keepPlay = false } = {}) {
  let it = o.item; if (it.echoOf) { it = D.items.find(i => i.id === it.echoOf) || it; }
  selected = o; dirty = true; if (!keepPlay) stopPlay(); closeLeft('#panel'); soft = false; const b = [];
  const sibs = o.zone ? objs.filter(x => x.live && x.zone === o.zone && !x.noPick).sort((a, c) => (a.T.y - c.T.y) || (a.T.x - c.T.x)) : []; const ix = sibs.indexOf(o);
  b.push(`<div class="phead"><span>${esc(KIND[it.kind] || '')}${sibs.length > 1 && ix >= 0 ? `, ${ix + 1} of ${sibs.length} in this group` : ''}</span>${sibs.length > 1 && ix >= 0 ? `<button data-go="${esc(sibs[(ix - 1 + sibs.length) % sibs.length].id)}" aria-label="Previous in this group">←</button><button data-go="${esc(sibs[(ix + 1) % sibs.length].id)}" aria-label="Next in this group">→</button>` : ''}</div>`);
  if (it.img) b.push(`<figure>${lensable(it) ? `<button class="lensbtn" aria-pressed="${lensOn}"` : `<button class="lensbtn" hidden`} title="Magnifier" aria-label="Turn the magnifier on or off"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21M10.5 7.8v5.4M7.8 10.5h5.4"/></svg></button><button class="zoom" aria-label="See it larger"><img src="${esc(base + it.img.sm)}" data-full="${esc(base + it.img.src)}" style="aspect-ratio:${it.img.w}/${it.img.h}" alt=""></button><figcaption>${it.coverNote ? esc(it.coverNote) + '. ' : ''}${lensable(it) ? 'Move over the picture to magnify it. Scroll changes the strength. ' : ''}Click for full size.</figcaption></figure>`);
  b.push(`<h2>${it.kind === 'plate' ? esc(it.title) : esc(titleOf(it))}</h2>`);
  const sub = it.kind === 'plate' ? (it.figures || []).map(f => f.name).join(', ') : it.kind === 'paper' ? '' : subOf(it); if (sub) b.push(`<p class="sub">${it.kind === 'plate' ? `<i>${esc(sub)}</i>` : esc(sub)}</p>`);
  // what it is, in a sentence or two
  if (it.kind === 'page' && it.quote) b.push(`<blockquote>${esc(it.quote)}</blockquote>`);
  if (['person', 'place', 'org', 'topic'].includes(it.kind) && it.text) b.push(`<p>${esc(it.text)}</p>`);
  if (it.kind === 'book' && it.summary) b.push(`<p>${esc(it.summary)}</p>`);
  if (isPic(it) && it.text && it.text !== titleOf(it)) b.push(`<p>${esc(it.text)}</p>`);
  if (it.kind === 'photo') b.push(`<p><i>${esc(it.species)}</i>, photographed alive by Barry Webb.</p>`);
  if (it.kind === 'locality') b.push(`<p>${it.count} species in the 1925 Monograph are recorded from here.</p>`);
  // the facts
  const facts = [];
  if (it.kind === 'paper') { facts.push(['Published', it.year], ['In', (it.sub || '').split('. Where')[0]]); const w = (it.sub || '').match(/Where she first described (.+)$/); if (w) facts.push(['New species', w[1]]); if (it.with?.length) facts.push(['With', it.with.join(', ')]); if (it.cited) facts.push(['Cited in the Monograph as', it.cited]); }
  if (it.kind === 'book') { facts.push(['Published', it.year]); for (const f of it.facts || []) facts.push(['', cap(f)]); if (it.pages) facts.push(['Scanned pages', it.pages]); }
  if (it.kind === 'person') { if (it.born) facts.push(['Lived', `${it.born} to ${it.died || ''}`]); if (it.note || it.rel) facts.push([REL, it.note || cap(it.rel)]); }
  if (it.kind === 'place' && (it.note || it.rel)) facts.push([REL, it.note || cap(it.rel)]);
  if (it.kind === 'plate') { facts.push(['Printed', it.tags?.includes('colour') ? 'In colour' : 'In monochrome'], ['First appeared', it.tags?.includes('series-1925') ? 'Third edition, 1925' : 'Second edition, 1911']); }
  if ((it.kind === 'page' || isPic(it) || it.kind === 'figure') && it.year) facts.push(['Date', it.year]);
  for (const r of it.rows || []) facts.push(r); // [label, value] pairs a story supplies for its own kinds
  if (facts.length) b.push(`<table class="facts">${facts.filter(f => f[1]).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`);
  if (it.kind === 'plate') {
    if (it.figures?.length) b.push(`<h3>Named on the plate caption</h3><ul>${it.figures.map(f => `<li><i>${esc(f.name)}</i> ${esc(f.author || '')}${f.figs ? `<small>Figures ${esc(f.figs.replace('—', ' to '))}</small>` : ''}</li>`).join('')}</ul>`);
    if (it.species?.length) b.push(`<details><summary>Species entries that cite this plate (${it.species.length})</summary><ul>${it.species.map(s => `<li><i>${esc(s.name)}</i> ${esc(s.author || '')}${s.namedBy ? `<small>Named by ${esc(s.namedBy)}</small>` : ''}${s.hab ? `<small>${esc(s.hab.replace('.—', '. '))}</small>` : ''}</li>`).join('')}</ul><p class="sub">Read from the scan by OCR, so a few links between plates and entries will be wrong.</p></details>`);
  }
  if (it.pair?.length && D.panel?.pairFold) b.push(`<details class="pairbox"><summary>${esc(it.pairTitle || 'Related figures')}</summary><div class="pair">${it.pair.map(p => `<figure><img src="${esc(base + p.src)}" alt="${esc(p.alt || p.caption || '')}" loading="lazy"><figcaption>${esc(p.caption || '')}</figcaption></figure>`).join('')}</div>${it.pairNote ? `<p class="sub">${esc(it.pairNote)}</p>` : ''}</details>`);
  else if (it.pair?.length) b.push(`${it.pairTitle ? `<h3>${esc(it.pairTitle)}</h3>` : ''}<div class="pair">${it.pair.map(p => `<figure><img src="${esc(base + p.src)}" alt="${esc(p.alt || p.caption || '')}" loading="lazy"><figcaption>${esc(p.caption || '')}</figcaption></figure>`).join('')}</div>${it.pairNote ? `<p class="sub">${esc(it.pairNote)}</p>` : ''}`);
  if (it.notes?.length) b.push(`<ul class="notes">${it.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`);
  if (it.kind === 'locality') b.push(`<details><summary>The ${it.species.length} species</summary><ul>${it.species.map(n => { const pl = plates.find(p => p.species?.some(s => s.name === n)); return `<li><i>${pl ? linkTo(pl.id, n) : esc(n)}</i></li>`; }).join('')}</ul></details>`);
  // where to read or see the original
  const links = [];
  if (it.kind === 'book') { if (it.ia) links.push([`https://archive.org/details/${it.ia}`, 'Read on the Internet Archive']); if (it.sourcelibrary) links.push([it.sourcelibrary, 'Read on Source Library']); }
  else if (it.kind === 'paper') { if (it.scan) links.push([it.scan, 'Read the scan']); if (it.source && it.source !== it.scan) links.push([it.source, it.source.includes('doi.org') ? 'Publisher’s page' : 'Source']); }
  else if (['person', 'place', 'org', 'topic'].includes(it.kind)) { if (it.article) links.push([it.article, 'Wikipedia article']); if (it.source) links.push([it.source, 'Picture source']); }
  else if (it.source) links.push([it.source, it.kind === 'plate' || it.kind === 'page' || it.kind === 'figure' ? 'See the page in the book' : 'Open the source']);
  if (links.length) b.push(`<p class="links">${links.map(([u, l], k) => `<a class="${k ? '' : 'main'}" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}</a>`).join('')}</p>`);
  // where it comes up in the story
  const inStory = story.steps.map((s, i) => [s, i]).filter(([s]) => [s.target, s.lit].some(sel => sel && (sel.item === it.id || sel.items?.includes(it.id))));
  if (inStory.length) b.push(`<h3>In the story</h3><ul>${inStory.map(([s, i]) => `<li><button class="link" data-step="${i}">Step ${i + 1}: ${esc(s.title || (s.text || '').replace(/<[^>]+>/g, '').slice(0, 60))}</button></li>`).join('')}</ul>`);
  if (D.panel?.related !== false) for (const [label, list] of related(it, o)) b.push(`<h3>${esc(label)}</h3><div class="ths">${list.map(thumb).join('')}</div>`);
  const cr = [cleanCredit(it), it.licence].filter(Boolean).map(x => esc(String(x).replace(/\.$/, ''))).join('. ');
  if (cr) b.push(`<p class="credit">${cr}.${['person', 'place', 'org', 'topic'].includes(it.kind) && it.text && !it.textOwn ? ' Text from Wikipedia, CC BY-SA.' : ''}</p>`);
  panel.querySelector('.body').innerHTML = b.join(''); panel.hidden = false; panel.scrollTop = 0;
  const im = panel.querySelector('img[data-full]'); if (im) { const f = new Image(); f.onload = () => { im.src = f.src; if (!lensable(it)) { panel.querySelector('.zoom').style.cursor = 'zoom-in'; return; } panel.querySelector('.zoom').style.cursor = lensOn ? 'crosshair' : 'zoom-in'; const lp = loupe(im, im.dataset.full); const lb2 = panel.querySelector('.lensbtn'); lb2.onclick = () => { lensOn = !lensOn; try { localStorage.setItem('pp-lens', lensOn ? '1' : '0'); } catch {} lb2.setAttribute('aria-pressed', lensOn); panel.querySelector('.zoom').style.cursor = lensOn ? 'crosshair' : 'zoom-in'; lp.refresh(); }; }; f.src = im.dataset.full; panel.querySelector('.zoom').onclick = () => { const lb = $('#lightbox'); lb.innerHTML = `<div class="lb"><img src="${esc(im.dataset.full)}" alt=""></div>`; lb.hidden = false; const li = lb.querySelector('img'); const go = () => { if (lensable(it)) loupe(li, im.dataset.full); else lb.style.cursor = 'zoom-out'; }; if (li.complete) go(); else li.onload = go; }; }
  panel.querySelectorAll('[data-go]').forEach(el => el.onclick = () => { const t = find(el.dataset.go); if (t) openItem(t); });
  panel.querySelectorAll('[data-step]').forEach(el => el.onclick = () => { closePanel(); setMode('story', +el.dataset.step); });
  if (fly) { const r = o.point ? { x: o.T.x - 500, y: o.T.y - 380, w: o.T.w + 1000, h: o.T.h + 760 } : withLabel(o); drift = false; const hk = o.point ? Infinity : halfK(o); flyTo(hk < Infinity ? o.T : r, { pad: o.point ? 0.9 : 0.8, maxK: hk < Infinity ? hk : undefined }); }
}
$('#lightbox').onclick = () => { $('#lightbox').hidden = true; };

// =====================================================================================
// Sources sheet
// =====================================================================================
// credits as people would write them: no doubled words, no "Unknown author"
const cleanCredit = it => { let c = String(it.credit || '').replace(/\s+/g, ' ').trim(); c = c.replace(/^(.{4,}?)\1+$/, '$1').replace(/Unknown author/gi, 'Photographer not recorded').replace(/Photographer not recorded\s*Photographer not recorded/gi, 'Photographer not recorded').replace(/\.$/, ''); return c; };
const hostName = u => { try { const h = new URL(u).hostname; return h.includes('wikimedia') ? 'Wikimedia Commons' : h.includes('wikipedia') ? 'Wikipedia' : h.includes('archive.org') ? 'Internet Archive' : h.includes('sourcelibrary') ? 'Source Library' : h.includes('doi.org') ? 'Publisher’s page' : h.includes('vercel-storage') ? 'Barry Webb’s archive' : h.replace(/^www\./, ''); } catch { return 'Source'; } };
$('#m-sources').onclick = () => {
  const s = $('#sources'); if (!s.hidden) { s.hidden = true; $('#m-sources').classList.remove('on'); return; } closeLeft('#sources');
  const groups = [['Photographs and pictures', ['portrait', 'picture', 'artwork']], ['People', ['person']], ['Places', ['place']], ['Societies and subjects', ['org', 'topic']], ['Books', ['book']], ['Papers and reports', ['paper']], ['Pages and figures', ['page', 'figure']], ['Finds', ['find']], ['Computed figures', ['mode']], ['Photographs of living slime moulds', ['photo']]];
  const meta = i => [cleanCredit(i), i.licence && String(i.licence).replace(/\.$/, '')].filter(Boolean).join(', ');
  const row = (i, showMeta) => { const u = i.scan || i.source || i.article; return `<li>${i.img ? `<img src="${esc(base + i.img.sm)}" alt="" loading="lazy">` : '<span class="noimg"></span>'}<div><button class="link" data-go="${esc(i.id)}">${esc(titleOf(i)).slice(0, 120)}</button>${showMeta && meta(i) ? `<small>${esc(meta(i)).slice(0, 160)}</small>` : ''}</div>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(hostName(u))}</a>` : ''}</li>`; };
  const h = [`<h2>Where everything on this page comes from</h2><p class="sub">Gathered ${esc(D.harvested)}. ${esc(D.sourcesNote || 'Nothing here was generated: every picture is a scan or a photograph from the source named beside it.')}</p>`];
  for (const [name, ks] of groups) {
    const list = D.items.filter(i => ks.includes(i.kind)); if (!list.length) continue;
    const metas = new Set(list.map(meta)); const same = metas.size === 1 && [...metas][0];
    h.push(`<h3>${name} (${list.length})</h3>${same ? `<p class="same">All of these: ${esc(same)}.</p>` : ''}<ul class="srclist">${list.map(i => row(i, !same)).join('')}</ul>`);
  }
  if (plates.length) h.push(`<h3>Plates (${plates.length})</h3><p class="same">${esc(String(plates[0].credit).replace(/\.$/, ''))}. Cut from the scan on the Internet Archive; each plate’s side panel links to its page in the book.</p>`);
  if (locs.length) h.push(`<h3>Localities on the map (${locs.length})</h3><p class="same">${esc(locs[0].credit)}, placed on the map with OpenStreetMap Nominatim.</p>`);
  if (D.events?.length) h.push(`<h3>Dates on the timeline (${D.events.length})</h3><ul class="srclist">${D.events.map(e => `<li><span class="yr">${e.year}</span><div>${esc(e.text)}</div><a href="${esc(e.source)}" target="_blank" rel="noopener">${esc(hostName(e.source))}</a></li>`).join('')}</ul>`);
  if (D.rejected?.length) h.push(`<details><summary>Pictures found but left out (${D.rejected.length})</summary><ul class="srclist">${D.rejected.map(r => `<li><span class="noimg"></span><div>${esc(r.file.replace(/^File:/, '').replace(/_/g, ' '))}<small>${esc(r.why)}</small></div></li>`).join('')}</ul></details>`);
  s.querySelector('.body').innerHTML = h.join(''); s.hidden = false; s.scrollTop = 0; closePanel(); $('#m-sources').classList.add('on');
  s.querySelectorAll('[data-go]').forEach(el => el.onclick = () => { const t = find(el.dataset.go); if (t) { s.hidden = true; $('#m-sources').classList.remove('on'); openItem(t); } });
};
const toneBtn = hz => `<button type="button" class="tone" data-hz="${hz}" aria-pressed="false" aria-label="Play a tone, ${fmtHz(hz)}"><i aria-hidden="true">▶</i>${fmtHz(hz)}</button>`;
const toneList = g => g.tones?.length ? `<div class="tones"><p class="tl">Common frequencies for these shapes</p><div class="trow">${toneHz(g).map(toneBtn).join('')}</div></div>` : '';
// The list: every item a story marks with `cells`, in a table per group, sortable by
// any column the dossier's `list.columns` declares (num: true sorts as a number).
if (D.list) $('#m-list').hidden = false;
function renderList(sortKey) {
  const L = D.list, s = $('#list'), cols = L.columns || [];
  const rows = D.items.filter(i => i.cells && (!flt || !i.facets || flt.has(i.id)));
  const num = v => (typeof v === 'number' ? v : parseFloat(String(v ?? '').replace(/[^0-9.\-]/g, '')));
  const by = c => (a, b) => { const x = num(a.cells[c]), y = num(b.cells[c]); return (isNaN(x) ? 1e12 : x) - (isNaN(y) ? 1e12 : y); };
  const opts = [['group', 'By group'], ...cols.filter(c => c.sort).map(c => [c.key, `By ${c.label.toLowerCase()}`])];
  const head = `<tr><th></th><th>${esc(L.itemLabel || 'Item')}</th>${cols.map(c => `<th class="${c.num ? 'n' : ''}">${esc(c.label)}</th>`).join('')}</tr>`;
  const tr = i => `<tr><td>${i.img ? `<img src="${esc(base + i.img.sm)}" alt="" loading="lazy">` : ''}</td><td><button class="link" data-go="${esc(i.id)}">${esc(titleOf(i)).slice(0, 110)}</button>${i.cells._sub ? `<small>${esc(i.cells._sub)}</small>` : ''}</td>${cols.map(c => `<td class="${c.num ? 'n' : ''}">${esc(i.cells[c.key] ?? '')}</td>`).join('')}</tr>`;
  const h = [`<h2>${esc(L.title || 'List')}</h2>${L.note ? `<p class="sub">${esc(L.note)}</p>` : ''}<label class="lsort">Order <select>${opts.map(([k, l]) => `<option value="${k}"${k === sortKey ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`];
  if (sortKey === 'group') {
    for (const g of D.groups || []) { const its = (g.items || []).map(id => rows.find(r => r.id === id)).filter(Boolean); if (!its.length) continue; h.push(`<h3>${esc(g.title)} (${its.length})</h3>${g.note ? `<p class="same">${esc(g.note)}</p>` : ''}${toneList(g)}<table class="ltable">${head}${its.map(tr).join('')}</table>`); }
  } else h.push(`<table class="ltable">${head}${[...rows].sort(by(sortKey)).map(tr).join('')}</table>`);
  s.querySelector('.body').innerHTML = h.join('');
  s.querySelector('select').onchange = e => { renderList(e.target.value); s.scrollTop = 0; };
  s.querySelectorAll('[data-go]').forEach(el => el.onclick = () => { const t = find(el.dataset.go); if (t) { s.hidden = true; $('#m-list').classList.remove('on'); openItem(t); } });
  s.querySelectorAll('button.tone[data-hz]').forEach(b => b.onclick = () => toggleTone(+b.dataset.hz)); syncTones();
}
// Filter: chips per facet (D.filters: [{key, label, options: [{v, label}]}]; an item's
// facets: {key: [values]}). OR within a facet, AND across facets. Items that do not
// match fade almost out and cannot be picked; the list shows only matches.
const fsel = {};
function applyFilter() {
  const on = Object.entries(fsel).filter(([, set]) => set.size);
  flt = on.length ? new Set(D.items.filter(i => i.facets && on.every(([k, set]) => (i.facets[k] || []).some(v => set.has(String(v))))).map(i => i.id)) : null;
  const n = flt ? flt.size : D.items.filter(i => i.facets).length;
  const bt = $('#m-filter'); bt.classList.toggle('active', !!flt); bt.dataset.n = flt ? n : '';
  if (selected && flt && !flt.has(selected.item.id)) closePanel();
  if (!$('#list').hidden) renderList($('#list select')?.value || 'group');
  dirty = true; renderFilter();
}
function renderFilter() {
  const box = $('#filter'); if (box.hidden) return;
  const all = D.items.filter(i => i.facets);
  // how many would match if this value were toggled on, given the other facets
  const countWith = (k, v) => all.filter(i => Object.entries(fsel).every(([k2, set]) => k2 === k || !set.size || (i.facets[k2] || []).some(x => set.has(String(x)))) && (i.facets[k] || []).map(String).includes(v)).length;
  const n = flt ? flt.size : all.length;
  const h = [`<div class="fhead"><span class="fcount">${n} of ${all.length} shown</span>${flt ? '<button class="fclear">Clear all</button>' : ''}</div>`];
  for (const f of D.filters) {
    h.push(`<h4>${esc(f.label)}</h4><div class="chips">${f.options.map(o => { const v = String(o.v), c = countWith(f.key, v), on = fsel[f.key]?.has(v); return `<button class="chip" data-k="${esc(f.key)}" data-v="${esc(v)}" aria-pressed="${!!on}"${!c && !on ? ' disabled' : ''}>${esc(o.label)}<small>${c}</small></button>`; }).join('')}</div>`);
  }
  box.innerHTML = '<button class="fx" aria-label="Close">×</button>' + h.join('');
  box.querySelector('.fx').onclick = () => filterBox(false);
  box.querySelectorAll('.chip').forEach(b => b.onclick = () => { const set = (fsel[b.dataset.k] ??= new Set()); if (set.has(b.dataset.v)) set.delete(b.dataset.v); else set.add(b.dataset.v); applyFilter(); });
  box.querySelector('.fclear')?.addEventListener('click', () => { for (const k in fsel) fsel[k].clear(); applyFilter(); });
}
function filterBox(open) {
  const box = $('#filter'); if (!D.filters?.length || box.hidden === !open) return; box.hidden = !open;
  if (open) closeLeft('#filter'); $('#m-filter').classList.toggle('on', open); $('#m-filter').setAttribute('aria-expanded', String(open)); renderFilter();
}
if (D.filters?.length) {
  $('#m-filter').hidden = false;
  $('#m-filter').onclick = () => filterBox($('#filter').hidden);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#filter').hidden) { $('#filter').hidden = true; $('#m-filter').classList.remove('on'); $('#m-filter').setAttribute('aria-expanded', 'false'); } });
}
$('#m-list').onclick = () => {
  const s = $('#list'); if (!s.hidden) { s.hidden = true; $('#m-list').classList.remove('on'); return; }
  closeLeft('#list'); renderList('group'); s.hidden = false; s.scrollTop = 0; closePanel(); $('#sources').hidden = true; $('#m-sources').classList.remove('on'); $('#m-list').classList.add('on');
};
$('#list .close').onclick = () => { $('#list').hidden = true; $('#m-list').classList.remove('on'); };
$('#sources .close').onclick = () => { $('#sources').hidden = true; $('#m-sources').classList.remove('on'); };

// =====================================================================================
// Story editor
// =====================================================================================
let editorSync = null, unsaved = false;
const brief = await J(base + 'brief.json', { cache: 'no-store' });
const BQ = { special: 'What is special', works: 'Works that matter most', audience: 'Who it is for', remember: 'What people should remember', careful: 'To leave out or be careful about' };
const briefHtml = () => brief ? `<details class="brief" open><summary>The brief for this story</summary>${Object.entries(BQ).filter(([k]) => brief[k]?.length).map(([k, l]) => `<h3>${l}</h3>${Array.isArray(brief[k]) ? `<ul>${brief[k].map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(brief[k])}</p>`}`).join('')}</details>` : ``;
function describeTarget(t) { if (!t || t.all) return 'the whole surface'; if (t.item) return (byId.get(t.item)?.item.title || t.item) + (t.sub ? ' (detail)' : ''); if (t.items) return `${t.items.length} items`; if (t.zone) return (zones[t.zone]?.title || t.zone) + (t.rel ? ' (part)' : ''); if (t.geo) return 'the map'; if (t.tag) return `items tagged ${t.tag}`; return 'a view'; }
function currentViewTarget() {
  const ins = insets(); const [x0, y0] = toWorld(ins.l, ins.t), [x1, y1] = toWorld(vw - ins.r, vh - ins.b); const r = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }; const cxw = r.x + r.w / 2, cyw = r.y + r.h / 2;
  const z = Object.entries(zones).find(([, z]) => cxw >= z.x && cxw <= z.x + z.w && cyw >= z.y && cyw <= z.y + z.h);
  return z ? { zone: z[0], rel: [(r.x - z[1].x) / z[1].w, (r.y - z[1].y) / z[1].h, r.w / z[1].w, r.h / z[1].h].map(n => +n.toFixed(4)) } : { rect: [r.x, r.y, r.w, r.h].map(Math.round) };
}
function openEditor() {
  closeLeft('#editor'); const ed = $('#editor'); ed.hidden = false; closePanel(); if (cur < 0 && story.steps.length) cur = 0; if (story.steps.length) setMode('story');
  const body = ed.querySelector('.body'); let dragFrom = -1;
  const render = () => {
    const s = story.steps[cur];
    body.innerHTML = `<h2>Edit the story</h2>${briefHtml()}<p class="sub">Drag steps to reorder them. Move the view, then frame it for the selected step.</p>
      <div class="tools"><button data-a="add">Add a step here</button><button data-a="save" ${unsaved ? 'class="on"' : ''}>Save</button></div><div class="status"></div>
      ${story.steps.length ? '' : '<div class="empty">This person has no story yet. Find a view you want to start from and add a step.</div>'}
      <ol>${story.steps.map((st, i) => `<li draggable="true" data-i="${i}" class="${i === cur ? 'sel' : ''}"><span class="n">${i + 1}</span><span>${esc((st.title || st.text || 'No text yet').replace(/<[^>]+>/g, '').slice(0, 90))}<br><span class="ch">${esc(st.chapter || '')}</span></span>
        ${i === cur ? `<div style="grid-column:1/-1"><label>Chapter<input type="text" data-f="chapter" value="${esc(st.chapter || '')}"></label><label>What is on screen<input type="text" data-f="title" value="${esc(st.title || '')}"></label><label>Text<textarea data-f="text">${esc(st.text || '')}</textarea></label>
        <label>Framed on ${esc(describeTarget(st.target))}${st.lit ? '. Other things are dimmed.' : ''}</label>
        <div class="tools"><button data-a="frame">Frame the current view</button>${selected ? '<button data-a="frameItem">Frame the open item</button>' : ''}<button data-a="lens">${st.lens ? 'Remove the magnifier' : 'Magnifier on the centre of the view'}</button><button data-a="light">${st.lit ? 'Stop dimming' : 'Dim everything out of view'}</button><button data-a="del">Delete step</button></div></div>` : ''}</li>`).join('')}</ol>`;
    body.querySelectorAll('ol li').forEach(li => {
      const i = +li.dataset.i;
      li.onclick = e => { if (e.target.closest('input,textarea,button')) return; if (i !== cur) { setMode('story', i); } };
      li.ondragstart = e => { if (e.target.closest?.('input,textarea')) { e.preventDefault(); return; } dragFrom = i; e.dataTransfer.effectAllowed = 'move'; };
      li.ondragover = e => { e.preventDefault(); li.classList.add('over'); }; li.ondragleave = () => li.classList.remove('over');
      li.ondrop = e => { e.preventDefault(); if (dragFrom < 0 || dragFrom === i) return; const [m] = story.steps.splice(dragFrom, 1); story.steps.splice(i, 0, m); cur = i; touch(); renderChapters(); go(cur); };
    });
    body.querySelectorAll('[data-f]').forEach(el => el.oninput = () => { story.steps[cur][el.dataset.f] = el.value; unsaved = true; body.querySelector('[data-a=save]').classList.add('on'); if (el.dataset.f === 'text' || el.dataset.f === 'title') { const st = story.steps[cur]; $('#caption .text').innerHTML = (st.title ? `<strong class="st">${rich(st.title)}</strong>` : '') + rich(st.text || ''); } else { renderChapters(); markChapters(); } });
    body.querySelectorAll('[data-a]').forEach(bn => bn.onclick = async () => {
      const a = bn.dataset.a, st = story.steps[cur];
      if (a === 'add') { story.steps.splice(cur + 1, 0, { chapter: st?.chapter || '', text: '', target: currentViewTarget() }); cur = cur + 1; touch(); renderChapters(); setMode('story', cur); }
      if (a === 'frame') { st.target = currentViewTarget(); touch(); render(); }
      if (a === 'frameItem' && selected) { st.target = { item: selected.id }; touch(); go(cur); }
      if (a === 'lens') { if (st.lens) delete st.lens; else { const o = st.target?.item && byId.get(st.target.item); if (o) { const ins = insets(); const [wx, wy] = toWorld((ins.l + vw - ins.r) / 2, (ins.t + vh - ins.b) / 2); st.lens = { at: [+clamp((wx - o.T.x) / o.T.w, 0, 1).toFixed(3), +clamp((wy - o.T.y) / o.T.h, 0, 1).toFixed(3)], mag: 3 }; } else { body.querySelector('.status').textContent = 'Frame one item first; the magnifier needs a single picture.'; return; } } touch(); go(cur); }
      if (a === 'light') { if (st.lit) delete st.lit; else { const v = viewRect(); st.lit = { items: objs.filter(o => o.live && !o.noPick && o.T.x >= v.x && o.T.x + o.T.w <= v.x + v.w && o.T.y >= v.y && o.T.y + o.T.h <= v.y + v.h).map(o => o.id) }; } touch(); setLit(st.lit); render(); }
      if (a === 'del') { story.steps.splice(cur, 1); cur = Math.min(cur, story.steps.length - 1); touch(); renderChapters(); if (story.steps.length) go(cur); else { setMode('all'); render(); } }
      if (a === 'save') { const r = await fetch(`api/story/${slug}`, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(story) }).catch(() => null); const st2 = body.querySelector('.status'); if (r?.ok) { unsaved = false; render(); body.querySelector('.status').textContent = 'Saved. The previous version is kept in story-history.'; } else st2.textContent = 'Could not save. Is the page running from server.mjs?'; }
    });
  };
  const touch = () => { unsaved = true; };
  editorSync = render; render();
}
$('#m-edit').onclick = () => { const ed = $('#editor'); if (ed.hidden) openEditor(); else { ed.hidden = true; editorSync = null; } $('#m-edit').classList.toggle('on', !ed.hidden); if (mode === 'story' && cur >= 0) frameStep(cur, 600); };
$('#editor .close').onclick = () => $('#m-edit').onclick();
addEventListener('beforeunload', e => { if (unsaved) { e.preventDefault(); e.returnValue = ''; } });

// =====================================================================================
// Start: everything unfolds from the middle. The story waits until it is asked for.
// =====================================================================================
relayout({ bloom: true });
resize();
Object.assign(cam, fit(WORLD, 0.96, { l: 24, r: 24, t: 74, b: 60 }));
renderChapters(); markArrange();
if (!story.steps.length) $('#m-story span').textContent = 'Start a story';
else $('#resume button').textContent = `Play the story`;
requestAnimationFrame(frame);
// follow the site's light/dark switch: re-read the colours, repaint the land, and lay the text out again
// (its colours are set at layout), without moving the camera
let darkNow = document.documentElement.classList.contains('dark');
new MutationObserver(() => {
  const d = document.documentElement.classList.contains('dark'); if (d === darkNow) return; darkNow = d;
  readTheme(); glColours(); if (landCanvas) { paintLand(); if (mapTex) { gl.deleteTexture(mapTex); mapTex = null; } }
  relayout({ instant: true }); dirty = true;
}).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
const startAt = +(location.hash.match(/^#s(\d+)/)?.[1] || 0) - 1;
setMode('all');
if (openRaw) setTimeout(() => rawBox(true), 400);      // after start-up, which sets the mode (and so closes it)
if (startAt >= 0 && story.steps.length) setTimeout(() => setMode('story', clamp(startAt, 0, story.steps.length - 1)), 1600);
else setTimeout(showHint, 2400);
window.PP = { perf, cam, objs, byId, go, flyTo, resolve, setMode, openItem, setArrange, find, get zones() { return zones; }, get texts() { return texts; }, setFocus: o => { focusO = o; selected = o; dirty = true; }, get WORLD() { return WORLD; }, story: () => story, state: () => ({ mode, cur, anim: !!anim, trans: !!trans, arrange: arrange.plates, queue: queue.length, uploads: uploads.length, active }) };
