/** Draws every sample post of one brand side by side. node scripts/work-sheet.mjs <slug> [post id] -> shots/work-<slug>.png */
import { mkdirSync, readFileSync } from 'node:fs';

import { chromium } from '@playwright/test';
import { fontCss } from './fonts.mjs';
const [slug, only] = process.argv.slice(2);
const mod = await import(`../src/work/${slug}.ts`);
const posts = Object.entries(Object.values(mod)[0]).filter(([k]) => !only || k === only);
const css = fontCss();
mkdirSync('shots', { recursive: true });
const b = await chromium.launch(); const h = only ? 1300 : 900;
const pg = await b.newPage({ viewport: { width: 2400, height: h } });
await pg.setContent(`<style>${css}*{margin:0}body{display:flex;gap:16px;background:#fff}svg.p{height:${h}px;flex:none}</style>${posts.map(([k, s]) => `<svg class="p" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 ${tall(k) ? 1920 : 1350}">${s}</svg>`).join('')}`);
await pg.evaluate(() => document.fonts.ready);
const w = await pg.evaluate(() => [...document.querySelectorAll('svg.p')].at(-1).getBoundingClientRect().right);
await pg.screenshot({ path: `shots/work-${slug}.png`, clip: { x: 0, y: 0, width: Math.min(2400, w), height: h } });
await b.close();
function tall(id) { const s = readFileSync('src/content/site.ts', 'utf8'); const m = s.match(new RegExp(`id: '${id}', format: '([^']+)'`)); return ['Reel', 'Story', 'YouTube Short'].includes(m?.[1]); }
