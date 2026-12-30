/** Films three of the drawn Reels as real videos, with captions and a still. node scripts/reels.mjs */
import { spawn } from 'node:child_process';
import { mkdirSync, renameSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import ffmpeg from 'ffmpeg-static';
import { flat302 } from '../src/work/chugli-chai.ts';
import { oneShirt } from '../src/work/do-din-laundry.ts';
import { nothingHappens } from '../src/work/late-checkout.ts';
import { fontCss } from './fonts.mjs';
const FPS = 15; const ease = (x) => (x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2);
const films = [
  { path: 'chugli-chai/flat-302', s: 9, draw: (u) => flat302(u), poster: () => flat302(), vtt: [[0, 3, '[No sound] A block of flats at night. One cup of chai is steaming.'], [3, 6, '[No sound] Lights come on. Somebody opens a curtain to look.'], [6, 9, '[No sound] In 302, shirts are drying on a treadmill.']] },
  { path: 'late-checkout/nothing-happens', s: 8, loop: 5, draw: (u) => nothingHappens(u), poster: () => nothingHappens(), vtt: [[0, 40, '[No sound] A telegraph pole goes past the train window. Then another one.']] },
  { path: 'do-din-laundry/one-shirt', s: 7, draw: (u) => oneShirt(u < 0.12 ? 760 : u > 0.72 ? 0 : 760 * (1 - ease((u - 0.12) / 0.6))), poster: () => oneShirt(), vtt: [[0, 4, '[No sound] An iron moves slowly up a creased blue shirt.'], [4, 7, '[No sound] It leaves one smooth stripe. Painted in it: 94 seconds.']] },
];
const time = (s) => `00:00:${String(s).padStart(2, '0')}.000`;
const b = await chromium.launch();
await Promise.all(films.map(async (f) => {
  mkdirSync(`public/work/${f.path.split('/')[0]}`, { recursive: true });
  const p = await b.newPage({ viewport: { width: 540, height: 960 } });
  await p.setContent(`<style>${fontCss()}*{margin:0}svg#s{display:block;width:540px;height:960px}</style><svg id="s" viewBox="0 0 1080 1920"></svg>`);
  const put = (s) => p.evaluate((x) => { document.querySelector('#s').innerHTML = x; }, s);
  await put(f.poster()); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
  await p.screenshot({ path: `public/work/${f.path}.jpg`, type: 'jpeg', quality: 86 });
  const v = spawn(ffmpeg, ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '25', '-preset', 'slow', '-threads', '2', '-movflags', '+faststart', `public/work/${f.path}.mp4`], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, no) => v.on('exit', (c) => (c ? no(new Error(`ffmpeg ${c}`)) : ok())));
  const n = FPS * f.s;
  for (let i = 0; i < n; i++) { await put(f.draw(i / n)); const j = await p.screenshot({ type: 'jpeg', quality: 95 }); if (!v.stdin.write(j)) await new Promise((r) => v.stdin.once('drain', r)); if ([0, Math.floor(n * 0.4), Math.floor(n * 0.62)].includes(i)) writeFileSync(`shots/reel-${f.path.split('/')[1]}-${i}.jpg`, j); }
  v.stdin.end(); await done;
  if (f.loop) { // The caption promises forty seconds, so it lasts forty seconds.
    const one = `public/work/${f.path}.mp4`; const all = `public/work/${f.path}-long.mp4`;
    await new Promise((ok, no) => spawn(ffmpeg, ['-y', '-loglevel', 'error', '-stream_loop', String(f.loop - 1), '-i', one, '-c', 'copy', '-movflags', '+faststart', all], { stdio: 'inherit' }).on('exit', (c) => (c ? no(new Error(`ffmpeg ${c}`)) : ok())));
    renameSync(all, one);
  }
  writeFileSync(`public/work/${f.path}.vtt`, `WEBVTT\n\n${f.vtt.map(([a, z, l]) => `${time(a)} --> ${time(z)}\n${l}\n`).join('\n')}`);
}));
await b.close();
