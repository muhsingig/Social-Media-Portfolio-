/** Makes the preview pictures for links: one for the home page, one for each brand. Run again after changing names. */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { brands, opening, person } from '../src/content/site.ts';
import { headlineOf, labelOf } from '../src/lib/brand.ts';
import { sayHTML } from '../src/scripts/lettering.ts';
import { still } from './cast-sheet.mjs';
import { fontCss } from './fonts.mjs';
import { readFileSync } from 'node:fs';
mkdirSync('public/og', { recursive: true });
const css = `${fontCss()}${readFileSync('src/styles/tokens.css', 'utf8')}*{margin:0;box-sizing:border-box}.sr{display:none}body{width:1200px;height:630px;overflow:hidden;position:relative;color:#1B1420}svg{display:block;width:100%;overflow:visible}
.say{font-family:var(--font);font-weight:var(--weight,400);font-style:var(--slant,normal);line-height:var(--lh);letter-spacing:var(--track,-.01em)}.w{display:inline-block;font-size:calc(var(--s,1)*1em);transform:translateY(var(--y,0)) rotate(var(--r,0))}
.b{position:absolute}.f{position:absolute}.n{position:absolute;left:50%;display:flex;translate:-50% -50%}.n b{display:grid;place-items:center;background:#fff;font:400 118px/1 var(--head);width:112px;height:120px}.n b:nth-child(odd){rotate:-1.4deg}.n b:nth-child(even){rotate:1.2deg}`;
const F = { kettle: ['smug', 'wide'], bank: ['smug', 'small'], sneaker: ['talking', 'open'], suitcase: ['sulking', 'small'], palette: ['smug', 'round'], peg: ['listening', 'small'] };
const face = (id, look) => still(id, F[id][0], F[id][1], look);
const C = { kettle: '#FF7A1A', bank: '#BFE8D2', sneaker: '#5B2A86', suitcase: '#1F6F8B', palette: '#F7A6B8', peg: '#FFE27A' };
// The middle 630 pixels survive when an app crops the picture square, so the name stays inside them.
const seats = [['kettle', '0 0,41% 0,37% 52%,0 47%', -10, -30, 420], ['bank', '41% 0,68% 0,71% 46%,37% 52%', 440, -64, 380], ['sneaker', '68% 0,100% 0,100% 52%,71% 46%', 820, -34, 400], ['suitcase', '0 47%,37% 52%,34% 100%,0 100%', -30, 316, 440], ['palette', '37% 52%,71% 46%,66% 100%,34% 100%', 398, 300, 420], ['peg', '71% 46%,100% 52%,100% 100%,66% 100%', 800, 268, 420]];
const rows = person.name.toUpperCase().split(' ');
const home = seats.map(([id, clip, x, y, w]) => `<div class="b" style="inset:0;background:${C[id]};clip-path:polygon(${clip})"><div class="f" style="left:${x}px;top:${y}px;width:${w}px">${face(id, [x < 300 ? 0.5 : x > 700 ? -0.5 : 0, y < 100 ? 0.4 : -0.2])}</div></div>`).join('') + rows.map((r, i) => { const w = Math.min(112, 600 / r.length); return `<div class="n" style="top:${rows.length === 1 ? 315 : 250 + i * 136}px;rotate:${i ? 1.4 : -1.6}deg">${[...r].map((l) => `<b style="width:${w}px;font-size:${w * 1.05}px">${l}</b>`).join('')}</div>`; }).join('');
const pics = [['home', home], ...brands.map((b) => {
  const line = b.character ? opening[b.character] : headlineOf(b);
  const short = line.length < 14 || b.character === 'sneaker'; const size = b.character === 'palette' ? 90 : line.length < 14 ? 100 : b.character === 'sneaker' ? 64 : 72;
  const body = `<div data-voice="${b.character ?? 'envelope'}" style="position:absolute;inset:0;background:${b.colour};color:${b.ink}">
    ${b.character ? `<div class="f" style="left:${b.character === 'peg' ? 330 : 310}px;top:${line.length < 14 ? 190 : 196}px;width:${b.character === 'bank' || b.character === 'sneaker' ? 500 : 580}px;${b.character === 'bank' || b.character === 'sneaker' ? 'margin-left:40px' : ''}">${face(b.character, [0, -0.3])}</div>` : ''}
    <div class="say" style="position:absolute;left:0;width:1200px;top:${short ? 40 : 44}px;${short ? 'white-space:nowrap;' : 'padding:0 300px;'}font-size:calc(var(--fit,1)*${size}px);text-align:center;text-wrap:balance">${sayHTML(b.character ?? 'none', line)}</div>
    <p style="position:absolute;left:44px;bottom:${b.character === 'peg' ? 100 : 36}px;width:230px;font:800 30px/1.15 var(--read)">${labelOf(b)}</p><p style="position:absolute;right:44px;bottom:${b.character === 'peg' ? 100 : 36}px;width:230px;text-align:right;font:800 30px/1.15 var(--read)">Written by ${person.name}</p></div>`;
  return [b.slug, body];
})];
const b = await chromium.launch();
await Promise.all(pics.map(async ([name, html]) => {
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.setContent(`<style>${css}</style>${html}`); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `public/og/${name}.png` }); await p.close();
}));
await b.close();
