/** Downloads the six "Save as a picture" files the way a visitor would. node scripts/saved.mjs [message number] -> shots/saved/*.png and shots/saved.png */
import { mkdirSync, readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
const n = Number(process.argv[2] ?? 0); mkdirSync('shots/saved', { recursive: true });
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto((process.env.BASE ?? 'http://127.0.0.1:4322') + '/'); await p.locator('[data-message]').nth(n).click(); await p.waitForTimeout(1500);
const files = [];
for (const s of await p.locator('[data-save]').all()) {
  const [d] = await Promise.all([p.waitForEvent('download'), s.click()]);
  const f = `shots/saved/${files.length}.png`; await d.saveAs(f); files.push(f);
}
await b.close();
const m = await sharp(files[0]).metadata(); console.log(m.width, m.height, files.length);
const cells = await Promise.all(files.map(async (f, i) => ({ input: await sharp(readFileSync(f)).resize({ width: 480 }).png().toBuffer(), left: (i % 6) * 490, top: 0 })));
await sharp({ create: { width: 6 * 490 - 10, height: Math.round((480 * m.height) / m.width), channels: 3, background: '#fff' } }).composite(cells).png().toFile('shots/saved.png');
