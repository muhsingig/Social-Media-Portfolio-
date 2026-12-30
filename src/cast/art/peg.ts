import { C, ar, burst, bz, clip, comb, cut, kit, ln, o, p, part, seed, spk, t, tube } from '../draw.ts';
const { K, D, T, W, A } = C;

/* A wooden clothes peg in profile, holding on with its teeth. The spring is its one eye.
   Both jaws really turn around the spring. */
seed(62);
const k = kit('peg');
const half = (s: 'l' | 'r') => t(`scale(${s === 'l' ? -1 : 1} 1)`,
  p('M60 -258L98 -246L94 0L92 166L82 208L12 214L12 176A27 27 0 0 0 12 124L15 60L15 -20Z', T) +
  (s === 'r' ? p('M98 -246L94 0L92 166L82 208L58 210L66 120L68 -20L80 -251Z', K) + spk(ln(80, -236, 67, 150), ln(62, -226, 46, 160), 17, K)
    : p('M60 -258L74 -254L36 -30L34 122L12 124L15 60L15 -20Z', K) + spk(ln(72, -236, 35, -20), ln(88, -226, 56, -10), 10, K) + spk(ln(34, 20, 34, 118), ln(54, 26, 52, 122), 5, K)) +
  cut([[70, -150, 58, 20, 9], [60, 108, 64, 196, 7], [84, -200, 82, -90, 6]], D) +
  p('M12 124A27 27 0 0 1 12 176L12 214L24 213L24 186A38 38 0 0 0 24 118Z', K) + comb(ln(24, 190, 24, 212), ln(46, 190, 46, 212), 2, 8, K));

export const peg = {
  viewBox: '0 0 600 600', defs: k.defs,
  svg: part('line', k.once(tube(bz(-3400, 60, -1500, 330, -200, 446, 240, 442), [17, 17], W, 40) + tube(bz(236, 442, 560, 436, 1500, 330, 3000, 120), [17, 17], W, 40) +
      comb(bz(-1800, 283, -1000, 383, -200, 437, 246, 433), bz(-1788, 302, -988, 402, -188, 456, 258, 452), 80, 8, K, 0, 0.05) + comb(bz(246, 433, 560, 428, 1200, 352, 1800, 272), bz(260, 452, 574, 446, 1214, 370, 1814, 290), 62, 8, K, 0, 0.05))) +
    part('all', t('translate(322 290) rotate(32) scale(1.03)',
      part('jaw-r', k.once(half('r'))) + part('jaw-l', k.once(half('l'))) +
      k.once(o(6, 6, 104, 104, K) + o(0, 0, 94, 94, A) + comb(ar(0, 0, 92, 92, 20, 200), ar(0, 0, 80, 80, 40, 220), 12, 8, K) + o(3, 3, 79, 79, K) + o(0, 0, 70, 70, W) + burst(0, 0, 69, 57, -10, 190, 13, 7, K)) +
      clip('e', '<circle r="71"/>', part('pupil-l', o(0, 0, 29, 29, K)) +
        part('low-l', t('rotate(-32)', p('M-120 240H120V72Q0 62 -120 72Z', K) + p('M-120 240H120V80Q0 70 -120 80Z', A))) +
        part('lid-l', t('rotate(-32)', p('M-120 -260H120V-72Q0 -62 -120 -72Z', K) + comb(ln(-52, -84, 50, -84), ln(-34, -128, 34, -128), 6, 9, A)))) +
      part('brow-l', k.once(t('rotate(-32)', p('M-134 -14L128 -20L130 14L-128 20Z', K) + cut([[-116, 2, 100, -5, 11]], A)))))),
};
