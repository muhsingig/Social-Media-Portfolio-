/* Jaldi: everything leans forward and nothing waits to be fully in the picture. Big flat shapes, hard cuts, no full stops. */
import { C, FONT, o, p, seed, t, words } from './kit.ts';
const { G, T, B, W, K, D } = C;
const F = FONT.jaldi;
const say = (x: number, y: number, s: string, size: number, c: string, a: 'start' | 'middle' | 'end' = 'start', ls = 0) => words(x, y, s, size, F, c, { a, i: true, w: 800, ls });
const st = (d: string, c: string, w: number, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${x ? ` ${x}` : ''}/>`;
/** A slab of speed: a rectangle that has already left. */
const slab = (x: number, y: number, w: number, h: number, c: string, lean = 0.24) => p(`M${Math.round(x + h * lean)} ${y}h${w}l${Math.round(-h * lean)} ${h}h${-w}z`, c);

/** The shoe, side on, running right. About 800 wide. */
const UPPER = 'M38 310C28 250 40 192 46 150C48 112 34 86 40 58C46 36 72 34 88 50C122 86 190 94 236 64L304 6C322-8 348 0 358 22L392 84C430 122 480 146 530 162C612 184 700 188 756 234C784 257 796 282 794 312L560 330Z';
const HOLE = 'M26 306C36 260 38 200 46 150C48 112 34 86 40 58C46 36 72 34 88 50C122 86 190 94 236 64L304 6C322-8 348 0 358 22L392 84C430 122 480 146 530 162C612 184 700 188 756 234C780 254 794 274 806 296C818 314 806 344 780 364C748 386 700 398 640 398H84C40 398 14 366 26 306Z';
const shoe = (x: number, y: number, s: number, r: number, laces = true, trim: string = G) => t(`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(-410 -200)`,
  // The far side of the collar, then the sole, then the upper.
  p('M58 42C120 20 210 34 262 34L304 6L250 100C180 124 100 110 66 74Z', K) +
  p('M18 330C18 312 28 298 46 298L560 316C660 318 740 312 794 292C814 292 820 316 806 338C780 376 720 398 640 398H84C40 398 16 372 18 330Z', W) +
  p('M22 356C32 372 52 378 84 378H640C708 378 762 364 796 336L806 338C780 376 720 398 640 398H84C50 398 28 382 22 356Z', K) + [96, 172, 248, 324, 400, 476, 552, 628].map((q) => p(`M${q} 382h42l-8 16h-42z`, T)).join('') +
  p(UPPER, T) + p('M38 310C32 276 34 246 38 218C130 272 300 280 430 262C510 254 560 290 600 326L560 330Z', D) +
  p('M612 326C606 268 632 214 690 198C714 206 738 218 756 234C784 257 796 282 794 312C740 326 670 328 612 326Z', W) + p('M611 300C680 304 750 298 792 284L794 312C740 326 670 328 612 326Z', B) +
  p('M40 58C46 36 72 34 88 50L104 66L98 158L42 176L46 150C48 112 34 86 40 58Z', trim) + p('M58 84L84 90L82 140L58 146Z', B) +
  p('M252 52L304 6C322-8 348 0 358 22L392 84C430 122 480 146 530 162L500 212C420 192 348 152 300 112Z', trim) + p('M304 6C322-8 348 0 358 22L370 44L318 60L276 31Z', B) +
  p('M186 304L262 118L312 146L250 306ZM282 308L336 162L386 184L342 309Z', B) +
  [[318, 112, 384, 66], [354, 138, 418, 96], [394, 162, 452, 122], [436, 182, 490, 144]].map(([a, b, c, d]) => p(`M${a} ${b}L${c} ${d}L${c! + 14} ${d! + 13}L${a! + 16} ${b! + 19}Z`, W)).join('') +
  (laces ? st('M352 92C300 6 216-44 96-40M356 88C290 40 200-90 28-104', K, 27, 'stroke-linecap="square"') + st('M352 92C300 6 216-44 96-40M356 88C290 40 200-90 28-104', W, 15, 'stroke-linecap="square"') + st('M112-41L92-40M46-102L24-104', T, 15, 'stroke-linecap="square"') : ''));
/** A bit of cardboard that has had enough. */
const bits = (a: number[][], c: string) => p(a.map(([x, y, w, h, k]) => `M${x} ${y}l${w} ${k}l${k} ${h}z`).join(''), c);

export const jaldi: Record<string, string> = {
  'eight-twelve': (() => {
    seed(812);
    return p('M0 0H1080V1920H0Z', G) + p('M0 1180L1080 720V950L0 1410Z', K) +
      say(-40, 846, '8', 1180, B) + slab(602, 330, 172, 172, T) + slab(540, 596, 172, 172, T) +
      say(154, 1908, '12', 1200, B) +
      p('M-20 1176L250 1062L236 1104L-20 1212ZM-20 1258L190 1168L176 1212L-20 1296ZM-20 1346L300 1210L292 1238L-20 1370Z', W) + p('M-20 1222L120 1163L112 1187L-20 1243ZM30 1308L240 1219L234 1237L24 1326Z', T) +
      shoe(560, 930, 0.95, -22, true, K) +
      say(1012, 156, "it's 8:09", 116, W, 'end') + say(988, 266, 'go', 116, W, 'end');
  })(),

  stairs: (() => {
    seed(22);
    // Four flights, each one turning back on the last. The top one ends at the lift door, which is the joke.
    const n = 8; const run = 76; const rise = 39; const X0 = 70; const Y0 = 1500; const H = n * rise;
    const dir = (i: number) => (i % 2 ? 1 : -1); const from = (i: number) => (i % 2 ? X0 : X0 + n * run);
    const flight = (i: number) => {
      const y = Y0 - i * H; const m = dir(i); const x = from(i); let d = `M${x} ${y}`; let tread = '';
      for (let k = 0; k < n; k++) { d += `v${-rise}h${m * run}`; const a = x + m * k * run; const b = y - (k + 1) * rise; tread += `M${a - m * 10} ${b}h${m * (run + 10)}v13h${-m * (run + 10)}z`; }
      return p(`${d}v100L${x} ${y + 100}Z`, i % 2 ? K : G) + p(tread, i % 2 ? T : W);
    };
    const land = (i: number) => { const y = Y0 - i * H; const x = i % 2 ? X0 - 92 : X0 + n * run - 4; return p(`M${x} ${y}h96v100h-96z`, i % 2 ? G : K) + p(`M${x} ${y}h96v13h-96z`, W); };
    const floor = (i: number, c: string) => { const y = Y0 - i * H; return p(`M800 ${y}H1084V${y + 24}H800Z`, c); };
    const shaft = p('M812 -40H1072V1600H812Z', K) + p('M796 -40H814V1600H796ZM1070 -40H1088V1600H1070Z', G) + [0, 1, 3, 4].map((i) => floor(i, W) + say(832, Y0 - i * H - (i ? 24 : 52), String(i), 140, B)).join('');
    const ly = Y0 - 2 * H - 176; const lift = st(`M912 -40V${ly}M972 -40V${ly}`, B, 7) + p(`M894 ${ly - 30}H990V${ly}H894Z`, W) + p(`M822 ${ly}H1062V${ly + 336}H822Z`, T) + p(`M840 ${ly + 66}H1044V${ly + 316}H840Z`, B) + p(`M840 ${ly + 66}H922V${ly + 316}H840ZM962 ${ly + 66}H1044V${ly + 316}H962Z`, W) + p(`M922 ${ly + 66}H962V${ly + 316}H922Z`, K) + [0, 1, 2].map((i) => o(910 + i * 32, ly + 34, 11, 11, K)).join('') + floor(2, W);
    return p('M0 0H1080V1920H0Z', B) + p('M0 0H560L0 1180Z', W) + p('M-10 366L330 200L318 236L-10 396ZM-10 440L200 338L190 368L-10 466Z', T) + p('M60 392L260 294L252 318L56 414Z', K) +
      t('translate(112 0) skewX(-7)', shaft + lift + [0, 2].map(flight).join('') + [1, 3].map(flight).join('') + [1, 2, 3].map(land).join('') + p('M674 252H820V352H674Z', K) + p('M674 252H820V265H674Z', T)) +
      shoe(548, 236, 0.66, -26) +
      p('M0 1546L1080 1450V1920H0Z', T) + p('M0 1546L1080 1450V1474L0 1570Z', K) + say(60, 1700, 'the lift is', 176, K) + say(60, 1850, 'still thinking', 176, K);
  })(),

  'reasons-we-ran': (() => {
    seed(640);
    const cx = 1000; const cy = 3000; const R0 = 2636; const w = 130;
    const lanes = ['no reason at all', 'the 8:12 again', 'left the iron on', 'the last samosa', 'the rain', 'a dog', 'the bus'];
    const y = (r: number, x: number) => cy - Math.sqrt(r * r - (x - cx) ** 2);
    const lineAt = (r: number) => `M-20 ${Math.round(y(r, -20))}A${r} ${r} 0 0 1 1100 ${Math.round(y(r, 1100))}`;
    const on = (r: number, x: number, art: string, k = 1) => t(`translate(${x} ${Math.round(y(r, x))}) rotate(${((Math.asin((x - cx) / r) * 180) / Math.PI).toFixed(1)}) scale(${k})`, art);
    const paw = t('rotate(74)', o(0, 6, 19, 16, K) + o(-22, -12, 8, 11, K, -20) + o(-8, -24, 8, 12, K, -6) + o(9, -24, 8, 12, K, 8) + o(23, -10, 8, 11, K, 24));
    const drop = p('M22-40C22-8 14 18-8 18C-28 16-26-10 22-40Z', G);
    const train = p('M-70 40L-62-14Q-58-34-36-34H300V40Z', W) + p('M-68 22H300V34H-69Z', G) + p('M-50-18H-22V8H-54ZM-8-18H40V8H-8ZM54-18H102V8H54ZM116-18H164V8H116ZM178-18H226V8H178Z', K) + p('M-74 44H300V52H-74Z', K);
    let out = '';
    lanes.forEach((s, i) => {
      const r = R0 - (i + 1) * w + 29; const lane = 7 - i; const x0 = [92, 92, 92, 92, 96, 190, 606][i]!;
      out += `<path id="jaldi-lane-${lane}" d="M${x0} ${Math.round(y(r, x0))}A${r} ${r} 0 0 1 1100 ${Math.round(y(r, 1100))}" fill="none"/><text font-family="${F}" font-size="124" font-style="italic" font-weight="800" fill="${K}"><textPath href="#jaldi-lane-${lane}"><tspan fill="${G}">${lane}</tspan><tspan dx="34">${s}</tspan></textPath></text>`;
    });
    const mid = (i: number) => R0 - (i + 0.5) * w;
    const samosa = p('M-58 36Q-68 28-60 14L-10-44Q0-54 10-44L60 14Q68 28 58 36Q0 50-58 36Z', B) + p('M-60 14Q0 32 60 14Q68 28 58 36Q0 50-58 36Q-68 28-60 14Z', W) + p([-44, -26, -8, 10, 28, 46].map((q) => `M${q - 4} ${q < -30 || q > 30 ? 23 : 27}l9 1l-4 15h-6z`).join('') + 'M-8-30L4-34L-12 8ZM14-14L22-10L20 10Z', D);
    const iron = p('M-70 34Q-60-14 10-16H46L66 34ZM-34-22Q-30-48 4-48H52L62-16H48L42-34H6Q-14-34-16-20Z', K) + p('M-70 38H67L69 46H-72Z', W);
    return p('M0 0H1080V1350H0Z', G) + p(`${lineAt(R0)}V1350H-20Z`, T) + p(`${lineAt(R0 - 7 * w)}V1360H-20Z`, B) + Array.from({ length: 8 }, (_, i) => st(lineAt(R0 - i * w), W, 9)).join('') + out +
      [580, 672, 764, 856, 948, 1040].map((x, i) => on(mid(5) + (i % 2 ? 22 : -22), x, paw)).join('') + [610, 690, 760, 840, 910, 990].map((x, i) => on(mid(4) + [12, -20, 20, -8, 18, -18][i]!, x, drop, 0.95)).join('') +
      on(mid(3), 950, samosa, 0.98) + on(mid(2) - 4, 900, iron, 0.96) + on(mid(1) - 2, 878, train) + on(mid(0) - 2, 958, shoe(0, 0, 0.225, -8, false)) +
      say(60, 172, 'reasons we', 188, B) + say(60, 326, 'ran this week', 188, B);
  })(),

  'size-8': (() => {
    seed(88);
    const front = t('translate(540 752) rotate(-10) skewX(-10)', p('M-392 -206H392V212H-392Z', K, 'transform="translate(20 24)"') + p('M-392 -206H392V212H-392Z', G) + p('M-392 180H392V212H-392Z', B) + t('translate(-344 -172) scale(.83)', p(HOLE, K) + t('translate(17 16) scale(.966)', p(HOLE, T))));
    const lid = t('translate(846 482) rotate(17) skewX(-14)', p('M-236 -86H236V44H-236Z', W) + p('M-236 44H236V92H-236Z', B) + p('M236 -86L262 -66V108L236 92Z', K) + say(0, 16, 'jaldi', 124, G, 'middle'));
    const end = t('translate(136 580) rotate(-38) skewX(12)', p('M-112 -118H122V112H-112Z', K) + p('M-122 -128H112V102H-122Z', G) + p('M-92 -98H82V72H-92Z', W) + say(-6, 30, '8', 150, K, 'middle') + p([0, 12, 22, 40, 48, 64, 82, 92, 108, 122].map((q, i) => `M${-68 + q} 44h${i % 3 ? 5 : 9}v18h${i % 3 ? -5 : -9}z`).join(''), K));
    const floor = t('translate(660 1010) rotate(9)', p('M-250 -40L210 -40L250 30L-226 30Z', K) + p('M-250 -52L210 -52L250 18L-226 18Z', B));
    const tissue = p('M190 900L60 1010L214 1000L196 1092L330 1010L420 1060L460 900Z', W) + p('M214 1000L196 1092L300 960Z', C.A) + p('M330 560L262 408L372 470L404 366L486 470L600 372L604 520L748 470L690 640ZM700 860L860 830L812 916L960 930L842 990L900 1066L742 1010L690 1080L640 960Z', W) + p('M404 366L486 470L452 560ZM600 372L604 520L560 580ZM860 830L812 916L742 900ZM900 1066L842 990L760 960Z', C.A);
    return p('M0 0H1080V1350H0Z', T) + say(-22, 338, 'size 8', 520, K) + tissue + floor + front + end + lid +
      bits([[980, 640, 50, 40, 18], [1000, 760, 30, 34, -16], [70, 800, -40, 40, 26], [60, 930, 40, 46, -20]], K) + bits([[934, 700, 26, 30, 12], [36, 720, 30, 24, 14], [940, 838, 60, 30, -16], [580, 1050, 34, 34, 12]], B) +
      say(236, 1312, 'is gone', 330, W);
  })(),
};
