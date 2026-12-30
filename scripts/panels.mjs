/** Photographs several parts of one page in one go. node scripts/panels.mjs <prefix> <path|home> <w>x<h> <wait ms> <selector> ... [--still] */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
const still = process.argv.includes('--still');
const [prefix, path, size, wait, ...sels] = process.argv.slice(2).filter((a) => a !== '--still');
const [width, height] = size.split('x').map(Number);
const base = process.env.BASE ?? 'http://127.0.0.1:4321';
mkdirSync('shots', { recursive: true });
const b = await chromium.launch();
const errs = new Set();
await Promise.all(sels.map(async (sel, i) => {
  const pg = await b.newPage({ viewport: { width, height }, reducedMotion: still ? 'reduce' : 'no-preference' });
  pg.on('pageerror', (e) => errs.add(e.message)); pg.on('console', (m) => m.type() === 'error' && errs.add(m.text().slice(0, 200)));
  await pg.goto(`${base}/${path.replace(/^\/|^home$/, '')}`, { waitUntil: 'load' });
  await pg.locator(sel).first().evaluate((e) => e.scrollIntoView({ behavior: 'instant', block: 'start' }));
  await pg.waitForTimeout(Number(wait));
  await pg.screenshot({ path: `shots/${prefix}-${i}.png` });
  await pg.close();
}));
if (errs.size) console.log([...errs].join('\n'));
await b.close();
