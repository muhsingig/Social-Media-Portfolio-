/** Uses each interactive part and photographs what happens. BASE=... node scripts/act.mjs <w>x<h> <prefix> [scene…] [--still] */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
const args = process.argv.slice(2); const calm = args.includes('--still');
const [size, prefix, ...want] = args.filter((a) => !a.startsWith('--'));
const [width, height] = size.split('x').map(Number);
const base = process.env.BASE ?? 'http://127.0.0.1:4321';
mkdirSync('shots', { recursive: true });
const at = async (p, sel) => { await p.evaluate((s) => { document.documentElement.style.scrollBehavior = 'auto'; document.querySelector(s).scrollIntoView({ block: 'start' }); }, sel); await p.waitForTimeout(250); };
const scenes = {
  tap: async (p) => { await p.waitForTimeout(5600); const f = p.locator('.hero button').nth(2); await f.click({ force: true }); await p.waitForTimeout(2600); },
  six: async (p) => { await at(p, '#six-ways'); await p.getByRole('button', { name: 'Happy Monday' }).click(); await at(p, '.ways'); await p.waitForTimeout(calm ? 9000 : 21000); },
  room1: async (p) => { await at(p, '#reply-room'); await p.locator('.case.now [data-choice]').nth(3).click(); await p.waitForTimeout(500); },
  room2: async (p) => { await at(p, '#reply-room'); await p.locator('.case.now [data-choice]').nth(3).click(); await p.locator('.case.now [data-next]').click(); await p.waitForTimeout(700); await p.locator('.case.now [data-choice]').nth(1).click(); await at(p, '.case.now .choices'); await p.waitForTimeout(3500); },
  news: async (p) => { await at(p, '#reply-room'); for (let i = 0; i < 4; i++) { await p.locator('.case.now [data-choice]').nth(3).click(); await p.locator('.case.now [data-next]').click(); await p.waitForTimeout(150); } await p.locator('.case.now [data-choice]').nth(2).click(); await p.waitForTimeout(700); },
  purpose: async (p) => { await at(p, '#wall'); await p.locator('[data-sort="purpose"]').click(); await at(p, '[data-field]'); await p.waitForTimeout(900); },
  planned: async (p) => { await at(p, '#wall'); await p.locator('[data-sort="planned"]').click(); await at(p, '[data-field]'); await p.waitForTimeout(900); },
  held: async (p) => { await at(p, '#wall'); await p.locator('[data-open="7"]').click(); await p.waitForTimeout(500); },
  cafe: (p) => wake(p, 'cafe', 'cheeky'), app: (p) => wake(p, 'app', 'calm'), label: (p) => wake(p, 'label', 'blunt'), person: (p) => wake(p, 'person', 'warm'), other: (p) => wake(p, 'other', 'cheeky'),
};
async function wake(p, kind, tone) { await at(p, '#contact'); await p.locator(`input[value="${kind}"]`).check({ force: true }); await p.locator(`input[value="${tone}"]`).check({ force: true }); await at(p, '#contact'); await p.waitForTimeout(6500); }
const b = await chromium.launch();
await Promise.all((want.length ? want : Object.keys(scenes)).map(async (k) => {
  const c = await b.newContext({ viewport: { width, height }, reducedMotion: calm ? 'reduce' : 'no-preference', hasTouch: width < 700 });
  const p = await c.newPage(); const bad = [];
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) bad.push(m.text()); }); p.on('pageerror', (e) => bad.push(String(e)));
  try { await p.goto(`${base}/`, { waitUntil: 'load' }); await p.waitForTimeout(400); await scenes[k](p); await p.screenshot({ path: `shots/${prefix}-${k}.png` }); } catch (e) { bad.push(String(e).split('\n')[0]); }
  console.log(k, bad.length ? bad : 'ok'); await c.close();
}));
await b.close();
