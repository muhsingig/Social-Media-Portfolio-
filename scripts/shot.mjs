/** Look at the running site. Usage: node scripts/shot.mjs <name> <path, or home> <w>x<h> [ms,ms,...] [--full] [--still] [--at=<css selector>] */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
const [name, path, size, times = '0'] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const flag = (n) => process.argv.find((a) => a.startsWith(`--${n}`));
const [width, height] = size.split('x').map(Number);
const base = process.env.BASE ?? 'http://localhost:4321';
mkdirSync('shots', { recursive: true });
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: width < 800, reducedMotion: flag('still') ? 'reduce' : 'no-preference' });
pg.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log('console:', m.text().slice(0, 300)));
pg.on('pageerror', (e) => console.log('error:', e.message));
pg.on('response', (r) => r.status() >= 400 && console.log(r.status(), r.url()));
await pg.goto(`${base}/${path.replace(/^\/|^home$/, '')}`, { waitUntil: 'load' });
const at = flag('at')?.slice(5);
if (at) await pg.locator(at).first().evaluate((e) => e.scrollIntoView({ behavior: 'instant', block: 'start' }));
if (flag('full')) { const h = await pg.evaluate(() => document.documentElement.scrollHeight); for (let y = 0; y < h; y += height * 0.6) { await pg.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y); await pg.waitForTimeout(60); } await pg.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); }
const t0 = Date.now();
for (const t of times.split(',').map(Number)) { await pg.waitForTimeout(Math.max(0, t - (Date.now() - t0))); await pg.screenshot({ path: `shots/${name}${times.includes(',') ? `-${t}` : ''}.png`, fullPage: Boolean(flag('full')) }); }
console.log('width overflow', await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth));
await b.close();
