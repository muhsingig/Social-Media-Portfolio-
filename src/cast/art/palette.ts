import { C, ar, burst, bz, clip, comb, cut, kit, mouth, o, p, part, seed, spk, t, tube, wd } from '../draw.ts';
const { B, K, D, W, A, V, L, M, G, R, T } = C;

/* A white enamel make-up palette with a gilt shell mirror, which it regards as a crown.
   Two pans, worn down to the metal, are eyes. A fan of darker powder is the lid. A lip-colour pan is the mouth. */
seed(51);
const k = kit('palette');
const cx = 300; const cy = 232; const N = 9;
let lobes = ''; let grooves = '';
for (let i = 0; i < N; i++) { const a = ((-192 + (i * 204) / (N - 1)) * Math.PI) / 180; lobes += o(cx + 182 * Math.cos(a), cy + 174 * Math.sin(a), 42, 42, B); }
for (let i = 0; i < N - 1; i++) { const a = ((-192 + ((i + 0.5) * 204) / (N - 1)) * Math.PI) / 180; grooves += wd(cx + 208 * Math.cos(a), cy + 200 * Math.sin(a), cx + 152 * Math.cos(a), cy + 146 * Math.sin(a), 13); }
const pan = (x: number, c: string, hi: string) => o(x + 2, 540, 24, 24, K) + o(x, 538, 22, 22, B) + o(x, 538, 18, 18, c) + cut([[x - 10, 543, x + 9, 531, 7], [x - 4, 549, x + 11, 541, 5]], hi);

const eye = (s: 'l' | 'r', x: number, y: number, m: 1 | -1) =>
  part(`lash-${s}`, k.once(t(`rotate(${m * 9} ${x} ${y})`, comb(ar(x, y, 60, 50, 192, 348), ar(x, y, 98, 88, 196, 344), 9, 13, L)))) +
  k.once(o(x + 3, y + 4, 70, 60, K) + o(x, y, 68, 58, B) + o(x, y, 60, 50, G) + comb(ar(x, y, 56, 46, 20, 160), ar(x, y, 38, 30, 20, 160), 10, 7, R)) +
  clip(`e${s}`, `<ellipse cx="${x}" cy="${y}" rx="60" ry="50"/>`,
    part(`pupil-${s}`, o(x, y + 2, 28, 25, W) + o(x, y + 3, 12, 12, K)) +
    part(`low-${s}`, p(`M${x - 100} ${y + 200}H${x + 100}V${y + 52}Q${x} ${y + 40} ${x - 100} ${y + 52}Z`, L)) +
    part(`lid-${s}`, p(`M${x - 100} ${y - 200}H${x + 100}V${y - 52}Q${x} ${y - 34} ${x - 100} ${y - 52}Z`, K) + p(`M${x - 100} ${y - 200}H${x + 100}V${y - 61}Q${x} ${y - 43} ${x - 100} ${y - 61}Z`, L) + comb(ar(x, y - 160, 66, 112, 60, 120), ar(x, y - 160, 60, 84, 62, 118), 7, 6, M) + comb(ar(x, y - 18, 58, 34, 215, 325), ar(x, y - 18, 78, 72, 215, 325), 8, 9, M)));
const brow = (s: 'l' | 'r', x: number, y: number, m: 1 | -1) => part(`brow-${s}`, k.once(t(`translate(${x} ${y}) scale(${m} 1)`, tube(bz(-74, 28, -40, -20, 20, -30, 66, -2), [8, 16, 20, 16, 12], K) + tube(bz(-74, 24, -40, -24, 20, -34, 66, -6), [5, 11, 14, 11, 8], D) + tube(bz(44, -18, 58, -12, 72, -2, 86, 14), [14, 22, 17, 3], G))));
const lips = (shape: string, outer: string, inner: string) => mouth(shape, p(outer, V) + p(inner, K));

export const palette = {
  viewBox: '0 0 600 600', defs: k.defs,
  svg: part('all',
    part('mirror', k.once(o(cx + 8, cy + 6, 192, 186, K) + lobes + o(cx, cy, 190, 182, B) + p(grooves, K) + burst(cx, cy, 160, 172, 172, 368, 40, 5, D) + o(cx, cy + 2, 150, 144, K) + o(cx, cy + 2, 143, 137, A)) +
      clip('m', `<ellipse cx="${cx}" cy="${cy + 2}" rx="143" ry="137"/>`, part('shine', p('M60 332L190 60L322 60L150 400Z', W) + p('M330 400L470 90L492 90L352 400Z', W)))) +
    part('body', k.once(p('M66 338Q300 304 548 338Q576 460 552 562Q548 580 528 582L84 582Q62 580 58 562Q36 460 66 338Z', K) + p('M60 332Q300 298 540 332Q564 456 540 552Q536 568 518 570L82 570Q64 568 60 552Q36 456 60 332Z', W) +
      spk(bz(540, 350, 556, 430, 554, 490, 540, 550), bz(512, 352, 524, 430, 522, 490, 512, 546), 13, K) +
      p('M62 326Q300 288 540 326L543 344Q300 308 58 344Z', B) + comb(bz(80, 333, 220, 308, 380, 308, 512, 333), bz(94, 333, 232, 309, 394, 309, 526, 336), 18, 6, K) +
      pan(108, T, B) + pan(172, M, L) + pan(236, D, T) + pan(364, L, M) + pan(428, R, V) + pan(492, G, R))) +
    eye('l', 182, 414, -1) + eye('r', 418, 414, 1) +
    k.once(o(303, 493, 50, 50, K) + o(300, 490, 48, 48, B) + burst(300, 490, 46, 40, 0, 345, 20, 5, K) + o(300, 490, 38, 38, W)) +
    part('lips',
      lips('shut', 'M269 488L288 470L300 478L312 470L331 488L300 514Z', 'M278 488L300 486L322 488L300 494Z') +
      lips('small', 'M272 486L288 468L300 476L312 468L328 486L300 516Z', 'M283 487L300 482L317 487L300 501Z') +
      lips('open', 'M272 486L286 462L300 470L314 462L328 486L320 514L300 523L280 514Z', 'M283 489L300 477L317 489L311 508L300 513L289 508Z') +
      lips('wide', 'M264 487L285 467L300 475L315 467L336 487L318 512L300 517L282 512Z', 'M275 488L300 481L325 488L313 503L287 503Z') +
      lips('round', 'M278 488L290 468L300 473L310 468L322 488L314 511L300 517L286 511Z', 'M289 490L300 480L311 490L307 504L300 507L293 504Z')) +
    brow('l', 182, 330, -1) + brow('r', 418, 330, 1)),
};
