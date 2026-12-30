/** Draws every expression of every character. Usage: node scripts/cast-sheet.mjs [id ...]  ->  shots/cast/<id>.png and all.png */
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { art } from '../src/cast/art/index.ts';
import { rigs } from '../src/cast/rigs/index.ts';
const BLOCK = { kettle: '#FF7A1A', bank: '#BFE8D2', sneaker: '#5B2A86', suitcase: '#1F6F8B', palette: '#F7A6B8', peg: '#FFE27A', envelope: '#F7A6B8' };
const EX = ['listening', 'talking', 'smug', 'shocked', 'sulking', 'quiet'];
let n = 0;
export function still(id, face, mouth, look = [0, 0], kind = '') {
  const { svg, viewBox, defs } = art[id]; const rig = rigs[id];
  mouth ??= rig.resting[face];
  const pose = { ...rig.faces[face] };
  for (const [k, v] of Object.entries(rig.mouths?.[mouth] ?? {})) pose[k] = v;
  for (const e of ['pupil-l', 'pupil-r']) pose[e] = { x: look[0] * rig.gaze[0], y: look[1] * rig.gaze[1] };
  let s = svg.replaceAll('%%', `${id}${n++}`);
  s = s.replace(/<g data-part="([^"]+)">/g, (m, name) => {
    const v = pose[name]; if (!v) return m;
    const [px, py] = rig.pivots[name] ?? [0, 0];
    return `<g data-part="${name}" ${v.o === 0 ? 'visibility="hidden"' : ''} transform="translate(${(v.x ?? 0) + px} ${(v.y ?? 0) + py}) rotate(${v.r ?? 0}) scale(${v.sx ?? 1} ${v.sy ?? 1}) translate(${-px} ${-py})">`;
  });
  s = s.replace(/<g data-mouth="([^"]+)">/g, (m, k) => (k === mouth ? m : `<g data-mouth="${k}" display="none">`));
  s = s.replace(/<g data-kind="([^"]+)">/g, (m, k) => (k === kind ? m : `<g data-kind="${k}" display="none">`));
  return `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><defs>${defs.join('')}</defs>${s}</svg>`;
}
if (process.argv[1].endsWith('cast-sheet.mjs')) {
  mkdirSync('shots/cast', { recursive: true });
  const ids = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(art);
  const b = await chromium.launch();
  const css = '*{margin:0;box-sizing:border-box}body{font:600 15px sans-serif;color:#1B1420}svg{display:block;width:100%;overflow:visible}.g{display:grid;grid-template-columns:repeat(3,1fr)}.c{padding:16px;overflow:hidden;position:relative}.s{position:absolute;left:6px;top:4px;background:#fff;padding:1px 6px}';
  await Promise.all(ids.map(async (id) => {
    const pg = await b.newPage({ viewport: { width: 1290, height: 1120 } });
    const cells = EX.map((e) => `<div class="c" style="background:${BLOCK[id]}"><i class="s">${e}</i>${still(id, e)}</div>`).join('');
    const mouths = ['shut', 'small', 'open', 'wide', 'round'].map((m) => `<div class="c" style="background:${BLOCK[id]};width:20%"><i class="s">${m}</i>${still(id, 'talking', m)}</div>`).join('');
    await pg.setContent(`<style>${css}</style><div class="g">${cells}</div><div style="display:flex">${mouths}</div>`);
    await pg.screenshot({ path: `shots/cast/${id}.png` }); await pg.close();
  }));
  const pg = await b.newPage({ viewport: { width: 1400, height: 1000 } });
  await pg.setContent(`<style>${css}</style><div class="g">${Object.keys(art).filter((i) => i !== 'envelope').map((id) => `<div class="c" style="background:${BLOCK[id]}">${still(id, 'listening')}</div>`).join('')}</div><div style="display:flex">${Object.keys(art).map((id) => `<div style="background:${BLOCK[id]};width:90px;height:90px">${still(id, 'listening')}</div>`).join('')}</div>`);
  await pg.screenshot({ path: 'shots/cast/all.png', fullPage: true });
  await b.close();
}
