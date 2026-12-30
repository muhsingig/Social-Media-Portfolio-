import { C, ar, comb, cut, kit, ln, o, p, part, rivet, seed, spk, t } from '../draw.ts';
const { B, K, D, W, A, V, M, L } = C;

/* A leather suitcase that has been everywhere and would like to stop.
   Latches are eyes, latch flaps are very heavy eyelids, the lid is the upper jaw. It has somebody's sock. */
seed(41);
const k = kit('suitcase');
const latch = (s: 'l' | 'r', x: number, y: number, rot: number) => t(`translate(${x} ${y}) rotate(${rot}) scale(1.16) translate(${-x} ${-y})`,
  k.once(p(`M${x - 50} ${y - 44}h104v98h-104z`, K) + p(`M${x - 46} ${y - 42}h92v88h-92z`, A) + p(`M${x - 46} ${y + 34}h92v12h-92z`, W) + rivet(x - 36, y + 36, 4) + rivet(x + 36, y + 36, 4)) +
  part(`pupil-${s}`, o(x, y - 2, 18, 18, K) + p(`M${x - 7} ${y + 4}h14l8 26h-30z`, K)) +
  // The flap is hinged at the top. It closes downwards and, on a very bad day, flips up.
  part(`lid-${s}`, p(`M${x - 56} ${y - 54}h112l-6 100h-100z`, K) + p(`M${x - 53} ${y - 54}h106l-6 92h-94z`, B) + comb(ln(x - 42, y - 44, x + 40, y - 44), ln(x - 38, y + 6, x + 36, y + 6), 7, 9, K) + cut([[x - 42, y + 26, x + 36, y + 26, 7]], W)) +
  k.once(p(`M${x - 58} ${y - 60}h116v12h-116z`, K)));
const corner = (x: number, y: number, r: number) => t(`translate(${x} ${y}) rotate(${r})`, p('M-8 -4Q-6 -8 4 -8L84 -8L-8 84Z', K) + p('M-9 -3Q-8 -9 2 -9L74 -9L-9 74Z', B) + rivet(14, 14, 6) + cut([[4, 56, 46, 14, 6], [26, 2, 56, -2, 5]], K));

export const suitcase = {
  viewBox: '0 0 600 600', defs: k.defs,
  svg: part('all',
    p('M50 320L550 312L556 450L46 450Z', K) +
    part('low', k.once(p('M46 400Q180 440 300 432Q430 424 554 396Q560 480 540 540Q526 558 420 552Q300 548 170 558Q74 560 60 540Q42 480 46 400Z', D) +
      p('M554 396Q560 480 540 540Q526 558 420 552Q300 548 170 558Q74 560 60 540L56 516Q200 528 420 512Q484 500 484 412Z', K) + spk(ln(484, 416, 482, 500), ln(436, 426, 442, 496), 6, K) + spk(ln(90, 520, 460, 508), ln(90, 488, 450, 474), 22, K) +
      corner(541, 543, 180) + corner(60, 543, 270) + t('rotate(-9 170 476)', p('M112 448L226 474L118 512Z', K) + p('M112 444L220 472L116 506Z', M) + comb(ln(124, 458, 124, 496), ln(184, 470, 184, 476), 4, 7, L)))) +
    part('sock', k.once(t('translate(300 394)', p('M-34 -40L40 -36L42 96C44 112 56 122 82 126C112 132 112 176 76 180C30 184 -22 178 -28 126Z', K) + p('M-34 -40L32 -38L34 98C36 116 50 124 76 128C102 134 102 168 74 170C30 174 -20 168 -26 122Z', W) +
      p('M-32 14L33 16L33 32L-31 30ZM-30 46L34 48L34 64L-29 62ZM-28 78L34 80L35 96L-27 94Z', V) + p('M66 126L76 128C102 134 102 168 74 170L62 171C74 158 76 140 66 126Z', V) + cut([[-20, 130, 20, 158, 9, -4]], K)))) +
    part('top', k.once(p('M206 166C206 92 236 78 302 78C368 78 396 94 396 168L356 168C356 126 342 116 302 116C262 116 246 126 246 168Z', K) + cut([[224, 130, 262, 96, 9, -5], [284, 94, 350, 98, 8, -3]], D) + p('M194 158h64v24h-64zM344 158h64v24h-64z', B) + rivet(226, 169, 6) + rivet(376, 169, 6) +
      p('M62 194Q80 172 180 176Q300 184 420 172Q524 170 540 192Q556 280 552 376Q420 398 300 388Q180 380 48 384Q44 280 62 194Z', D) + p('M540 192Q556 280 552 376Q520 382 478 386Q500 280 486 176Q526 175 540 192Z', K) + spk(ln(484, 190, 484, 384), ln(438, 196, 440, 386), 13, K) +
      comb(ln(150, 190, 470, 188), ln(164, 191, 484, 188), 14, 6, B) + cut([[96, 236, 130, 300, 8, -4], [86, 290, 104, 346, 7, 3], [300, 214, 306, 262, 8, 4]], K) + corner(62, 190, 0) + corner(541, 186, 90) +
      comb(ar(186, 344, 58, 24, 30, 150), ar(186, 358, 58, 34, 30, 150), 7, 8, K) + comb(ar(412, 344, 58, 24, 30, 150), ar(412, 358, 58, 34, 30, 150), 7, 8, K)) +
      latch('l', 186, 278, 3) + latch('r', 412, 280, -4) +
      k.once(p('M44 376Q180 372 300 382Q420 390 556 368L556 382Q420 404 300 396Q180 388 44 392Z', B) + comb(ln(60, 382, 540, 384), ln(74, 383, 554, 383), 20, 5, K)))),
};
