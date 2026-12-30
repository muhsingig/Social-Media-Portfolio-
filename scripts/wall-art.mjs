/** Prints a small still of every sample post that is on the wall and has no real picture yet.
    node scripts/wall-art.mjs -> public/work/<slug>/still/<id>.webp. Run it again if a drawing changes. */
import { existsSync, mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { fontCss } from './fonts.mjs';
import { brands, wall } from '../src/content/site.ts';
const posts = brands.find((b) => b.slug === wall.slug).posts;
const drawn = Object.values(await import(`../src/work/${wall.slug}.ts`))[0];
const ids = [...new Set(wall.pieces.map((p) => p.post).filter(Boolean))].filter((id) => drawn[id] && !['jpg', 'png', 'webp', 'avif'].some((e) => existsSync(`public/work/${wall.slug}/${id}.${e}`)));
const dir = `public/work/${wall.slug}/still`; mkdirSync(dir, { recursive: true });
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 640, height: 1138 } });
for (const id of ids) {
  const h = ['Reel', 'Story', 'YouTube Short'].includes(posts.find((p) => p.id === id).format) ? 1920 : 1350;
  await pg.setContent(`<style>${fontCss()}*{margin:0}svg{width:640px;display:block}</style><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 ${h}">${drawn[id]}</svg>`);
  await pg.evaluate(() => document.fonts.ready);
  const png = await pg.screenshot({ clip: { x: 0, y: 0, width: 640, height: Math.round((640 * h) / 1080) } });
  await sharp(png).webp({ quality: 82 }).toFile(`${dir}/${id}.webp`);
}
await b.close();
