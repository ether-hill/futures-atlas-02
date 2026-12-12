// The raw map: every image a story's search measured, one tile each, laid out by
// source and collection, and marked by what became of it. Built by the story's own
// build_raw.py into people/<slug>/raw/. Canvas 2D: one drawImage per visible tile,
// a flat colour per tile once tiles are too small to read.
const slug = (s => s[0] === 'story-maps' ? s[1] : s[0])(location.pathname.split('/').filter(Boolean));
const base = `people/${slug}/raw/`;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// colours from style.css's variables, which flip under html.dark (the site nav sets it)
let INK, MUTED, ACCENT, BG;
const readTheme = () => { const cs = getComputedStyle(document.documentElement), v = (n, d) => cs.getPropertyValue(n).trim() || d; INK = v('--ink', '#17191b'); MUTED = v('--muted', '#6f7377'); ACCENT = v('--accent', '#1f6f5c'); BG = v('--bg', '#f1f1ee'); };
readTheme();
const FONT = '"Hanken Grotesk", system-ui, sans-serif';

const R = await fetch(base + 'raw.json').then(r => r.ok ? r.json() : null).catch(() => null);
if (!R) { document.body.innerHTML = '<p style="padding:120px 40px">No raw map for this story yet.</p>'; throw new Error('no raw map'); }
const P = await fetch(`people/${slug}/dossier.json`).then(r => r.json()).catch(() => null);
const name = P?.person?.name || slug;
document.title = `${name}: everything analysed`; $('#who').textContent = `${name}: everything analysed`; $('#to-map').href = slug;

const T = R.tile, CELL = T + 4;
const sheets = Array.from({ length: R.sheets }, (_, i) => { const im = new Image(); im.onload = () => { dirty = true; }; im.src = `${base}sheet-${i}.jpg`; return im; });
const details = [];   // per sheet, loaded on first need
const detail = (t) => { const s = t[3]; if (!details[s]) { details[s] = 'loading'; fetch(`${base}detail-${s}.json`).then(r => r.json()).then(d => { details[s] = d; dirty = true; if (tipFor) showTip(tipFor, lastMouse); }); } return Array.isArray(details[s]) ? details[s][t[5] * R.per + t[4]] : null; };

// ---- layout: a column per source, a block per collection, tiles in status order
const SRC = ['s', 'i', 'c'], COLS = 96, GAP = 30 * CELL;
const blocks = [], heads = [], items = [];
let x0 = 0, worldH = 0;
for (const s of SRC) {
  const mine = R.tiles.filter(t => t[0] === s); if (!mine.length) continue;
  let y = 0;
  const onMap = mine.filter(t => t[2] === 0).length;
  heads.push({ x: x0, y, size: 7 * CELL, weight: 700, t: R.sources[s] });
  heads.push({ x: x0, y: y + 8.6 * CELL, size: 2.4 * CELL, weight: 400, color: 'muted', t: `${mine.length.toLocaleString('en-GB')} looked at · ${onMap.toLocaleString('en-GB')} on the map` });
  y += 13 * CELL;
  const doms = [...new Set(mine.map(t => t[1]))];
  for (const d of doms) {
    const its = mine.filter(t => t[1] === d);
    heads.push({ x: x0, y, size: 3.4 * CELL, weight: 700, t: R.domains[d] || d });
    heads.push({ x: x0, y: y + 4.4 * CELL, size: 1.8 * CELL, weight: 400, color: 'muted', t: `${its.length.toLocaleString('en-GB')} · ${its.filter(t => t[2] === 0).length} on the map · ${its.filter(t => t[2] === 4).length.toLocaleString('en-GB')} did not pass the symmetry test` });
    y += 6.6 * CELL;
    const b = { x: x0, y, n: its.length };
    its.forEach((t, i) => { items.push({ t, x: x0 + (i % COLS) * CELL, y: y + Math.floor(i / COLS) * CELL }); });
    y += Math.ceil(its.length / COLS) * CELL + 5 * CELL; b.h = y - b.y; blocks.push(b);
  }
  worldH = Math.max(worldH, y); x0 += COLS * CELL + GAP;
}
const at = new Map(items.map(i => [`${i.x},${i.y}`, i]));
const WORLD = { x: -4 * CELL, y: -4 * CELL, w: x0 - GAP + 8 * CELL, h: worldH + 8 * CELL };

// ---- the key: counts per status, and chips that pick out one status
const totals = R.tiles.reduce((a, t) => (a[t[2]]++, a), [0, 0, 0, 0, 0]);
$('#rawkey .lead').textContent = `${R.total.toLocaleString('en-GB')} images were measured by the program. ${totals[0].toLocaleString('en-GB')} are on the map. Each tile is one image, in the order: on the map, kept, rejected, not yet reviewed, did not pass.`;
$('#rawkey .small').textContent = R.leftOut ? `${R.leftOut} more Commons photos were measured but are not shown: their licence does not allow a copy.` : '';
const STYLE = () => [{ c: ACCENT, w: 3 }, { c: INK, w: 2 }, null, null, null];
let only = null;
$('#rawkey .chips').innerHTML = R.status.map((s, i) => `<button type="button" data-s="${i}" aria-pressed="false"><i class="sw s${i}"></i>${esc(s)} <span>${totals[i].toLocaleString('en-GB')}</span></button>`).join('');
$('#rawkey .chips').querySelectorAll('button').forEach(b => b.onclick = () => { const s = +b.dataset.s; only = only === s ? null : s; $('#rawkey .chips').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', +x.dataset.s === only)); dirty = true; });

// ---- camera
const ov = $('#ov'), ctx = ov.getContext('2d');
let vw, vh, dpr, dirty = true; const cam = { x: 0, y: 0, k: 1 }; let KMIN = 0.01; const KMAX = 3;
function resize() { vw = innerWidth; vh = innerHeight; dpr = Math.min(devicePixelRatio || 1, 2); ov.width = vw * dpr; ov.height = vh * dpr; KMIN = Math.min(vw / WORLD.w, vh / WORLD.h) * 0.6; dirty = true; }
// start under the key, not behind it
function fit() {
  // clear of the key above and the rail on the left (on a phone the rail is a strip, and the key sits under it)
  const top = Math.round($('#rawkey').getBoundingClientRect().bottom + 24); const rr = $('#rail')?.getBoundingClientRect(); const left = rr && rr.height > rr.width ? Math.round(rr.right) : 0;
  cam.k = Math.min((vw - left) / WORLD.w, (vh - top) / WORLD.h) * 0.96; cam.x = WORLD.x + WORLD.w / 2 - left / 2 / cam.k; cam.y = WORLD.y + WORLD.h / 2 - top / 2 / cam.k; dirty = true;
}
addEventListener('resize', () => { resize(); });
resize(); fit();
const toWorld = (sx, sy) => [cam.x + (sx - vw / 2) / cam.k, cam.y + (sy - vh / 2) / cam.k];

// ---- drawing
function draw() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = BG; ctx.fillRect(0, 0, vw, vh);
  const k = cam.k; ctx.setTransform(k * dpr, 0, 0, k * dpr, (vw / 2 - cam.x * k) * dpr, (vh / 2 - cam.y * k) * dpr);
  const v = { x: cam.x - vw / 2 / k, y: cam.y - vh / 2 / k, w: vw / k, h: vh / k };
  const small = T * k < 7;
  ctx.imageSmoothingQuality = 'medium';
  for (const it of items) {
    if (it.x > v.x + v.w || it.x + T < v.x || it.y > v.y + v.h || it.y + T < v.y) continue;
    const st = it.t[2], dim = only != null ? (st === only ? 1 : 0.12) : st === 4 ? 0.4 : 1;
    ctx.globalAlpha = dim;
    const im = sheets[it.t[3]];
    if (small || !im.complete || !im.naturalWidth) { ctx.fillStyle = it.t[6]; ctx.fillRect(it.x, it.y, T, T); }
    else ctx.drawImage(im, it.t[4] * T, it.t[5] * T, T, T, it.x, it.y, T, T);
    const s = STYLE()[st];
    if (s && dim > 0.5) { ctx.globalAlpha = 1; ctx.strokeStyle = s.c; ctx.lineWidth = Math.max(s.w, (s.w * 0.7) / k); ctx.strokeRect(it.x - 1, it.y - 1, T + 2, T + 2); }
  }
  ctx.globalAlpha = 1; ctx.textBaseline = 'top';
  for (const h of heads) { if (h.size * k < 4) continue; ctx.font = `${h.weight} ${h.size}px ${FONT}`; ctx.fillStyle = h.color === 'muted' ? MUTED : INK; ctx.fillText(h.t, h.x, h.y); }
  if (hover) { ctx.strokeStyle = ACCENT; ctx.lineWidth = Math.max(3, 2 / k); ctx.strokeRect(hover.x - 3, hover.y - 3, T + 6, T + 6); }
}
function frame() { if (zt) { const [wx, wy] = toWorld(zt.sx, zt.sy); cam.k += (zt.k - cam.k) * 0.35; cam.x = wx - (zt.sx - vw / 2) / cam.k; cam.y = wy - (zt.sy - vh / 2) / cam.k; if (Math.abs(zt.k - cam.k) < zt.k * 0.002) zt = null; dirty = true; } if (dirty) { dirty = false; draw(); } requestAnimationFrame(frame); }
let zt = null; requestAnimationFrame(frame);

// ---- interaction: drag to pan, wheel or pinch to zoom, hover to read, click to open
function itemAt(sx, sy) { const [x, y] = toWorld(sx, sy); for (const b of blocks) if (x >= b.x && x <= b.x + COLS * CELL && y >= b.y && y <= b.y + b.h) { const c = Math.floor((x - b.x) / CELL), r = Math.floor((y - b.y) / CELL); const it = at.get(`${b.x + c * CELL},${b.y + r * CELL}`); return it && x - it.x <= T && y - it.y <= T ? it : null; } return null; }
const pts = new Map(); let down = null, pinch = null, hover = null, tipFor = null, lastMouse = null;
ov.addEventListener('pointerdown', e => { ov.setPointerCapture(e.pointerId); pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); zt = null; if (pts.size === 1) down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, moved: 0 }; if (pts.size === 2) { const [a, b] = [...pts.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; down = null; } });
ov.addEventListener('pointermove', e => {
  lastMouse = { x: e.clientX, y: e.clientY };
  if (!pts.has(e.pointerId)) { const h = itemAt(e.clientX, e.clientY); if (h !== hover) { hover = h; dirty = true; ov.classList.toggle('hit', !!h); } if (h) showTip(h, lastMouse); else hideTip(); return; }
  pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pts.size === 1 && down) { const dx = e.clientX - down.lx, dy = e.clientY - down.ly; down.moved += Math.abs(dx) + Math.abs(dy); if (down.moved > 5) { ov.classList.add('drag'); hideTip(); } cam.x -= dx / cam.k; cam.y -= dy / cam.k; down.lx = e.clientX; down.ly = e.clientY; dirty = true; }
  else if (pts.size === 2 && pinch) { const [a, b] = [...pts.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; const [wx, wy] = toWorld(pinch.mx, pinch.my); cam.k = clamp(cam.k * d / pinch.d, KMIN, KMAX); cam.x = wx - (mx - vw / 2) / cam.k; cam.y = wy - (my - vh / 2) / cam.k; pinch = { d, mx, my }; dirty = true; }
});
const end = e => { if (!pts.has(e.pointerId)) return; pts.delete(e.pointerId); ov.classList.remove('drag'); if (down && pts.size === 0 && down.moved < 6) { const h = itemAt(e.clientX, e.clientY); if (h) openPanel(h); else $('#panel').hidden = true; } if (pts.size < 2) pinch = null; if (pts.size === 0) down = null; };
ov.addEventListener('pointerup', end); ov.addEventListener('pointercancel', end);
ov.addEventListener('pointerleave', () => { hover = null; hideTip(); dirty = true; });
ov.addEventListener('wheel', e => { e.preventDefault(); const f = Math.exp(-e.deltaY * (e.deltaMode === 1 ? 32 : 1) * (e.ctrlKey ? 0.011 : 0.0017)); zt = { k: clamp((zt ? zt.k : cam.k) * f, KMIN, KMAX), sx: e.clientX, sy: e.clientY }; dirty = true; }, { passive: false });
$('#recentre-top').onclick = fit;
addEventListener('keydown', e => { if (e.key === '0') fit(); if (e.key === 'Escape') $('#panel').hidden = true; });

const tip = $('#rawtip');
function showTip(it, m) {
  tipFor = it; const d = detail(it.t);
  tip.innerHTML = `<strong>${esc(d ? d[0] : 'Loading…')}</strong><span>${esc(R.status[it.t[2]])}</span>${d ? `<span>Program read: ${esc(d[4])}${d[5] ? `, ${d[5]} ring${d[5] === 1 ? '' : 's'}` : ''}, symmetry ${d[6]}</span>` : ''}`;
  tip.hidden = false; const r = tip.getBoundingClientRect();
  tip.style.left = Math.min(m.x + 16, vw - r.width - 10) + 'px'; tip.style.top = Math.min(m.y + 16, vh - r.height - 10) + 'px';
}
function hideTip() { tipFor = null; tip.hidden = true; }
async function openPanel(it) {
  hideTip(); let d = detail(it.t);
  if (!d) { await new Promise(r => { const w = () => (Array.isArray(details[it.t[3]]) ? r() : setTimeout(w, 50)); w(); }); d = detail(it.t); }
  const [title, link, image, credit, reading, rings, sym] = d;
  const p = $('#panel'); p.querySelector('.body').innerHTML = `
    <p class="kind">${esc(R.status[it.t[2]])}</p>
    <figure><img src="${esc(image)}" alt="" referrerpolicy="no-referrer" style="width:100%;max-height:58vh;object-fit:contain;background:var(--card);border:1px solid var(--line)"><figcaption>${esc(credit)}</figcaption></figure>
    <h2>${esc(title)}</h2>
    <table class="facts"><tr><th>Source</th><td>${esc(R.sources[it.t[0]])}</td></tr><tr><th>Collection</th><td>${esc(R.domains[it.t[1]] || '')}</td></tr><tr><th>Program read</th><td>${esc(reading)}${rings ? `, ${rings} ring${rings === 1 ? '' : 's'}` : ''}; symmetry ${sym}</td></tr></table>
    <p><a href="${esc(link)}" target="_blank" rel="noopener">Open at the source ↗</a></p>`;
  p.hidden = false;
}
$('#panel .close').onclick = () => { $('#panel').hidden = true; };

// follow the site's light/dark switch
new MutationObserver(() => { readTheme(); dirty = true; }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
