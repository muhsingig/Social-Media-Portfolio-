import { C, ar, bz, clip, comb, cres, cut, kit, lidSheet, ln, lowSheet, mouth, o, p, part, rivet, seed, t, tube } from '../draw.ts';
const { B, K, A, D, W } = C;

/* A dented aluminium kettle. The handle hangs from two lugs: those are the eyes. The spout is the mouth,
   and it points sideways, so everything it says sounds like a secret. */
seed(12);
const k = kit('kettle');
const eye = (s: 'l' | 'r', x: number, y: number, r: number) =>
  k.once(o(x + 4, y + 5, r + 8, r + 8, K) + o(x, y, r, r, B) + comb(ar(x, y, r - 3, r - 3, 60, 260), ar(x, y, r - 13, r - 13, 60, 260), 8, 6, K)) +
  clip(`e${s}`, `<circle cx="${x}" cy="${y}" r="${r + 1}"/>`,
    part(`pupil-${s}`, o(x, y + 4, r * 0.42, r * 0.42, K)) +
    part(`low-${s}`, lowSheet(x, y, r, K, 12) + lowSheet(x, y + 7, r, A, 12)) +
    part(`lid-${s}`, lidSheet(x, y, r, K, 12) + lidSheet(x, y - 11, r, A, 12) + cut([[x - r + 14, y - r - 30, x + r - 20, y - r - 33, 7], [x - r + 24, y - r - 48, x + r - 30, y - r - 50, 6]], K)));

/** The lip of the spout, seen from the side it is whispering to. */
const lip = (shape: string, rx: number, ry: number, hole: number, puff = false) => mouth(shape,
  o(500, 374, rx + 9, ry + 9, K, 48) + o(497, 371, rx, ry, W, 48) + o(501, 375, rx * 0.84, hole, K, 48) +
  (puff ? cut([[532, 318, 562, 292, 15], [548, 344, 584, 334, 16], [554, 374, 582, 382, 13]], W) : ''));

export const kettle = {
  viewBox: '0 0 620 620', defs: k.defs,
  svg: part('all', t('translate(8 46) rotate(4 300 560) scale(.94)',
    part('top', k.once(o(286, 112, 25, 22, K) + o(281, 108, 18, 15, D) + cut([[272, 110, 286, 99, 7]], B) +
      p('M200 194C204 150 246 128 288 128C334 128 366 152 374 194L374 200L200 200Z', A) + p('M306 129C346 134 368 156 374 194L374 200L300 200C326 176 326 150 306 129Z', K) +
      cres(bz(318, 140, 346, 150, 356, 170, 360, 190), 6, A) + cut([[222, 180, 262, 140, 12], [242, 182, 268, 156, 7]], W))) +
    part('body', k.once(
      p('M192 194L384 194C396 266 488 330 488 440C488 500 458 540 424 560L136 560C104 540 78 500 78 440C78 330 176 262 192 194Z', A) +
      p('M384 194C396 266 488 330 488 440C488 500 458 540 424 560L136 560C122 552 110 540 100 526C230 552 372 528 412 440C440 366 356 300 344 194Z', K) +
      cres(bz(328, 206, 340, 300, 412, 350, 394, 436), 13, K) + cres(bz(396, 470, 360, 534, 250, 540, 150, 526), 13, K) +
      cres(bz(374, 216, 392, 290, 466, 350, 470, 430), 8, A) + cres(bz(362, 220, 384, 310, 444, 360, 448, 440), 5, A) + cres(bz(468, 460, 460, 500, 440, 526, 414, 544), 9, A) +
      cres(bz(182, 240, 166, 300, 98, 350, 96, 436), 17, W) +
      p('M190 188L386 188L390 210L186 210Z', K) + comb(ln(198, 200, 290, 200), ln(212, 199, 304, 199), 7, 7, A) +
      part('dent', p('M150 420C164 402 186 408 190 426C182 420 166 418 150 420Z', K) + cut([[152, 432, 190, 440, 9, -5]], W)) +
      p('M128 548L434 548L442 574L122 574Z', K) + comb(ln(146, 561, 420, 561), ln(162, 561, 436, 561), 14, 6, A))) +
    part('handle', k.once(tube(bz(214, 262, 40, -60, 420, -90, 366, 250), [22, 17, 17, 18, 18, 18, 17, 17, 22], K, 34) + tube(bz(164, 56, 206, 8, 290, 2, 338, 42), [30, 42, 46, 42, 30], D) + comb(bz(176, 44, 216, 4, 286, 0, 328, 34), bz(180, 66, 220, 34, 286, 30, 322, 58), 8, 9, K))) +
    part('spout', k.once(tube(bz(280, 424, 336, 508, 440, 492, 494, 396), [90, 100, 90, 78, 72], K) + tube(bz(272, 404, 326, 480, 416, 470, 480, 388), [104, 94, 74, 62, 66], A)) + part('glint', cres(bz(284, 384, 330, 426, 398, 430, 448, 372), 11, W)) +
      lip('shut', 54, 18, 5) + lip('small', 52, 27, 15) + lip('open', 58, 42, 32, true) + lip('wide', 68, 36, 24, true) + lip('round', 48, 48, 38, true)) +
    k.once(p('M222 372C206 400 210 440 240 462C226 432 226 400 240 376Z', K) + rivet(232, 366, 6)) +
    eye('l', 216, 278, 51) + eye('r', 358, 268, 46))),
};
