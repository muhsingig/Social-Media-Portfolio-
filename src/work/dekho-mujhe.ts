/* Dekho Mujhe: a still life at midday. Everything is pressed powder, gilt or hard shadow. */
import { C, FONT, ar, burst, bz, comb, ln, o, p, seed, t, tube, wd, words } from './kit.ts';
const { T, B, K, W, G, V, R, M, A, L, D } = C;
const F = FONT.dekho;
/** Each powder comes in three flat tones: itself, its own shadow, its own light. */
type Tone = [string, string, string];
const ROSE: Tone = [R, '#DB738D', '#FFD3DC']; const ANAAR: Tone = [V, '#8E1C45', '#E8688A']; const GRAPE: Tone = [G, '#3A1760', '#8A59B5'];
const TANG: Tone = [T, '#C64B06', '#FFAA66']; const GILT: Tone = [B, '#E3AC3B', '#FFF4C6']; const WHITE: Tone = [W, '#D9C6DC', W]; const STEEL: Tone = [A, '#86AEBE', W];
const G3 = '#A8701B';
const n = (x: number) => Math.round(x * 10) / 10;
/** Repeatable noise, so that worn edges are worn the same way every time. */
const h = (i: number) => { const x = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return x - Math.floor(x); };
const say = (x: number, y: number, s: string, size: number, fill: string, a: 'start' | 'middle' | 'end' = 'start', r = 0) => words(x, y, s, size, F, fill, { i: true, w: 700, a, r, ls: size > 90 ? -size * 0.02 : 0 });
const ring = (x: number, y: number, r: number, c: string, w: number, dash = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="none" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}" stroke-linecap="round"` : ''}/>`;
const line = (d: string, c: string, w: number, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${x}/>`;
/** A line carved into powder: its own shadow, and the lit wall on the far side of the groove. */
const carve = (d: string, c: Tone, w: number, k = 3) => line(d, c[2], w, ` transform="translate(${k} ${k})"`) + line(d, c[1], w);
/** The part of a disc that its shifted self does not cover. The sun is always up and to the left. */
const lune = (x: number, y: number, r: number, dx: number, dy: number, fill: string) => {
  const d = Math.hypot(dx, dy); const q = Math.sqrt(r * r - (d * d) / 4); const mx = x + dx / 2; const my = y + dy / 2; const px = (-dy / d) * q; const py = (dx / d) * q;
  return p(`M${n(mx + px)} ${n(my + py)}A${r} ${r} 0 1 1 ${n(mx - px)} ${n(my - py)}A${r} ${r} 0 0 0 ${n(mx + px)} ${n(my + py)}Z`, fill);
};
/** A disc dragged in a straight line: thickness, or a shadow. */
const drag = (x: number, y: number, r: number, dx: number, dy: number, fill: string) => {
  const d = Math.hypot(dx, dy); const px = (-dy / d) * r; const py = (dx / d) * r;
  return p(`M${n(x + px)} ${n(y + py)}L${n(x + dx + px)} ${n(y + dy + py)}A${r} ${r} 0 0 0 ${n(x + dx - px)} ${n(y + dy - py)}L${n(x - px)} ${n(y - py)}A${r} ${r} 0 0 0 ${n(x + px)} ${n(y + py)}Z`, fill);
};
const pol = (x: number, y: number, r: number, a: number) => [n(x + r * Math.cos((a * Math.PI) / 180)), n(y + r * Math.sin((a * Math.PI) / 180))] as [number, number];

let discs = 0;
const clipDisc = (x: number, y: number, r: number, inner: string) => { const id = `dm-disc-${++discs}`; return `<clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`; };

/* Patterns, all as one line each. */
const shell = (x: number, y: number, r: number, ribs = 9) => {
  const P = Array.from({ length: ribs + 1 }, (_, i) => pol(x, y - r * 0.02, r, 158 + (i * 224) / ribs)); const hx = x; const hy = y + r * 0.86;
  let d = `M${P[0]!.join(' ')}`;
  for (let i = 0; i < ribs; i++) { const a = P[i]!; const b = P[i + 1]!; const c = Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.54; d += `A${n(c)} ${n(c)} 0 0 1 ${b.join(' ')}`; }
  for (const a of P) d += `M${n(hx + (a[0] - x) * 0.16)} ${n(hy)}Q${n(x + (a[0] - x) * 0.72)} ${n(y + r * 0.4 + (a[1] - y) * 0.3)} ${a.join(' ')}`;
  return `${d}M${n(x - r * 0.36)} ${n(hy + r * 0.04)}Q${x} ${n(hy + r * 0.2)} ${n(x + r * 0.36)} ${n(hy + r * 0.04)}`;
};
const petals = (x: number, y: number, r0: number, r1: number, k: number, fat = 0.9, off = 0) => {
  let d = ''; const st = 360 / k;
  for (let i = 0; i < k; i++) { const a = off + i * st; const b = pol(x, y, r0, a); const e = pol(x, y, r1, a); const m = (r0 + r1 * 1.6) / 2.6; const l = pol(x, y, m, a - st * fat * 0.62); const q = pol(x, y, m, a + st * fat * 0.62); d += `M${b.join(' ')}Q${l.join(' ')} ${e.join(' ')}Q${q.join(' ')} ${b.join(' ')}`; }
  return d;
};
const scales = (x: number, y: number, r: number, s: number) => {
  let d = ''; let row = 0;
  for (let yy = y - r; yy < y + r; yy += s * 0.92, row++) for (let i = -9; i < 10; i++) { const xx = x + i * s * 2 + (row % 2 ? s : 0); if (Math.hypot(Math.abs(xx - x) + s * 0.7, yy + s * 0.4 - y) < r) d += `M${n(xx - s)} ${n(yy)}A${s} ${s} 0 0 0 ${n(xx + s)} ${n(yy)}M${n(xx)} ${n(yy + s * 0.2)}V${n(yy + s * 0.5)}`; }
  return d;
};
const rays = (x: number, y: number, r0: number, r1: number, k: number) => { let d = ''; for (let i = 0; i < k; i++) { const a = (i * 360) / k + 4; d += `M${pol(x, y, r0, a).join(' ')}L${pol(x, y, i % 2 ? r1 : r0 + (r1 - r0) * 0.7, a).join(' ')}`; } return d; };
/** A pan of powder standing on its edge. */
const disc = (x: number, y: number, r: number, c: Tone, d: string, w: number, thick = r * 0.2) =>
  drag(x, y, r, thick, thick * 0.42, G3) + drag(x, y, r, thick * 0.42, thick * 0.18, GILT[1]) + o(x, y, r, r, B) + lune(x, y, r, -r * 0.05, -r * 0.05, GILT[1]) + o(x, y, r * 0.9, r * 0.9, c[0]) + lune(x, y, n(r * 0.9), r * 0.075, r * 0.075, c[1]) + carve(d, c, w, Math.max(2, w * 0.7));
/** The same pan lying down. */
const slab = (x: number, y: number, rx: number, ry: number, hh: number, c: Tone, d: string, w: number) =>
  p(`M${x - rx} ${y}V${y + hh}A${rx} ${ry} 0 0 0 ${x + rx} ${y + hh}V${y}Z`, c[0]) + p(`M${n(x + rx * 0.3)} ${y}V${n(y + hh + ry * 0.954)}A${rx} ${ry} 0 0 0 ${x + rx} ${y + hh}V${y}Z`, c[1]) +
  p(`M${x - rx} ${y}V${n(y + hh * 0.2)}A${rx} ${ry} 0 0 0 ${x + rx} ${n(y + hh * 0.2)}V${y}Z`, GILT[1]) + p(`M${x - rx} ${n(y + hh * 0.84)}V${y + hh}A${rx} ${ry} 0 0 0 ${x + rx} ${y + hh}V${n(y + hh * 0.84)}A${rx} ${ry} 0 0 1 ${x - rx} ${n(y + hh * 0.84)}Z`, B) +
  o(x, y, rx, ry, B) + t(`translate(${x} ${y}) scale(1 ${n(ry / rx * 100) / 100})`, o(0, 0, rx * 0.93, rx * 0.93, c[0]) + lune(0, 0, n(rx * 0.93), rx * 0.05, rx * 0.12, c[1]) + carve(d, c, w, 3));

/** One moulding of the frame: four mitred lengths, each catching the sun differently. */
const mould = (x0: number, y0: number, x1: number, y1: number, w: number, c: [string, string, string, string]) =>
  p(`M${x0} ${y0}H${x1}L${x1 - w} ${y0 + w}H${x0 + w}Z`, c[0]) + p(`M${x1} ${y0}V${y1}L${x1 - w} ${y1 - w}V${y0 + w}Z`, c[1]) + p(`M${x1} ${y1}H${x0}L${x0 + w} ${y1 - w}H${x1 - w}Z`, c[2]) + p(`M${x0} ${y1}V${y0}L${x0 + w} ${y0 + w}V${y1 - w}Z`, c[3]);

/** The gilt scallop shell: the mirror's own crown, here cast in solid gold. */
const crest = (x: number, y: number, r: number) => {
  let a = ''; let b = ''; let c = '';
  for (let i = 0; i < 9; i++) { const q = pol(x, y, r, -192 + i * 25.5); a += o(q[0] + r * 0.07, q[1] + r * 0.07, r * 0.25, r * 0.25, G3); b += o(q[0], q[1], r * 0.25, r * 0.25, B); }
  for (let i = 0; i < 8; i++) { const q = pol(x, y, r * 1.14, -179.2 + i * 25.5); const e = pol(x, y + r * 0.5, r * 0.3, -170 + i * 22.8); c += wd(q[0], q[1], e[0], e[1], r * 0.1); }
  return a + b + p(`M${n(x - r)} ${n(y)}A${r} ${r} 0 0 1 ${n(x + r)} ${n(y)}L${n(x + r * 0.42)} ${n(y + r * 0.62)}H${n(x - r * 0.42)}Z`, B) + p(c, G3) + p(`M${n(x - r * 0.56)} ${n(y + r * 0.44)}H${n(x + r * 0.56)}L${n(x + r * 0.42)} ${n(y + r * 0.78)}H${n(x - r * 0.42)}Z`, GILT[1]) + p(`M${n(x - r * 0.56)} ${n(y + r * 0.44)}H${n(x + r * 0.56)}L${n(x + r * 0.52)} ${n(y + r * 0.54)}H${n(x - r * 0.52)}Z`, GILT[2]);
};

/** The palette itself. White enamel, eleven pans, one mirror. No face: this is a formal occasion. */
const PANS: [number, number, string, string][] = [[105, 410, V, R], [183, 402, T, B], [261, 398, G, R], [339, 398, R, W], [417, 402, D, T], [495, 410, M, W], [144, 500, B, W], [222, 494, '#8E1C45', V], [300, 492, T, B], [378, 494, L, M], [456, 500, V, R]];
const palette = () => {
  let lobes = ''; let back = ''; let gr = ''; let hi = '';
  for (let i = 0; i < 9; i++) { const q = pol(300, 232, 180, -192 + i * 25.5); back += o(q[0] + 12, q[1] + 8, 44, 44, G3); lobes += o(q[0], q[1], 44, 44, B); hi += `M${n(q[0] - 30)} ${n(q[1] - 8)}A32 32 0 0 1 ${n(q[0] - 2)} ${n(q[1] - 32)}`; }
  for (let i = 0; i < 8; i++) { const q = pol(300, 232, 210, -179.2 + i * 25.5); const e = pol(300, 232, 150, -179.2 + i * 25.5); gr += wd(q[0], q[1], e[0], e[1], 13); }
  for (let i = 0; i < 9; i++) for (const m of [-6, 6]) { const q = pol(300, 232, 205, -192 + i * 25.5 + m * 0.8); const e = pol(300, 232, 172, -192 + i * 25.5 + m * 0.5); gr += wd(e[0], e[1], q[0], q[1], 6); }
  return `<defs><g id="dm-palette">${back + lobes + line(hi, GILT[2], 7) + o(300, 232, 184, 180, B) + p(gr, GILT[1]) + ring(300, 233, 160, G3, 7, '0 14.36') + o(300, 234, 149, 145, K) + o(300, 234, 142, 138, A) +
    p('M190 144L290 96L330 98L172 292Q160 262 158 232Q160 180 190 144Z', W) + p('M214 344L396 134L410 148L228 354Z', W) +
    p('M60 332Q300 298 540 332L556 340Q580 460 556 556Q552 570 534 570H82Q64 568 60 552Q36 456 60 332Z', '#A48BB0') + p('M60 332Q300 298 540 332Q564 456 540 552Q536 568 518 570L82 570Q64 568 60 552Q36 456 60 332Z', W) + p('M540 332Q564 456 540 552Q536 568 518 570L494 570Q518 566 522 548Q540 450 520 329Z', WHITE[1]) +
    p('M62 326Q300 288 540 326L543 344Q300 308 58 344Z', B) + p('M58 344Q300 308 543 344L544 350Q300 314 57 350Z', G3) + p('M54 540H546L540 555H60Z', B) + p('M272 536h56v22q-28 14 -56 0z', GILT[1]) +
    PANS.map(([a, b, c, d]) => o(a, b, 35, 35, G3) + o(a - 1, b - 1, 33, 33, B) + o(a, b, 28, 28, c) + line(petals(a, b, 5, 23, 6, 0.9), d, 2.4)).join('')}</g></defs>`;
};
/** One of its appearances. The shadow falls on the table, or on whoever is standing behind it. */
const appear = (x: number, y: number, s: number, r: number, sh: string, wall = false) => t(`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-300 -570)`, p(wall ? 'M82 570L190 540L330 90Q470 40 560 150Q620 260 560 360L640 420L640 520L560 570Z' : 'M70 570L540 504L770 508L800 536L560 572Z', sh) + '<use href="#dm-palette"/>');
/** A hand, plainly cut, reaching to the right. One colour and three gaps. */
const hand = (tr: string, c: string, c2: string) => t(tr, p('M-120 -40Q-20 -40 40 -58Q100 -70 134 -46L140 44Q90 66 40 54Q-20 40 -120 40Z', c) + tube(bz(40, 40, 80, 70, 120, 84, 160, 78), [50, 40, 30, 20], c) +
  tube(bz(120, -40, 170, -56, 220, -54, 262, -36), [36, 32, 29, 18], c) + tube(bz(120, -14, 190, -26, 240, -20, 284, 0), [36, 32, 29, 18], c) + tube(bz(120, 12, 190, 6, 230, 12, 268, 32), [36, 31, 28, 18], c) + tube(bz(116, 34, 170, 34, 200, 42, 228, 58), [32, 27, 24, 16], c) +
  line('M136 -26Q180 -38 224 -34M136 0Q190 -8 234 2M134 24Q170 22 206 32', c2, 4));
export const dekhoMujhe: Record<string, string> = {
  'portrait-of-me': (() => {
    seed(21);
    const sx = 312; const SH = '#D45475';
    // Bottom to top: lying, standing, lying, standing, standing, standing.
    const shade = (dx: number, dy: number) => { const c = SH; return p(`M${sx - 190 + dx} ${752 + dy}h380v90h-380z`, c) + o(sx + dx, 752 + dy, 190, 38, c) + drag(sx + 6 + dx, 612 + dy, 140, 26, 11, c) + p(`M${sx - 126 + dx} ${430 + dy}h240v44h-240z`, c) + o(sx - 6 + dx, 430 + dy, 120, 22, c) + drag(sx - 26 + dx, 330 + dy, 100, 20, 8, c) + drag(sx + 10 + dx, 170 + dy, 64, 13, 5, c) + drag(sx - 10 + dx, 72 + dy, 36, 8, 3, c); };
    const art = p('M0 0H700V900H0Z', R) + p('M330 0H700V560Z', '#FBC0CC') + p('M150 0H250L700 684V776H660Z', '#FBC0CC') + shade(196, 52) + p('M0 776H700V900H0Z', V) + p('M0 776H700V786H0Z', '#A3234C') + p(`M${sx - 176} 834L${sx + 14} 776H${sx + 386}L${sx + 184} 850Z`, '#8E1C45') +
      slab(sx, 752, 190, 38, 78, GRAPE, petals(0, 0, 50, 166, 12), 5) + disc(sx + 6, 612, 140, ANAAR, shell(sx + 6, 604, 98, 9), 5, 24) + slab(sx - 6, 430, 120, 22, 44, WHITE, petals(0, 0, 26, 104, 14), 4) +
      disc(sx - 26, 330, 100, TANG, rays(sx - 26, 330, 26, 80, 28) + petals(sx - 26, 330, 0, 24, 6), 4, 20) + disc(sx + 10, 170, 64, GRAPE, scales(sx + 10, 168, 49, 10), 3, 13) + disc(sx - 10, 72, 36, GILT, petals(sx - 10, 72, 4, 27, 8), 2.5, 8);
    const x0 = 70; const y0 = 116; const x1 = 1010; const y1 = 1236; let egg = '';
    const run = (ax: number, ay: number, bx: number, by: number, r: number, k: number) => { for (let i = 0; i < k; i++) { const u = (i + 0.5) / k; const x = ax + (bx - ax) * u; const y = ay + (by - ay) * u; egg += t(`translate(${n(x)} ${n(y)}) rotate(${r})`, p('M-21 22V-2A21 21 0 0 1 21 -2V22Z', G3) + p('M-16 22V-1A15 16 0 0 1 14 -1V22Z', B) + p('M-6 22L-1 -12L4 22Z', GILT[1])); } };
    run(x0 + 92, y0 + 50, x1 - 92, y0 + 50, 0, 16); run(x1 - 50, y0 + 92, x1 - 50, y1 - 92, 90, 19); run(x1 - 92, y1 - 50, x0 + 92, y1 - 50, 180, 16); run(x0 + 50, y1 - 92, x0 + 50, y0 + 92, 270, 19);
    const rose = (x: number, y: number) => o(x + 4, y + 5, 36, 36, G3) + o(x, y, 35, 35, B) + carve(petals(x, y, 8, 30, 8, 1), [B, G3, GILT[2]], 3, 2) + o(x, y, 7, 7, GILT[2]);
    return p('M0 0H1080V1350H0Z', G) + Array.from({ length: 12 }, (_, i) => p(`M${i * 90 + 30} 0h30v1350h-30z`, '#532379')).join('') +
      p(`M${x0} ${y0 + 20}L${x1} ${y0}L1080 ${y0 + 62}V1350H${x0 + 70}L${x0} ${y1}Z`, GRAPE[1]) +
      mould(x0, y0, x1, y1, 24, [GILT[2], GILT[1], G3, B]) + mould(x0 + 24, y0 + 24, x1 - 24, y1 - 24, 54, [GILT[1], '#D0952C', '#D0952C', GILT[1]]) + egg +
      mould(x0 + 78, y0 + 78, x1 - 78, y1 - 78, 18, [B, GILT[1], GILT[1], B]) + mould(x0 + 96, y0 + 96, x1 - 96, y1 - 96, 24, [G3, GILT[2], B, '#C98A25']) +
      `<rect x="${x0 + 87}" y="${y0 + 87}" width="${x1 - x0 - 174}" height="${y1 - y0 - 174}" fill="none" stroke="${GILT[2]}" stroke-width="11" stroke-dasharray="0 17.4" stroke-linecap="round"/>` +
      `<svg x="190" y="236" width="700" height="880" viewBox="0 0 700 880" overflow="hidden">${art}${p('M0 0H700V22H26V880H0Z', '#8E1C45')}</svg>` +
      rose(x0 + 50, y0 + 50) + rose(x1 - 50, y0 + 50) + rose(x0 + 50, y1 - 50) + rose(x1 - 50, y1 - 50) + crest(540, 140, 92) +
      p('M306 1150H790L806 1168V1282L790 1298H306L290 1282V1168Z', GRAPE[1]) + p('M290 1138H774L790 1154V1268L774 1284H290L274 1268V1154Z', B) + line('M296 1150H768L778 1160V1262L768 1272H296L286 1262V1160Z', G3, 3) + o(306, 1211, 7, 7, G3) + o(758, 1211, 7, 7, G3) +
      say(532, 1236, 'Me, by me', 84, K, 'middle');
  })(),

  'how-to-look': (() => {
    seed(22);
    const x = 540; const yc = 812; const yb = 1110; const SH = '#D9570A';
    const arch = (r: number, c: string, dx = 0, dy = 0) => p(`M${x - r + dx} ${yb}V${yc + dy}A${r} ${r} 0 0 1 ${x + r + dx} ${yc + dy}V${yb}Z`, c);
    const path = (r: number) => `M${x - r} ${yb}V${yc}A${r} ${r} 0 0 1 ${x + r} ${yc}V${yb}`;
    const step = (r: number, c: Tone, under: string) => arch(r + 12, under, 30, 16) + arch(r + 10, G3, 9, 5) + arch(r + 10, B) + arch(r, c[0]) + arch(r - 9, c[1]) + arch(r - 9, c[0], 7, 7);
    const bead = (r: number, c: Tone) => line(path(r), c[2], 8, ' stroke-dasharray="0 17" transform="translate(3 3)"') + line(path(r), c[1], 8, ' stroke-dasharray="0 17"');
    const arcText = (id: string, r: number, s: string, size: number, fill: string) => `<path id="${id}" d="M${x - r} ${yc}A${r} ${r} 0 0 1 ${x + r} ${yc}" fill="none"/><text font-family="${F}" font-size="${size}" font-style="italic" font-weight="700" fill="${fill}" text-anchor="middle"><textPath href="#${id}" startOffset="50%">${s}</textPath></text>`;
    const brush = (sh: boolean) => {
      const c = (a: string) => (sh ? '#5E1238' : a);
      return p('M-620 -13Q-300 -30 60 -27L60 27Q-300 30 -620 13Z', c(K)) + (sh ? '' : p('M-620 -7Q-300 -22 60 -19L60 -11Q-300 -13 -620 -3Z', '#6A5A72')) +
        p('M56 -30L250 -44V44L56 30Z', c(B)) + (sh ? '' : p('M56 12L250 16V44L56 30Z', GILT[1]) + p('M56 -30h12v60h-12zM88 -33h7v66h-7zM226 -43h10v86h-10z', G3) + p('M100 -26L222 -35V-27L100 -18Z', GILT[2])) +
        p('M250 -44Q330 -84 404 -78Q470 -60 486 4Q470 62 400 80Q330 84 250 44Z', c('#8E4B32')) + (sh ? '' : p('M392 -78Q470 -60 486 4Q470 62 392 80Q420 0 392 -78Z', V) + comb(ln(252, -36, 252, 36), ar(300, 0, 170, 72, -62, 62), 15, 9, '#5C2B1D') + comb(ar(330, 0, 150, 64, 58, -58), ar(300, 0, 100, 50, 50, -50), 11, 8, V));
    };
    const at = 'translate(486 1006) rotate(-7)';
    return p('M0 0H1080V1350H0Z', T) + p('M0 0H1080V120L0 620Z', '#FF8B33') +
      say(72, 190, 'How to', 168, K) + say(72, 338, 'look at me', 168, K) +
      p(`M${x - 420} ${yb}L${x + 60} ${yb - 60}L1080 ${yb - 60}V${yb}Z`, SH) + arch(442, SH, 130, 60) +
      step(424, ROSE, SH) + step(290, ANAAR, ROSE[1]) + step(156, GRAPE, ANAAR[1]) +
      carve(path(396), ROSE, 4) + carve(path(318), ROSE, 4) + carve(path(262), ANAAR, 4) + carve(path(184), ANAAR, 4) + carve(path(130), GRAPE, 4) + bead(407, ROSE) + bead(273, ANAAR) + bead(140, GRAPE) +
      arcText('dm-arc-1', 336, 'Gulab, above the crease', 72, K) + arcText('dm-arc-2', 204, 'Anaar, on the lid', 66, B) + say(x, 804, 'Baingan', 52, B, 'middle') + say(x, 852, 'at the lashes', 34, B, 'middle') +
      p(`M0 ${yb}H1080V${yb + 18}H0Z`, W) + p(`M0 ${yb + 18}H1080V1350H0Z`, R) + p(`M0 ${yb + 18}H1080V${yb + 32}H0Z`, ROSE[1]) +
      t('translate(26 46)', t(at, brush(true))) + t(at, brush(false)) +
      say(66, 1222, 'Gulab first, then inwards, blending as you go.', 45, K) + say(66, 1282, 'All matte. All, frankly, about me.', 45, K);
  })(),

  // The same three shades, the same light, five people.
  'how-to-look-2': (() => {
    seed(32);
    const arm = (x: number, top: number, skin: string, shade: string, k: number) => p(`M${x - 78} 1350L${x - 70} ${top + 330}Q${x - 84} ${top + 150} ${x - 62} ${top + 80}Q${x - 20} ${top + 40} ${x + 40} ${top + 66}Q${x + 84} ${top + 120} ${x + 72} ${top + 330}L${x + 82} 1350Z`, skin) +
      p(`M${x + 40} ${top + 66}Q${x + 84} ${top + 120} ${x + 72} ${top + 330}L${x + 82} 1350H${x + 44}Q${x + 62} ${top + 500} ${x + 50} ${top + 320}Q${x + 60} ${top + 160} ${x + 40} ${top + 66}Z`, shade) +
      ([ROSE, ANAAR, GRAPE] as Tone[]).map((c, i) => { const y = top + 190 + i * 128 + h(k * 3 + i) * 14; return p(`M${x - 56} ${n(y)}Q${x - 10} ${n(y - 26)} ${x + 48} ${n(y - 12)}L${x + 54} ${n(y + 56)}Q${x} ${n(y + 44)} ${x - 50} ${n(y + 72)}Z`, c[0]) + line(`M${x - 40} ${n(y + 14)}Q${x} ${n(y - 4)} ${x + 36} ${n(y + 6)}`, c[2], 5) + line(`M${x - 38} ${n(y + 46)}Q${x} ${n(y + 28)} ${x + 40} ${n(y + 38)}`, c[1], 5); }).join('');
    const skins: [string, string][] = [['#4A2A1C', '#331B11'], ['#C98A5B', '#A86C40'], ['#7A4629', '#5C321B'], ['#E9BC92', '#CB9A6E'], ['#9C5F38', '#7B4726']];
    return p('M0 0H1080V1350H0Z', B) + p('M0 0H1080V210L0 560Z', GILT[2]) + say(66, 186, 'On you. On you.', 128, K) + say(66, 322, 'On you too.', 128, K) + say(70, 398, 'Daylight, no filter, five of you.', 47, K) +
      skins.map(([a, b], i) => arm(118 + i * 211, 520 + [30, -50, 14, -24, 44][i]!, a, b, i)).join('');
  })(),

  'how-to-look-3': (() => {
    seed(42);
    const petals = Array.from({ length: 22 }, (_, i) => { const [x, y] = pol(540, 760, 396, (i / 22) * 360); return o(x + 10, y + 14, 64, 64, '#8E1C45') + o(x, y, 62, 62, B) + o(x - 8, y - 8, 40, 40, GILT[2]); }).join('');
    return p('M0 0H1080V1350H0Z', V) + p('M0 1160H1080V1350H0Z', '#8E1C45') + say(540, 190, 'Now look in the mirror.', 92, W, 'middle') + petals + o(540, 760, 392, 392, GILT[1]) + o(540, 760, 372, 372, G3) + o(540, 760, 358, 358, A) + clipDisc(540, 760, 358, p('M180 1000L640 380H800L300 1120Z', W) + p('M420 1140L900 480L950 560L520 1140Z', W)) +
      say(540, 812, 'I know.', 168, K, 'middle') + say(540, 1282, 'Dekho Mujhe', 52, W, 'middle');
  })(),

  'worn-to-the-metal': (() => {
    seed(23);
    const x = 540; const y = 950; const mx = 520; const my = 970;
    /** The edge of what is left. Every layer wears at its own speed, and faster where the finger likes to go. */
    const edge = (r: number, k: number, a: number) => r * (1 + 0.05 * Math.sin(a + 2.4) + 0.03 * Math.sin(a * 2 + k) + 0.022 * Math.sin(a * 3 + k * 2.1) + 0.012 * Math.sin(a * 7 + k));
    const worn = (r: number, k: number, rough: number, dx = 0, dy = 0) => { let d = ''; for (let i = 0; i < 170; i++) { const a = (i / 170) * Math.PI * 2; const q = edge(r, k, a) + (h(i + k * 200) - 0.5) * rough * (h(Math.floor(i / 5) + k * 50) > 0.6 ? 2.2 : 0.7); d += `${i ? 'L' : 'M'}${Math.round(mx + dx + q * Math.cos(a))} ${Math.round(my + dy + q * Math.sin(a))}`; } return `${d}Z`; };
    const crumb = (cx: number, cy: number, s: number, i: number) => { const d = `l${n(s * 0.7)} ${n(-s)}l${n(s * 1.1)} ${n(s * 0.4)}l${n(s * 0.1)} ${n(s * 1.1)}l${n(-s * 1.2)} ${n(s * 0.4)}z`; return p(`M${n(cx - s + s * 0.5)} ${n(cy + s * 0.5)}${d}`, STEEL[1]) + p(`M${n(cx - s)} ${n(cy)}${d}`, i % 3 ? V : ANAAR[1]); };
    const crumbs = Array.from({ length: 34 }, (_, i) => { const a = 10 + h(i + 90) * 130; const q = pol(mx, my, edge(410, 3.1, (a * Math.PI) / 180) - 26 - h(i) * h(i + 7) * 120, a); return crumb(q[0], q[1], 4 + h(i + 50) * 13, i); }).join('');
    const arcs = (rs: number[], c: string, w: number, k: number) => line(rs.map((r, i) => { const a = h(i + k) * 360; const b = a + 26 + h(i + k + 9) * 60; return `M${pol(mx, my, r, a).join(' ')}A${r} ${r} 0 0 1 ${pol(mx, my, r, b).join(' ')}`; }).join(''), c, w);
    /** Brushed metal under a hard sun: bright blades and dark blades, all through the middle. */
    const blade = (a: number, b: number, c: string) => { const r = 372; const q = pol(mx, my, r, a); const e = pol(mx, my, r, b); const u = pol(mx, my, r, a + 180); const v = pol(mx, my, r, b + 180); return p(`M${mx} ${my}L${q.join(' ')}A${r} ${r} 0 0 1 ${e.join(' ')}ZM${mx} ${my}L${u.join(' ')}A${r} ${r} 0 0 1 ${v.join(' ')}Z`, c); };
    const cracks = [22, 66, 143, 208, 256, 322].map((a, i) => { let d = ''; let r = edge(470, 1.2, (a * Math.PI) / 180); let b = a; d = `M${pol(mx, my, r, b).join(' ')}`; for (let j = 0; j < 4 + (i % 3); j++) { r += 18 + h(i * 9 + j) * 20; b += (h(i * 5 + j * 3) - 0.5) * 7; d += `L${pol(mx, my, r, b).join(' ')}`; } return d; }).join('');
    return p('M0 0H1080V1920H0Z', R) + p('M0 0H1080V190L0 640Z', '#FBC0CC') + drag(x, y, 790, 200, 330, ROSE[1]) + drag(x, y, 790, 30, 46, G3) + o(x, y, 790, 790, B) + lune(x, y, 790, -26, -32, GILT[1]) + ring(x, y, 770, GILT[2], 6) + o(x, y, 744, 744, V) + lune(x, y, 744, 46, 62, ANAAR[1]) +
      carve(petals(x, y, 440, 700, 26, 1), ANAAR, 8, 5) + carve(petals(x, y, 500, 640, 26, 0.55), ANAAR, 5, 4) + carve(petals(x, y, 610, 716, 26, 0.5, 6.92), ANAAR, 5, 4) + ring(x + 4, y + 4, 724, ANAAR[2], 11, '0 25.27') + ring(x, y, 724, ANAAR[1], 11, '0 25.27') +
      p(worn(520, 1.2, 12, 5, 7), ANAAR[2]) + p(worn(520, 1.2, 12), '#B22550') + p(worn(484, 2.4, 12), '#D64A72') + p(worn(452, 0.6, 14), ANAAR[2]) + carve(cracks, ANAAR, 4, 3) +
      p(worn(420, 3.1, 16, 9, 12), ROSE[2]) + p(worn(420, 3.1, 16), ANAAR[1]) + p(worn(404, 3.1, 14, 8, 11), A) + blade(-74, -46, '#E3EFF3') + blade(-62, -54, W) + blade(12, 34, '#A9C6D1') + blade(100, 112, '#E3EFF3') +
      ring(mx + 3, my + 3, 338, W, 5) + ring(mx, my, 338, STEEL[1], 5) + arcs([366, 356, 322, 310, 300, 288], W, 5, 4) + arcs([362, 326, 314, 296, 280], STEEL[1], 4, 40) + crumbs +
      say(mx + 4, my - 14 + 5, 'Loved', 218, W, 'middle') + say(mx, my - 14, 'Loved', 218, '#1F5468', 'middle') + say(mx + 4, my + 150 + 5, 'to bits.', 172, W, 'middle') + say(mx, my + 150, 'to bits.', 172, '#1F5468', 'middle');
  })(),

  'eleven-hundred': (() => {
    seed(24);
    const S1 = '#B06A45'; const S2 = '#96573A'; const E1 = '#9A5636'; const E2 = '#7F452C';
    const X = 114; const WW = 852; const HH = 366;
    const shot = (i: number, bg: string, inside: string) => `<svg x="${X}" y="${326 + i * 383}" width="${WW}" height="${HH}" viewBox="0 0 ${WW} ${HH}" overflow="hidden">${p(`M0 0H${WW}V${HH}H0Z`, bg)}${inside}</svg>`;
    const MG = '#F28C3A';
    // 1. The official portrait. Everybody stood where they were told.
    const one = p('M0 0H852V150Q426 40 0 150Z', '#F9BAC7') +
      t('translate(-34 0)', p('M196 -10H286L300 60Q240 90 182 60Z', S1) + p('M182 30Q240 84 300 30L372 60Q410 90 420 190L436 384H60L66 190Q72 90 110 60Z', '#DC6C8D') + p('M110 60Q120 56 182 30Q300 160 424 384H300Q200 160 66 190Q72 90 110 60Z', '#C44C73') + p('M182 30Q300 160 424 384H388Q280 180 160 40Z', '#E8B060') + line('M178 40Q186 300 244 300Q300 300 304 40', MG, 40)) +
      t('translate(48 0)', p('M566 -10H652L664 40Q612 80 556 40Z', S2) + p('M556 16Q610 70 664 16L744 50Q784 80 790 190L800 384H430L430 190Q436 80 476 50Z', '#F8D8AE') + p('M600 60H620V384H600Z', '#E9BC80') + p('M476 50L556 16L540 384H430L430 190Q436 80 476 50Z', '#E58A5C') +
      line('M552 26Q556 300 612 300Q664 300 668 26', MG, 40)) +
      p('M0 304H852V374H0Z', '#A83059') + appear(426, 354, 0.61, 0, '#7D1F43');
    // 2. The ring, allegedly.
    const two = p('M0 250L852 170V374H0Z', '#FF9448') + p('M-10 90L70 84L80 316L-10 330Z', '#C9446C') + p('M58 84L90 82L100 316L68 318Z', '#E8B060') + hand('translate(212 200) rotate(-3) scale(1.08)', S1, E1) + p('M110 152h18v98h-18zM136 152h12v96h-12zM156 152h18v94h-18z', '#E8B060') +
      p('M862 60L826 64L832 300L862 306Z', '#F8D8AE') + p('M830 62L806 66L812 302L836 304Z', '#E58A5C') + p('M812 124Q750 106 690 116V256Q750 268 812 252Z', S2) + appear(560, 506, 0.93, 3, '#D9570A');
    // 3. Seven times round the fire. Palette did not move.
    const three = p('M0 236H852V374H0Z', '#451C6C') + p('M40 -10H84V236H40ZM770 -10H814V236H770Z', '#7446A0') + p('M430 -10H650Q672 80 668 150H424Z', '#D9B7C4') + p('M452 150H532L522 304H470ZM566 150H646L632 304H580Z', '#B08CAF') + p('M468 296H524V324H424Q418 306 440 300ZM578 296H634Q690 300 700 278Q704 324 660 324H578Z', '#D79A46') +
      p('M236 -10H380Q420 140 520 292Q360 330 130 306Q200 140 236 -10Z', '#BC3D6C') + p('M150 262Q350 292 500 260L520 292Q360 330 130 306Z', '#E0A04E') + p('M286 -10H306Q300 140 262 276L226 272Q276 140 286 -10ZM336 -10H350Q372 140 420 272L388 276Q344 140 336 -10Z', '#A52F5E') +
      line('M350 20Q440 130 540 30', '#F0A04A', 24) + o(446, 78, 26, 22, '#F0A04A') + p('M436 84L414 156H440L452 96L470 150L494 138L458 80Z', '#F0A04A') + appear(200, 348, 0.59, -2, '#2B0F48');
    // 4. The happy couple's chair.
    const four = p('M0 300H852V374H0Z', '#7A1639') + p('M190 384V130Q190 40 300 30Q426 -50 552 30Q662 40 662 130V384Z', '#E8B060') + p('M214 384V136Q216 64 308 54Q426 -22 544 54Q636 64 638 136V384Z', '#8E1C45') + p('M150 236Q150 206 190 206V384H150ZM702 236Q702 206 662 206V384H702Z', '#E8B060') + p('M214 306H638V384H214Z', '#A3234C') +
      tube(bz(84, 264, 110, 250, 146, 230, 190, 212), [84, 70, 52], S1) + hand('translate(212 206) rotate(-16) scale(.52)', S1, E1) + p('M-10 -10H64Q116 60 116 206L58 290Q20 312 -10 312Z', '#E889A2') + p('M116 206L134 228L74 312L50 296Z', '#E8B060') + line('M150 204L172 250M168 194L190 240', '#E8B060', 9) +
      tube(bz(768, 264, 742, 250, 706, 230, 662, 212), [84, 70, 52], S2) + hand('translate(640 206) rotate(196) scale(.52 -.52)', S2, E2) + p('M862 -10H788Q736 60 736 206L794 290Q832 312 862 312Z', '#F8D8AE') + p('M736 206L718 228L778 312L802 296Z', '#E58A5C') +
      appear(426, 348, 0.6, 0, '#5E1030', true) + Array.from({ length: 17 }, (_, i) => { const q = bz(302, 128, 296, 392, 556, 392, 550, 128)(i / 16); return o(q[0] + 3, q[1] + 3, 17, 17, '#A33F08') + o(q[0], q[1], 17, 17, i % 4 === 2 ? B : T) + burst(q[0], q[1], 4, 14, 0, 300, 6, 5, i % 4 === 2 ? GILT[1] : TANG[1]); }).join('');
    const strip = (c: string) => p('M90 304L992 300L988 1862L92 1866Z', c);
    return p('M0 0H1080V1920H0Z', B) + palette() + say(72, 160, 'Eleven hundred', 126, K) + say(96, 266, 'photographs', 126, K) +
      t('rotate(-1 540 1080)', t('translate(30 30)', strip(GILT[1])) + strip(W) + shot(0, R, one) + shot(1, '#FFAA66', two) + shot(2, G, three) + shot(3, V, four));
  })(),
};
