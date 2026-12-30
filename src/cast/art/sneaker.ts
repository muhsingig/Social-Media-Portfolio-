import { C, ar, burst, bz, clip, comb, cres, cut, kit, lidSheet, ln, mouth, o, p, part, seed, t, tube } from '../draw.ts';
const { B, K, D, T, W, R, V, M, L } = C;

/* A sneaker from above, toe up. The top eyelets are the eyes: the laces really do come out of them.
   The ankle hole is the mouth, and the tongue is the tongue. */
seed(32);
const k = kit('sneaker');
const out = 'M304 14C392 12 446 74 444 166C442 240 418 300 436 372C456 452 440 588 302 588C164 588 148 452 166 372C184 300 156 240 156 166C156 76 214 16 304 14Z';
const up = 'M304 44C374 42 420 92 418 170C416 244 394 304 410 376C428 452 408 562 302 562C196 562 174 452 192 376C208 304 184 244 184 170C184 94 234 46 304 44Z';
const eye = (s: 'l' | 'r', x: number, y: number, r: number) =>
  k.once(o(x + 3, y + 4, r + 7, r + 7, K) + o(x, y, r, r, B) + comb(ar(x, y, r - 1, r - 1, 0, 345), ar(x, y, r - 12, r - 12, 0, 345), 16, 6, K) + o(x, y, r - 14, r - 14, W)) +
  clip(`e${s}`, `<circle cx="${x}" cy="${y}" r="${r + 1}"/>`, part(`pupil-${s}`, o(x, y, r * 0.5, r * 0.5, K)) + part(`lid-${s}`, lidSheet(x, y, r, K, 8) + lidSheet(x, y - 9, r, D, 8)));
const small = (x: number, y: number) => o(x, y, 12, 12, K) + o(x - 1, y - 1, 7, 7, M);
const bar = (x1: number, y1: number, x2: number, y2: number, w: number) => tube(ln(x1 + 3, y1 + 6, x2 + 3, y2 + 6), [w, w + 6, w], K, 6) + tube(ln(x1, y1, x2, y2), [w - 4, w + 3, w - 4], B, 6);
/** A flat lace that leaves through the pupil and ends in its plastic tip. It does the work of an eyebrow. */
const lace = (m: 1 | -1, x: number, y: number) => {
  const c = bz(x, y, x + m * 30, y - 104, x + m * 78, y - 156, x + m * 132, y - 112);
  return tube(c, [16, 24, 27, 26, 24], K) + tube(c, [8, 16, 19, 18, 15], W) + comb(bz(x + m * 14, y - 40, x + m * 40, y - 112, x + m * 82, y - 144, x + m * 124, y - 116), bz(x + m * 22, y - 36, x + m * 48, y - 104, x + m * 84, y - 132, x + m * 118, y - 106), 9, 6, D) +
    t(`translate(${x + m * 132} ${y - 112}) rotate(${m * 46})`, m === 1 ? p('M-10 -15L46 -11L46 11L-10 15Z', K) + p('M-4 -9L40 -6L40 6L-4 9Z', T) : p('M10 -15L-46 -11L-46 11L10 15Z', K) + p('M4 -9L-40 -6L-40 6L4 9Z', T));
};
const hole = (shape: string, rx: number, ry: number, cy: number) => mouth(shape,
  o(302, cy, rx + 14, ry + 13, K) + o(302, cy, rx + 5, ry + 4, D) + o(302, cy + 3, rx - 6, ry - 7, K));

export const sneaker = {
  viewBox: '0 0 600 600', defs: k.defs,
  svg: part('all', t('translate(8 2) rotate(-7 300 300) translate(8 4) scale(.95)',
    part('body', k.once(p(out, K, 'transform="translate(9 9)"') + p(out, W) +
      burst(302, 166, 130, 143, 188, 352, 24, 8, K) + p('M268 574L336 574L332 612Q302 626 272 612Z', K) + p('M277 576L327 576L323 604Q302 614 281 604Z', L) + comb(ln(288, 582, 316, 582), ln(288, 600, 316, 600), 3, 6, B) + comb(bz(172, 250, 192, 310, 170, 350, 164, 400), bz(186, 250, 206, 310, 184, 350, 178, 400), 10, 7, K) + comb(bz(432, 250, 410, 310, 430, 350, 438, 400), bz(418, 250, 396, 310, 416, 350, 424, 400), 10, 7, K) + comb(ar(302, 440, 140, 142, 20, 160), ar(302, 440, 126, 128, 20, 160), 24, 8, K) +
      p(up, T) + p('M404 110C416 128 419 148 418 170C416 244 394 304 410 376C428 452 408 562 302 562C360 540 398 480 384 390C368 310 404 240 404 110Z', K) +
      p('M186 154C178 92 232 44 304 44C376 42 424 92 416 154C372 112 230 114 186 154Z', W) + cres(bz(188, 160, 232, 114, 372, 112, 414, 160), 11, K) + tube(bz(212, 116, 250, 86, 354, 84, 392, 114), [5, 9, 9, 5], K) + tube(bz(236, 86, 268, 66, 338, 64, 370, 84), [4, 8, 8, 4], K) +
      p('M262 176L344 176L352 392L252 392Z', D) + comb(ln(272, 196, 336, 196), ln(270, 280, 338, 280), 5, 9, K) +
      // Two stripes each side. It is a sneaker, not a sandal.
      p('M196 292L232 316L226 340L200 320ZM199 334L224 352L214 376L194 362Z', B) + p('M408 292L372 316L378 340L403 320ZM404 334L380 352L390 376L409 362Z', B))) +
    hole('shut', 88, 34, 440) + hole('small', 94, 62, 446) + hole('open', 104, 92, 454) + hole('wide', 114, 72, 446) + hole('round', 84, 98, 458) +
    part('tongue', k.once(p('M246 372L358 372C370 430 412 472 392 526C374 566 306 562 286 512C268 470 242 440 246 372Z', R) + p('M358 372C370 430 412 472 392 526C384 544 368 552 350 552C384 520 360 440 330 372Z', V) + cut([[300, 392, 338, 524, 13, -6]], V) + cut([[268, 410, 290, 480, 10, -3]], W) +
      t('rotate(-6 300 398)', p('M270 384h64v30h-64z', K) + p('M274 387h56v23h-56z', B) + comb(ln(280, 391, 326, 391), ln(280, 407, 326, 407), 6, 6, K)))) +
    k.once(bar(210, 276, 392, 276, 18) + bar(208, 300, 396, 332, 20) + bar(396, 296, 208, 336, 20) + bar(206, 358, 400, 358, 24) + comb(ln(222, 347, 386, 347), ln(222, 369, 386, 369), 9, 5, K, 0, 0.05) + small(206, 276) + small(396, 276) + small(204, 304) + small(400, 304) + small(202, 358) + small(404, 358)) +
    eye('l', 226, 216, 52) + eye('r', 380, 212, 46) +
    part('brow-l', k.once(lace(-1, 226, 216))) + part('brow-r', k.once(lace(1, 380, 212))))),
};
