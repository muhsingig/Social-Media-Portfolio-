import { C, ar, clip, comb, cut, kit, ln, mouth, o, p, part, rivet, seed, spk, t } from '../draw.ts';
const { B, K, D, T, L, W } = C;

/* A cast-iron money box: a very small bank with a very high opinion of itself.
   Windows are eyes, roller shutters are eyelids, the coin slot is the mouth and the roof is a worried brow. */
seed(21);
const k = kit('bank');
const col = (x: number, w: number) => p(`M${x} 238h${w}v226h-${w}z`, B) + p(`M${x + w * 0.72} 238h${w * 0.28}v226h-${w * 0.28}z`, K) + comb(ln(x + 3, 246, x + w * 0.7, 246), ln(x + 3, 458, x + w * 0.7, 458), 3, w * 0.17, K, 0, 0.03) + p(`M${x - 7} 226h${w + 14}l-6 18h-${w + 2}zM${x - 7} 474h${w + 14}l-6 -16h-${w + 2}z`, B);
const win = (s: 'l' | 'r', x: number) =>
  k.once(p(`M${x - 6} 250h104v100h-104z`, K) + p(`M${x} 256h92v88h-92z`, W)) +
  clip(`w${s}`, `<path d="M${x} 256h92v88h-92z"/>`,
    part(`pupil-${s}`, p(`M${x + 24} 274h44v58h-44z`, K)) +
    part(`low-${s}`, p(`M${x - 10} 346h112v100h-112z`, K) + p(`M${x - 10} 353h112v100h-112z`, B)) +
    part(`lid-${s}`, p(`M${x - 10} 140h112v114h-112z`, T) + comb(ln(x - 6, 152, x - 6, 250), ln(x + 100, 154, x + 100, 252), 8, 6, K, 0, 0.03) + p(`M${x - 10} 248h112v7h-112z`, K))) +
  k.once(p(`M${x - 11} 240h114v20h-114z`, K) + p(`M${x - 9} 240h108v15h-108z`, T) + p(`M${x - 14} 346h120v12h-120z`, B));

/** The slot, on its brass plate. */
const slot = (shape: string, w: number, h: number, coin = false) => {
  const x = 303 - w / 2; const y = 414 - h / 2;
  return mouth(shape, p(`M${x - 28} ${y - 26}h${w + 56}v${h + 54}h-${w + 56}z`, K) + p(`M${x - 18} ${y - 18}h${w + 36}v${h + 36}h-${w + 36}z`, B) + p(`M${x} ${y}h${w}v${h}h-${w}z`, K) +
    [[x - 10, y - 9], [x - 10, y + h + 9], [x + w + 10, y - 9], [x + w + 10, y + h + 9]].map(([a, b]) => rivet(a!, b!, 4)).join('') +
    (coin ? p(`M${x + w - 82} ${y + 4}a40 40 0 0 1 80 0Z`, K) + p(`M${x + w - 76} ${y + 2}a34 34 0 0 1 68 0Z`, T) + comb(ar(x + w - 42, y + 2, 12, 12, 190, 350), ar(x + w - 42, y + 2, 28, 28, 190, 350), 6, 7, K) : ''));
};

export const bank = {
  viewBox: '0 0 600 600', defs: k.defs,
  svg: part('all', t('translate(9 14) scale(.97)',
    part('body', k.once(p('M44 574L44 542L72 542L72 512L98 512L98 474L502 474L502 512L528 512L528 542L556 542L556 574Z', K) +
      comb(ln(58, 550, 542, 550), ln(58, 568, 542, 568), 30, 7, B) + comb(ln(86, 519, 514, 519), ln(86, 536, 514, 536), 26, 7, B) + comb(ln(112, 484, 488, 484), ln(112, 505, 488, 505), 22, 7, B) +
      p('M100 206L500 206L500 480L100 480Z', K) + p('M172 238L428 238L428 466L172 466Z', L) + spk(ln(428, 240, 428, 466), ln(400, 240, 400, 466), 18, K) + col(106, 50) + col(444, 50) +
      p('M78 196L522 196L508 230L92 230Z', B) + comb(ln(100, 204, 500, 204), ln(100, 226, 500, 226), 26, 9, K) +
      p('M104 202L300 66L496 202Z', D) + comb(ar(300, 206, 34, 22, 196, 344), ar(300, 206, 142, 104, 196, 344), 11, 15, B) + o(300, 204, 25, 25, B) + o(300, 204, 14, 14, K) + p('M40 212L74 196L526 196L560 212Z', K))) +
    part('brow-l', k.once(p('M30 214L44 176L296 26L304 74L96 206Z', K) + comb(ln(74, 180, 286, 54), ln(90, 184, 294, 60), 9, 8, B))) +
    part('brow-r', k.once(p('M570 214L556 176L304 26L296 74L504 206Z', K) + comb(ln(312, 50, 522, 176), ln(326, 62, 532, 186), 9, 8, B))) +
    part('knob', o(300, 32, 21, 21, K) + cut([[288, 34, 304, 22, 9]], B)) +
    t('rotate(-2 230 300)', win('l', 187)) + t('rotate(2 370 300)', win('r', 321)) +
    part('plate', slot('shut', 170, 8, true) + slot('small', 150, 16) + slot('open', 160, 44) + slot('wide', 188, 24) + slot('round', 96, 60)) +
    part('coin', o(338, 522, 41, 41, K) + o(334, 518, 34, 34, T) + comb(ar(334, 518, 14, 14, 0, 330), ar(334, 518, 29, 29, 0, 330), 10, 7, K)))),

};
