/** Prints /quick to one page of A4: dist/quick.pdf. Also makes a picture of it to look at. */
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { serve } from './serve.mjs';
const s = await serve(4699); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
await p.goto('http://127.0.0.1:4699/quick'); await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: 'dist/quick.pdf', format: 'A4', printBackground: true, preferCSSPageSize: true });
const pages = (readFileSync('dist/quick.pdf', 'latin1').match(/\/Type\s*\/Page[^s]/g) ?? []).length;
await p.emulateMedia({ media: 'print' }); await p.setViewportSize({ width: 696, height: 1032 }); await p.screenshot({ path: 'shots/quick-print.png' });
const h = await p.evaluate(() => document.querySelector('main').getBoundingClientRect().height);
console.log(`Pages: ${pages}. Content is ${Math.round(h)} of 1032 px tall.`);
await b.close(); s.close(); s.closeAllConnections(); process.exit(pages === 1 ? 0 : 1);
