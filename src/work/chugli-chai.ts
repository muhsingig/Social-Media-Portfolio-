/* Chugli Chai: a building at night. Everyone's window is lit and you are across the road. */
import { C, FONT, ar, burst, bz, card, comb, cres, cut, ln, o, p, seed, spk, t, tube, words } from './kit.ts';
const { T, B, K, D, W, G, V, M, A } = C;
const F = FONT.chai;
const steam = (x: number, y: number, h: number, c: string, w = 16) => tube(bz(x, y, x - h * 0.22, y - h * 0.35, x + h * 0.25, y - h * 0.6, x - h * 0.02, y - h), [w, w * 1.3, w, 2], c) + tube(bz(x + w * 2.2, y + 4, x + w * 2.2 - h * 0.18, y - h * 0.3, x + w * 2.2 + h * 0.2, y - h * 0.5, x + w * 2, y - h * 0.8), [w * 0.8, w, w * 0.7, 2], c);

/** The cutting-chai glass: narrow foot, wide lip, eight ribs. full goes from 0 to 1. */
const glass = (x: number, y: number, w: number, h: number, full: number, ink = K) => {
  const top = w / 2; const bot = w * 0.36; const lv = y + h * (1 - full * 0.88) - h * 0.06;
  const at = (yy: number) => bot + (top - bot) * (1 - (yy - y) / h);
  return p(`M${x - top} ${y}L${x + top} ${y}L${x + bot} ${y + h}L${x - bot} ${y + h}Z`, A) +
    p(`M${x - at(lv) + 8} ${lv}Q${x} ${lv + 16} ${x + at(lv) - 8} ${lv}L${x + bot - 6} ${y + h - 14}L${x - bot + 6} ${y + h - 14}Z`, D) + p(`M${x - at(lv) + 8} ${lv}Q${x} ${lv + 16} ${x + at(lv) - 8} ${lv}Q${x} ${lv - 14} ${x - at(lv) + 8} ${lv}Z`, T) +
    [-0.62, -0.22, 0.2, 0.6].map((k) => p(`M${x + k * top - 7} ${y + h * 0.3}L${x + k * top + 9} ${y + h * 0.3}L${x + k * bot + 6} ${y + h * 0.94}L${x + k * bot - 5} ${y + h * 0.94}Z`, ink, 'opacity=".85"')).join('') +
    p(`M${x - top - 8} ${y - 9}L${x + top + 8} ${y - 9}L${x + top + 4} ${y + 13}L${x - top - 4} ${y + 13}Z`, W) + p(`M${x - bot - 4} ${y + h - 16}h${bot * 2 + 8}l-4 26h-${bot * 2}z`, W) +
    cut([[x - top * 0.8, y + 30, x - bot * 0.95, y + h * 0.7, w * 0.07]], W);
};

const win = (x: number, y: number, w: number, h: number, lit: boolean, inside = '', extra = '') =>
  card(x - 16, y - 16, w + 32, h + 32, K, 5) + `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${p(`M0 0H${w}V${h}H0Z`, lit ? B : G)}${lit ? inside : comb(ln(10, 0, w - 10, 0), ln(10, h, w - 10, h), 7, 12, K, 0, 0.02)}</svg>` + card(x - 26, y + h + 12, w + 52, 24, lit ? W : D, 4) + extra;

const shirt = (x: number, y: number, s: number, c: string) => t(`translate(${x} ${y}) scale(${s})`, p('M-20 0L-62 16L-86 74L-54 86L-44 60L-42 150L44 146L44 60L56 84L86 72L60 14L20 0Q0 20 -20 0Z', c) + cut([[0, 24, 2, 138, 6]], K));
const treadmill = p('M30 286L262 270L268 296L28 312Z', K) + p('M206 276L246 78L262 80L226 278Z', K) + p('M206 74L280 88L274 110L202 96Z', K) + tube(ln(20, 92, 268, 96), [7, 7], K) +
  shirt(70, 98, 0.86, V) + shirt(160, 100, 0.8, W) + p('M210 116L240 118L236 210L224 208L222 150L214 206L202 204Z', G) + p('M10 312H280V340H10Z', D);
const cup = t('translate(136 150) scale(.62)', glass(0, 0, 200, 230, 0.8)) + steam(120, 132, 100, W, 13) + p('M0 300H280V340H0Z', D);
/** She has noticed something. Only the bun, the spectacles and one finger on the curtain. */
const aunty = p('M0 0H112Q84 160 100 340H0Z', V) + comb(ln(12, 0, 98, 0), ln(12, 338, 90, 338), 5, 14, K) + p('M96 340Q104 226 150 206Q124 180 128 146Q134 104 176 102Q220 104 224 148Q224 184 204 206Q262 228 266 340Z', K) + o(206, 96, 30, 26, K) + o(154, 152, 20, 20, W) + o(204, 152, 20, 20, W) + o(147, 152, 9, 9, K) + o(197, 152, 9, 9, K) + p('M96 214L70 202L72 190L104 196Z', K);
const sofa = p('M18 204Q20 176 48 176H232Q260 176 262 204V312H18Z', G) + p('M64 236H132V292H64ZM146 236H216V292H146Z', K) + p('M178 180Q176 126 206 124Q238 128 234 180Z', K) + p('M52 180Q50 126 80 124Q112 128 108 180Z', K) + p('M112 60L166 56L168 96L114 98Z', D) + cut([[80, 142, 118, 150, 10], [206, 142, 166, 150, 10]], K) + p('M0 306H280V340H0Z', K);
const cat = p('M0 250H280V340H0Z', D) + p('M92 252Q86 176 128 158L120 116L144 134Q158 128 172 134L194 112L190 160Q222 190 208 252Z', K) + o(146, 156, 6, 9, B) + o(172, 156, 6, 9, B) + tube(bz(204, 240, 262, 236, 268, 170, 236, 158), [18, 18, 15, 10], K) + p('M40 60H240V72H40Z', K) + burst(76, 72, 10, 52, 20, 160, 6, 12, M);
const phone = p('M0 0H60Q44 150 58 340H0ZM280 0H220Q236 150 222 340H280Z', T) + p('M84 340Q84 238 138 220Q112 196 114 154Q120 110 156 110Q198 112 196 158Q194 196 176 220Q214 236 214 340Z', K) + tube(bz(196, 122, 232, 130, 232, 176, 196, 192), [26, 16, 26], V) + tube(bz(196, 192, 250, 230, 200, 280, 250, 340), [7, 7], V);

/** A night across the road. u runs from 0 to 1. Lights go on, somebody looks out. scripts/reels.mjs films it. */
export function flat302(u?: number) {
    seed(302);
    const film = u !== undefined; const k = u ?? 0; const on = (a: number, b: number) => !film || (k >= a && k < b); const sway = film ? Math.sin(k * Math.PI * 12) * 0.12 : 0;
    const X = [96, 400, 704]; const W0 = 280; const H0 = 340;
    const rows = [250, 700, 1150];
    return p('M0 0H1080V1920H0Z', K) + o(912, 116, 74, 74, B) + o(884, 98, 68, 68, K) + burst(180, 90, 6, 26, 0, 320, 5, 8, B) + burst(560, 60, 5, 20, 0, 320, 5, 7, B) +
      card(40, 170, 1010, 1800, D, 14) + spk(ln(1050, 180, 1050, 1700), ln(1000, 190, 1000, 1700), 40, K) + p('M20 150L1064 134L1070 190L16 200Z', T) + comb(ln(40, 158, 1050, 146), ln(48, 190, 1056, 182), 34, 12, K) +
      win(X[0]!, rows[0]!, W0, H0, false) + win(X[1]!, rows[0]!, W0, H0, on(0.22, 0.86), film && k < 0.34 ? t('translate(150 0)', aunty) : aunty) + win(X[2]!, rows[0]!, W0, H0, on(0.08, 0.95), cat) +
      win(X[0]!, rows[1]!, W0, H0, on(0.5, 1.1), sofa) + win(X[1]!, rows[1]!, W0, H0, false) + win(X[2]!, rows[1]!, W0, H0, true, treadmill) +
      win(X[0]!, rows[2]!, W0, H0, on(0.36, 0.74), phone) + win(X[1]!, rows[2]!, W0, H0, on(0, 1.1), cup) + win(X[2]!, rows[2]!, W0, H0, false) +
      tube(bz(1022, 200, 1010, 700, 1034, 1100, 1016, 1600), [20, 20], K) +
      // Your own windowsill, and your own cup.
      p('M0 1610L1080 1584V1920H0Z', T) + p('M0 1610L1080 1584V1622L0 1650Z', W) + comb(ln(20, 1660, 1060, 1636), ln(30, 1690, 1070, 1666), 30, 12, D) +
      words(70, 1812, 'Flat 302', 168, F, K, { r: -1.4 }) + words(76, 1880, 'bought a treadmill.', 58, F, K, { r: -1.4 }) + glass(922, 1360, 190, 270, 0.9) + steam(904, 1336, 170 * (1 + sway), W, 16);
  }

/** Two people who used to be close. */
const gingerArt = () => {
    return p('M-150 176Q-160 146 -128 140Q-104 138 -88 148Q-82 122 -66 116Q-78 74 -48 60Q-18 54 -14 88Q-10 104 -16 112Q10 100 32 108Q34 70 56 52Q84 40 92 66Q94 88 80 108Q104 100 126 108Q158 122 144 150Q126 170 98 158Q86 172 70 174Q80 212 52 230Q22 234 20 204Q20 188 26 178Q-4 188 -34 180Q-48 206 -74 204Q-98 196 -88 170Q-104 188 -128 192Q-146 190 -150 176Z', D) +
      cut([[-134, 156, -112, 178, 8], [-62, 76, -34, 82, 8], [-60, 92, -28, 98, 7], [48, 70, 82, 80, 8], [44, 88, 74, 94, 7], [110, 116, 118, 146, 8], [34, 196, 62, 204, 8], [-76, 180, -56, 190, 7], [-40, 130, 30, 126, 9], [-20, 156, 60, 146, 9]], K) + cut([[-140, 150, -126, 146, 6], [40, 60, 60, 54, 6]], B);
};
const cloveArt = () => {
    return [[-70, 150, -34], [6, 148, 4], [84, 156, 40]].map(([x, y, r]) => t(`translate(${x} ${y}) rotate(${r})`, p('M-15 -34L-10 112Q0 126 10 112L15 -34Z', K) + burst(0, -40, 10, 54, 190, 350, 4, 26, K) + o(0, -62, 26, 24, D) + cut([[-8, -20, -4, 90, 7]], T))).join('');
};

export const chugliChai: Record<string, string> = {
  'flat-302': flat302(),

  'who-said-it': (() => {
    seed(9);
    const pin = (x: number, y: number) => o(x + 4, y + 6, 17, 17, K) + o(x, y, 16, 16, V) + cut([[x - 8, y + 1, x + 4, y - 9, 6]], W);
    const thread = (a: number, b: number, c: number, d: number, sag = 30) => tube(bz(a, b, a + (c - a) * 0.3, b + (d - b) * 0.3 + sag, a + (c - a) * 0.7, b + (d - b) * 0.7 + sag, c, d), [7, 7], V, 20);
    const suspect = (x: number, y: number, r: number, name: string, note: string, art: string, bg: string) => t(`translate(${x} ${y}) rotate(${r})`, card(-196, -10, 412, 452, K, 6) + card(-206, -22, 412, 452, W, 6) + card(-178, 6, 356, 290, bg, 3) + art + words(0, 366, name, 66, F, K, { a: 'middle' }) + words(0, 410, note, 27, F, D, { a: 'middle' }));
    const ginger = gingerArt();
    const cardamom = [[-64, 150, -24], [46, 130, 18]].map(([x, y, r]) => t(`translate(${x} ${y}) rotate(${r})`, p('M0 -112Q64 -40 44 48Q26 104 0 118Q-26 104 -44 48Q-64 -40 0 -112Z', '#7FB08F') + comb(ar(0, 0, 8, 100, 40, 140), ar(0, 0, 3, 100, 220, 320), 1, 6, K) + cut([[0, -96, 0, 106, 12], [-22, -58, -20, 78, 9, -6], [22, -58, 20, 78, 9, 6]], K) + tube(ln(0, -108, 4, -138), [10, 6], K))).join('');
    const clove = cloveArt();
    const pepper = [[-88, 110, 34], [-14, 78, 30], [62, 116, 36], [-54, 190, 36], [26, 192, 32], [106, 196, 28]].map(([x, y, r]) => o(x!, y!, r!, r!, K) + burst(x!, y!, r! * 0.25, r! * 0.8, 0, 330, 7, 8, D)).join('');
    return p('M0 0H1080V1350H0Z', T) + burst(540, 700, 640, 900, 0, 356, 60, 34, D) +
      words(60, 128, 'Everyone in this packet', 80, F, K) + words(60, 214, 'knows each other', 80, F, K) +
      thread(798, 292, 288, 840, 10) + thread(284, 318, 796, 826, 10) +
      suspect(284, 304, -4, 'Ginger', 'used to be close to Clove', ginger, B) + suspect(798, 278, 3, 'Clove', 'does not discuss Ginger', clove, M) +
      suspect(288, 826, 3, 'Cardamom', 'was there. Heard nothing.', cardamom, C.R) + suspect(796, 812, -3, 'Pepper', 'started it', pepper, B) +
      thread(284, 318, 798, 292, 60) + thread(288, 840, 796, 826, 50) +
      pin(284, 318) + pin(798, 292) + pin(288, 840) + pin(796, 826);
  })(),

  'who-said-it-2': (() => {
    seed(19);
    const cutThread = tube(bz(330, 700, 420, 860, 470, 850, 500, 800), [11, 10, 5], V, 24) + tube(bz(750, 640, 690, 800, 620, 830, 590, 770), [11, 10, 5], V, 24) + cut([[500, 800, 516, 770, 5], [498, 802, 486, 776, 5], [590, 770, 578, 744, 5], [592, 768, 606, 744, 5]], V);
    return p('M0 0H1080V1350H0Z', M) + p('M0 0H560L500 1350H0Z', B) + words(60, 170, 'You couldn’t', 116, F, K) + words(60, 292, 'get a cardamom', 116, F, K) + words(60, 414, 'between them.', 116, F, K) +
      cutThread + t('translate(262 640) rotate(-9) scale(1.62)', t('translate(8 10)', gingerArt()) ) + t('translate(806 560) rotate(8) scale(1.6)', cloveArt()) +
      words(252, 1130, 'Ginger', 92, F, K, { a: 'middle' }) + words(810, 1130, 'Clove', 92, F, K, { a: 'middle' }) + words(540, 1268, 'Now they don’t even steep together.', 50, F, K, { a: 'middle' });
  })(),

  'who-said-it-3': (() => {
    seed(29);
    return p('M0 0H1080V1350H0Z', V) + burst(540, 830, 420, 1100, 0, 356, 34, 40, '#8E1C45') + p('M0 1190L1080 1168V1350H0Z', K) +
      words(60, 196, 'And Milk?', 172, F, W) + words(64, 300, 'Milk doesn’t live here.', 74, F, W) +
      glass(540, 480, 420, 700, 1) + steam(470, 440, 90, W, 17) + steam(600, 440, 90, W, 17) + words(540, 1286, '“Just visiting.” Every day. At eleven.', 52, F, B, { a: 'middle' });
  })(),

  'half-a-cup': (() => {
    seed(5);
    return p('M0 0H1080V1350H0Z', B) + p('M0 1130L1080 1108V1350H0Z', T) + comb(ln(10, 1150, 1070, 1130), ln(20, 1186, 1080, 1166), 32, 13, D) +
      words(60, 236, 'only half a', 176, F, K) + words(60, 412, 'cup for me', 176, F, K) +
      p('M90 1160L360 1152L330 1192L110 1196ZM396 1160L690 1150L664 1192L420 1196ZM730 1154L1034 1144L1006 1188L756 1192Z', K) +
      glass(214, 760, 232, 392, 0.5) + glass(536, 716, 254, 436, 0.86) + glass(874, 664, 280, 484, 1.06) + p('M1000 676Q1034 740 1012 806Q990 764 992 684Z', D) + o(1010, 850, 13, 20, D) + steam(182, 720, 120, W, 13) + steam(500, 672, 140, W, 15) + steam(832, 618, 130, W, 17) +
      words(214, 1276, '9:10', 58, F, K, { a: 'middle' }) + words(536, 1272, '9:12', 58, F, K, { a: 'middle' }) + words(874, 1266, '9:13', 58, F, K, { a: 'middle' });
  })(),

  biscuit: (() => {
    seed(11);
    // The biscuit goes down like the sun.
    const biscuit = o(556, 922, 330, 330, K) + o(540, 906, 330, 330, D) + o(540, 906, 306, 306, T) + burst(540, 906, 306, 330, 0, 356, 48, 26, D) + Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * Math.PI * 2; return o(540 + Math.cos(a) * 226, 906 + Math.sin(a) * 226, 13, 13, K); }).join('') + burst(540, 906, 60, 150, 0, 340, 12, 24, K) + o(540, 906, 34, 34, K);
    return p('M0 0H1080V1920H0Z', G) + burst(540, 920, 400, 1200, 178, 362, 15, 90, K) + biscuit +
      p('M60 1010Q540 940 1020 1010L920 1920H160Z', A) + p('M96 1040Q540 976 984 1040L888 1920H192Z', D) + p('M96 1040Q300 1010 380 1062Q540 1012 700 1062Q800 1010 984 1040Q860 1110 700 1092Q540 1130 380 1092Q220 1110 96 1040Z', B) + cres(bz(300, 1120, 460, 1160, 640, 1160, 790, 1116), 16, T) +
      [250, 440, 640, 830].map((x) => p(`M${x - 20} 1200L${x + 22} 1200L${540 + (x - 540) * 0.82 + 16} 1920L${540 + (x - 540) * 0.82 - 14} 1920Z`, K, 'opacity=".8"')).join('') + p('M40 996L1040 996L1034 1034L48 1034Z', W) + p('M330 1000Q540 972 750 1000L744 1038H336Z', D) +
      words(540, 238, 'The biscuit', 164, F, W, { a: 'middle' }) + words(540, 410, 'fell in.', 164, F, W, { a: 'middle' }) +
      t('rotate(-3 300 1480)', card(96, 1392, 420, 180, K, 10) + card(84, 1378, 420, 180, W, 10) + words(294, 1498, 'Rescue', 96, F, K, { a: 'middle' })) + t('rotate(2.5 780 1500)', card(576, 1420, 420, 180, K, 10) + card(564, 1406, 420, 180, B, 10) + words(774, 1526, 'Respect', 96, F, K, { a: 'middle' }));
  })(),
};
