/* Late Checkout: long flat bands, a low sun, one small thing drawn properly. Nothing is in a hurry. */
import { C, FONT, bz, comb, ln, o, p, seed, t, tube, words } from './kit.ts';
const { L, M, B, R, K, W } = C;
const F = FONT.late;
const S = '#74B3A8'; /* sea: halfway from lake to mint */
const P = '#F9C294'; /* peach: halfway from butter to rose */

const box = (x: number, y: number, w: number, h: number, fill: string) => p(`M${x} ${y}h${w}v${h}h${-w}Z`, fill);
/** A rounded opening, as a path, so a wall can be cut out around it. */
const rr = (x: number, y: number, w: number, h: number, r: number) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
const ring = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`;
const hole = (outer: string, inner: string, fill: string) => p(outer + inner, fill, 'fill-rule="evenodd"');
/** Light on water: a few flat bars, shorter as they come nearer. */
const glint = (x: number, y: number, bars: [number, number, number][], fill: string) => p(bars.map(([dx, dy, w]) => `M${x + dx - w / 2} ${y + dy}h${w}l-6 7h${-(w - 12)}Z`).join(''), fill);
/** A piece of the picture with straight edges. */
const pane = (x: number, y: number, w: number, h: number, inner: string) => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${inner}</svg>`;

/** The chair. Teak and canvas, side on, facing right. The ground is y = 0. */
const chair = (x: number, y: number, s: number, wood: string, cloth: string) => t(`translate(${x} ${y}) scale(${s})`,
  p('M-88 -230C-44 -132 6 -74 138 -112L18 -26L-100 -222Z', cloth) +
  tube(ln(-96, -224, 36, 0), [10, 10], wood, 4) + tube(ln(132, -100, -46, 0), [10, 10], wood, 4) + tube(ln(118, -152, 128, 0), [10, 10], wood, 4) + tube(ln(-66, -148, 152, -156), [13, 13], wood, 4) + tube(ln(-108, -218, -84, -232), [13, 13], wood, 2));
/** The suitcase, standing where it was put down. */
const bag = (x: number, y: number, c: string) => p(`M${x} ${y}v-50h64v50ZM${x + 18} ${y - 50}v-14h28v14h-6v-8h-16v8Z`, c) + box(x + 12, y - 50, 5, 50, K) + box(x + 47, y - 50, 5, 50, K);

/** u runs from 0 to 1 and joins up with itself. One pole goes past, then another. scripts/reels.mjs films it. */
export function nothingHappens(u = 0) {
  seed(40);
  const pole = 716;
  const span = (y: number, sag: number, arm: number) => bz(-560 + arm, y, -160 + arm, y + sag, 316 + arm, y + sag, pole + arm, y);
  const wire = (y: number, sag: number, arm: number) => tube(span(y, sag, arm), [6, 6], K, 48);
  const pin = (x: number, y: number) => box(x - 4, y - 4, 8, 32, K) + p(`M${x - 13} ${y - 18}h26v11h-5v11h-16v-11h-5Z`, W);
  const [bx, by] = span(446, 470, 84)(0.66);
  const line = p(`M${pole - 10} 232h20l5 1200h-30Z`, K) + box(pole - 118, 300, 236, 15, K) + box(pole - 98, 460, 196, 15, K) + tube(ln(pole - 70, 312, pole, 372), [8, 8], K, 2) + tube(ln(pole + 70, 312, pole, 372), [8, 8], K, 2) +
    wire(286, 400, -104) + wire(286, 450, 104) + wire(446, 420, -84) + wire(446, 470, 84) + [-104, 104].map((d) => pin(pole + d, 278)).join('') + [-84, 84].map((d) => pin(pole + d, 438)).join('') +
    // Somebody else who is not going anywhere.
    t(`translate(${Math.round(bx)} ${Math.round(by)})`, p('M-46 26L-14 -16Q-6 -46 18 -48Q34 -48 36 -34L50 -28L35 -24Q34 -2 6 2L-12 6Z', K) + p('M2 -18Q-6 -2 -22 6Q0 0 14 -10Z', R));
  const at = -1276 * u;
  return box(0, 0, 1080, 1920, M) + o(330, 1040, 150, 150, B) + p('M0 1114C330 1088 520 1052 740 1052C880 1052 980 1064 1080 1078V1920H0Z', S) + p('M0 1168Q560 1160 1080 1096V1920H0Z', L) +
    p('M0 1204L1080 1196V1920H0Z', W) + glint(330, 1214, [[0, 0, 220], [12, 20, 140], [-6, 40, 64]], B) + p('M0 1290L1080 1254V1920H0Z', S) + p('M0 1352L1080 1384V1920H0Z', L) +
    [0, 1276].map((d) => (at + d > -1300 && at + d < 1700 ? t(`translate(${(at + d).toFixed(1)} 0)`, line) : '')).join('') +
    hole('M0 0H1080V1920H0Z', rr(84, -200, 1200, 1760, 120), L) + hole(rr(60, -224, 1248, 1808, 140), rr(84, -200, 1200, 1760, 120), W) +
    words(84, 1706, 'Nothing happens in this Reel.', 52, F, W) + words(84, 1782, 'You may leave at any time.', 40, F, W);
}

export const lateCheckout: Record<string, string> = {
  'window-seat': (() => {
    seed(440);
    const wx = -200; const wy = -200; const ww = 1064; const wh = 1170; // It runs off the picture on two sides.
    const view = box(0, 0, 1080, 1100, R) + box(0, 470, 1080, 260, P) + o(356, 566, 168, 168, B) +
      p('M0 664C300 640 470 604 660 604C820 604 940 622 1080 640V1100H0Z', S) + p('M0 716Q560 700 1080 640V1100H0Z', L) +
      p('M0 744L1080 728V1100H0Z', R) + glint(356, 752, [[0, 0, 250], [16, 22, 176], [-10, 44, 104], [8, 66, 44]], B) +
      p('M0 850L1080 782V1100H0Z', M) + p('M0 882L1080 850V1100H0Z', S) + p('M0 912Q600 930 1080 896V1100H0Z', L);
    // The glass has the whole afternoon in it, the wrong way round.
    const gx = 690; const gy = 590;
    const e = (yy: number) => (yy / 426) * 20; // how far the side has come in at this height
    const slab = (a: number, b: number, c: string) => p(`M${gx + 12 + e(a)} ${gy + a}H${gx + 208 - e(a)}L${gx + 208 - e(b)} ${gy + b}H${gx + 12 + e(b)}Z`, c);
    const glass = slab(122, 402, R) + slab(196, 402, P) + o(gx + 148, gy + 236, 36, 36, B) +
      p(`M${gx + 24} ${gy + 252}L${gx + 100} ${gy + 240}L${gx + 196} ${gy + 262}V${gy + 402}H${gx + 31}Z`, S) + slab(270, 402, L) + slab(290, 402, R) + glint(gx + 148, gy + 296, [[0, 0, 52], [-4, 14, 30]], B) + slab(324, 402, M) + slab(350, 402, L) +
      hole(`M${gx} ${gy}H${gx + 220}L${gx + 200} ${gy + 426}H${gx + 20}Z`, `M${gx + 11} ${gy + 9}H${gx + 209}L${gx + 191} ${gy + 402}H${gx + 29}Z`, W) + slab(118, 128, W) + p(`M${gx + 34} ${gy + 30}h12l12 340h-10Z`, W);
    return view + box(wx, 236, ww, 14, W) + box(wx, 250, ww, 7, K) +
      hole('M0 0H1080V1350H0Z', rr(wx, wy, ww, wh, 92), M) + hole(rr(wx - 26, wy - 26, ww + 52, wh + 52, 116), rr(wx, wy, ww, wh, 92), W) + hole(rr(wx - 7, wy - 7, ww + 14, wh + 14, 98), rr(wx, wy, ww, wh, 92), K) +
      p('M934 -10H1080V1000H908Q944 640 934 -10Z', L) + p('M934 -10H1080V1000H1066Q1010 620 1022 -10Z', S) + comb(ln(962, 0, 962, 980), ln(984, 0, 988, 980), 15, 9, K) +
      box(0, 1000, 1080, 46, W) + box(0, 1046, 1080, 12, S) + p(`M${gx + 20} 1014H${gx + 200}L${gx + 262} 1046H${gx + 66}Z`, M) + glass +
      words(96, 1184, 'Window seat, 6:10 pm', 62, F, K) + words(96, 1256, 'Late Checkout. Slow holidays by train.', 36, F, K);
  })(),

  'honest-itinerary': (() => {
    seed(2);
    // The same view three times. The middle one is bigger because it is the good day.
    const hill = (y: number, h: number, c: string) => p(`M0 ${y}C420 ${y - 12} 640 ${y - 84} 1080 ${y - 96}V${h}H0Z`, c);
    const one = box(0, 0, 1080, 190, M) + o(180, 78, 46, 46, B) + hill(142, 190, S) + box(0, 142, 1080, 48, L) + bag(292, 166, R) + chair(500, 166, 0.6, K, W);
    const two = box(0, 0, 1080, 490, R) + box(0, 196, 1080, 294, P) + o(724, 268, 186, 186, B) + hill(392, 490, S) + box(0, 392, 1080, 98, L) + bag(292, 416, R) + chair(500, 416, 0.6, K, W);
    const three = box(0, 0, 1080, 260, B) + o(900, 66, 46, 46, W) + hill(168, 260, S) + box(0, 168, 1080, 92, L) + chair(500, 192, 0.6, K, W) + box(616, 122, 116, 8, K) + box(630, 128, 7, 64, K) + box(711, 128, 7, 64, K) + p('M644 119q30 -34 60 0Z', R) + box(636, 117, 76, 5, W);
    const line = (y: number, a: string, b: string) => words(76, y, a, 50, F, K) + words(420, y, b, 50, F, K);
    return box(0, 0, 1080, 1350, W) + words(76, 112, 'An honest itinerary', 50, F, L) +
      line(222, 'Day one.', 'Arrive.') + pane(0, 252, 1080, 190, one) + line(518, 'Day two.', 'Still there.') + pane(0, 548, 1080, 490, two) + line(1114, 'Day three.', 'Lunch, possibly.') + pane(0, 1144, 1080, 206, three);
  })(),

  // The questions people really asked, answered with a plan of the house.
  'honest-itinerary-2': (() => {
    seed(11);
    const foot = (x: number, y: number, r: number) => t(`translate(${x} ${y}) rotate(${r})`, p('M-9 -20Q0 -30 9 -20Q12 -4 6 4L7 20Q0 27 -7 20L-6 4Q-12 -4 -9 -20Z', K));
    const walk = Array.from({ length: 11 }, (_, i) => foot(404 + i * 31, 470 + (i % 2 ? 17 : -17) - i * 3, 86)).join('');
    const wall = p('M76 190H1004V762H652V738H980V214H716V340H692V214H100V738H508V762H76Z', K) + box(692, 520, 24, 218, K);
    const bed = box(150, 300, 220, 330, R) + box(150, 300, 220, 14, K) + box(168, 326, 84, 60, W) + box(266, 326, 84, 60, W) + p('M150 430Q260 412 370 430V630H150Z', B);
    const bath = p(rr(800, 250, 140, 250, 60), L) + p(rr(820, 270, 100, 210, 44), M) + o(870, 306, 9, 9, K) + box(790, 590, 160, 90, M) + o(870, 634, 48, 28, W) + o(870, 634, 5, 5, K);
    const steps = [0, 1, 2, 3].map((i) => box(508 - i * 14, 762 + i * 30, 144 + i * 28, 24, i % 2 ? S : L)).join('') + tube(ln(470, 748, 436, 896), [9, 9], K, 3);
    const out = p('M0 1010C300 1000 620 930 1080 906V1140H0Z', S) + p('M0 1064L1080 1040V1140H0Z', L) + chair(700, 1100, 0.86, K, R) + chair(900, 1094, 0.86, K, R);
    return box(0, 0, 1080, 1350, W) + words(76, 128, 'What everybody asked first', 50, F, L) + box(100, 214, 592, 524, P) + box(716, 214, 264, 524, W) + bed + bath + wall + walk + steps + out +
      words(76, 1204, 'Bed to bathroom: eleven steps.', 42, F, K) + words(76, 1258, 'Front door: four steps, one rail.', 42, F, K) + words(76, 1312, 'Chairs outside: two. They face the hill.', 42, F, K);
  })(),

  'nothing-happens': nothingHappens(),

  'out-of-office': (() => {
    seed(3100);
    const cx = 452; const x = 152; const y = 560; const w = 600; const h = 1080;
    const outside = box(0, 0, 200, 1920, R) + box(0, 860, 200, 500, P) + o(150, 1096, 170, 170, B) + p('M0 1196L200 1180V1920H0Z', S) + p('M0 1250L200 1236V1920H0Z', W) + glint(150, 1262, [[0, 0, 190], [0, 24, 120], [0, 48, 60]], B) + p('M0 1350L200 1326V1920H0Z', M) + p('M0 1440L200 1428V1920H0Z', S) + p('M0 1560L200 1572V1920H0Z', L);
    return box(0, 0, 1080, 1920, L) +
      // The door is open a little. That is where everybody went.
      pane(880, 0, 200, 1920, outside) + box(846, 0, 34, 1920, S) + box(874, 0, 8, 1920, K) + box(846, 640, 28, 150, B) +
      p(rr(cx - 62, 400, 124, 420, 62), B) + o(cx, 474, 15, 15, K) + p(`M${cx - 7} 480h14l8 44h-30Z`, K) +
      hole(rr(x, y, w, h, 44), ring(cx, 720, 116), W) +
      o(cx, 706, 92, 92, K) + o(cx, 696, 92, 92, B) + o(cx, 696, 66, 66, P) + p(`M${cx - 62} 690a62 62 0 0 1 60 -58a72 72 0 0 0 -46 60Z`, W) +
      words(cx, 976, 'I am not', 84, F, K, { a: 'middle' }) + words(cx, 1086, 'here either.', 84, F, K, { a: 'middle' }) +
      box(x, 1512, w, 6, K) + chair(cx - 20, 1512, 1, K, R);
  })(),
};
