#!/usr/bin/env node
/**
 * Captures the user manual's screenshots from the live Advanced studio on the
 * dev server (localhost:3000, signed in with the first EDITOR_USERS account):
 * every panel folder on its own, the whole studio, and the six looks. Writes
 * WebP to public/physarium/manual/. Then update src/data/physarium/manual-shots.ts
 * (sizes in CSS px; folder shots are 2x).
 *
 *   node scripts/physarium-manual-shots.mjs
 */
import { chromium } from 'playwright';
import { readFileSync, mkdirSync, readdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
const env = readFileSync('.env.local', 'utf8');
const pw = ((env.match(/^EDITOR_USERS="?([^"\n]*)"?/m) || [])[1] || '').split(',')[0].split(':')[1];
const RAW = `${tmpdir()}/physarium-manual-shots/`; mkdirSync(RAW, { recursive: true });
const panelSrc = readFileSync('src/data/physarium/manual-controls.ts', 'utf8');
const PANEL = JSON.parse(panelSrc.slice(panelSrc.indexOf('= {') + 2, panelSrc.lastIndexOf('}') + 1));
const slug = (f) => f.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 2, colorScheme: 'dark' });
await ctx.request.post('http://localhost:3000/api/admin/login', { form: { password: pw, next: '/physarium' }, maxRedirects: 0 });
await ctx.addCookies([{ name: 'fa_consent', value: 'denied', url: 'http://localhost:3000' }]);
const page = await ctx.newPage(); const logs = []; page.on('pageerror', (e) => logs.push(e.message));
await page.goto('http://localhost:3000/physarium/studio#neon-colonies', { waitUntil: 'load', timeout: 120000 });
await page.waitForSelector('.lil-gui .controller'); await page.waitForTimeout(8000);
// hide the cookie banner if any
await page.addStyleTag({ content: '[class*="consent"],[aria-label*="cookie" i],nextjs-portal{display:none!important}' });
await page.screenshot({ path: RAW + 'studio.png' });
// the six looks: one canvas crop each
for (const look of ['glow', 'relief', 'microscope', 'volume', 'classic', 'ramp']) {
  // microscope shines light through the background, so it needs a light one
  await page.evaluate((look) => window.__physarium.set(look === 'microscope' ? { look, bg: '#dfe4e6' } : { look, bg: '#000000' }), look);
  await page.waitForTimeout(700);
  await page.locator('canvas#gl').screenshot({ path: RAW + `look-${look}.png` });
}
await page.evaluate(() => window.__physarium.set({ look: 'glow' }));
// one folder at a time: open it and its parents, close every other one
const terrainBox = () => page.evaluate(() => { const c = [...document.querySelectorAll('.lil-gui .controller')].find((c) => c.querySelector('.name')?.textContent.trim() === 'terrain on'); c.querySelector('input').click(); });
for (const folder of Object.keys(PANEL)) {
  if (folder === 'Terrain') { await terrainBox(); await page.waitForTimeout(1500); }
  const ok = await page.evaluate((title) => {
    const all = [...document.querySelectorAll('.lil-gui.lil-gui')].filter((g) => g.querySelector(':scope > .title'));
    const target = all.find((g) => g.querySelector(':scope > .title').textContent.trim() === title);
    if (!target) return false;
    const keep = new Set(); for (let n = target; n; n = n.parentElement?.closest('.lil-gui')) keep.add(n);
    for (const g of all) {
      const open = keep.has(g);
      if (open === g.classList.contains('closed')) g.querySelector(':scope > .title').click();
    }
    target.scrollIntoView({ block: 'center' });
    target.setAttribute('data-shot', '1');
    return true;
  }, folder);
  if (!ok) { logs.push('no folder ' + folder); continue; }
  await page.waitForTimeout(350);
  const el = page.locator('[data-shot="1"]');
  if (await el.isVisible()) await el.screenshot({ path: RAW + `folder-${slug(folder)}.png` });
  else logs.push('hidden ' + folder);
  if (folder === '3D view') { await terrainBox(); await page.waitForTimeout(500); }
  await page.evaluate(() => document.querySelector('[data-shot]')?.removeAttribute('data-shot'));
}
await browser.close();

// to WebP at low priority on two threads (heavy jobs stay at half the machine), and the sizes file
const OUT = 'public/physarium/manual/'; mkdirSync(OUT, { recursive: true });
const FF = 'node_modules/ffmpeg-static/ffmpeg';
for (const f of readdirSync(RAW).filter((x) => x.endsWith('.png'))) {
  const name = f.replace(/^folder-/, '').replace(/\.png$/, '');
  const vf = f.startsWith('look-') ? ['-vf', 'crop=min(iw\\,ih)-240:min(iw\\,ih)-240,scale=480:480:flags=lanczos'] : f === 'studio.png' ? ['-vf', 'scale=1600:-1:flags=lanczos'] : [];
  execFileSync('nice', ['-n', '19', FF, '-v', 'error', '-y', '-threads', '2', '-i', RAW + f, ...vf, '-c:v', 'libwebp', '-quality', '82', OUT + name + '.webp']);
}
console.log(logs.join('\n') || 'no errors');
