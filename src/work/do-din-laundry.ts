/* Do Din Laundry: painted by the man two shops down, with one tin of blue, one of white and the end of a red. */
import { C, FONT, bz, cut, o, p, seed, t, tube, words } from './kit.ts';
const { L, B, W, V } = C;
const F = FONT.dodin;
const H = FONT.hindi;
const N = '#12405A'; /* the same blue before it is let down with white */
const S = '#5BA3BA'; /* the same blue after */

/** Its own small dice, so a brush never lands the same way twice but every build is the same. */
let q = 1;
const dice = (n: number) => { q = n; seed(n); };
const r = (a: number) => { q = (q * 48271) % 2147483647; return (q / 2147483647 - 0.5) * 2 * a; };
const n = (v: number) => Math.round(v);
const box = (x: number, y: number, w: number, h: number, fill: string) => p(`M${x} ${y}h${w}v${h}h${-w}Z`, fill);

/** One pull of a flat brush. It lands square, wanders a little and runs dry in fingers at the far end. */
const pull = (x1: number, y1: number, x2: number, y2: number, w: number, fill: string, dry = 1, gap = '') => {
  const l = Math.hypot(x2 - x1, y2 - y1); const ux = (x2 - x1) / l; const uy = (y2 - y1) / l;
  const at = (a: number, b: number) => `${n(x1 + ux * a - uy * b)} ${n(y1 + uy * a + ux * b)}`;
  const steps = Math.max(3, n(l / 130)); const up: string[] = []; const down: string[] = [];
  for (let i = 0; i <= steps; i++) { const a = (l * i) / steps; up.push(at(a, -w / 2 + r(w * 0.05))); down.unshift(at(a, w / 2 + r(w * 0.05))); }
  const tip: string[] = []; const k = Math.max(4, n(w / 9));
  for (let i = 0; i <= k; i++) { const b = -w / 2 + (w * i) / k; tip.push(at(l + (i % 2 ? w * 0.05 : w * 0.2 + r(w * 0.2)) * dry, b)); }
  const heel = [at(-w * 0.06, w * 0.3), at(w * 0.03, w * 0.1), at(-w * 0.09, -w * 0.18)];
  let d = `M${up.join('L')}L${tip.join('L')}L${down.join('L')}L${heel.join('L')}Z`;
  let s = '';
  if (gap) { d = d.trim(); for (let i = 0; i < 4; i++) { const b = r(w * 0.36); const a = l * (0.62 + r(0.08)); s += `M${at(a, b)}L${at(l * 1.02, b - w * 0.02)}L${at(l * 1.02, b + w * 0.025)}Z`; } }
  return p(d, fill) + (s ? p(s, gap) : '');
};
/** A border is four pulls. The corners overlap because the painter was talking. */
const border = (x: number, y: number, w: number, h: number, k: number, fill: string) => pull(x - k * 0.4, y, x + w + k * 0.2, y + r(3), k, fill, 0.6) + pull(x + w, y - k * 0.4, x + w + r(3), y + h + k * 0.2, k, fill, 0.6) + pull(x + w + k * 0.4, y + h, x - k * 0.2, y + h + r(3), k, fill, 0.6) + pull(x, y + h + k * 0.4, x + r(3), y - k * 0.2, k, fill, 0.6);

/** Letters that do not quite sit on the line. */
const hop = (s: string, k: number) => { let last = 0; return [...s].map((c) => { if (c === ' ') return c; const d = n(r(k)); const m = d - last; last = d; return `<tspan dy="${m}">${c}</tspan>`; }).join(''); };
type Opt = { a?: 'start' | 'middle' | 'end'; r?: number; hop?: number; deep?: number; shade?: string; rim?: string; rimW?: number; f?: string; w?: number };
/** Sign lettering, back to front: a solid shade falling down and to the left, a line of bare ground, then the face. */
const sign = (x: number, y: number, s: string, size: number, fill: string, z: Opt = {}) => {
  const f = z.f ?? F; const txt = f === H ? s : hop(s, z.hop ?? size * 0.02); const opt = { a: z.a ?? 'start' as const, ...(z.w ? { w: z.w } : {}) };
  const deep = z.deep ?? 0; let out = '';
  if (deep) { const m = Math.ceil(deep / 3.4); for (let i = 1; i <= m; i++) { const d = Math.round((deep * i * 10) / m) / 10; out += words(x - d, y + d, txt, size, f, z.shade ?? N, opt); } }
  if (z.rim) out += `<g stroke="${z.rim}" stroke-width="${z.rimW ?? 12}" stroke-linejoin="round">${words(x, y, txt, size, f, z.rim, opt)}</g>`;
  out += words(x, y, txt, size, f, fill, opt);
  return z.r ? t(`rotate(${z.r} ${x} ${y})`, out) : out;
};
/** The same sock that hangs out of the suitcase on the front page. Nobody has noticed. */
const sock = (tr: string) => t(tr, p('M-34 -40L40 -36L42 96C44 112 56 122 82 126C112 132 112 176 76 180C30 184 -22 178 -28 126Z', N) + p('M-34 -40L32 -38L34 98C36 116 50 124 76 128C102 134 102 168 74 170C30 174 -20 168 -26 122Z', W) +
  p('M-32 14L33 16L33 32L-31 30ZM-30 46L34 48L34 64L-29 62ZM-28 78L34 80L35 96L-27 94Z', V) + p('M66 126L76 128C102 134 102 168 74 170L62 171C74 158 76 140 66 126Z', V) + cut([[-20, 130, 20, 158, 9, -4]], N));

/** Something spilt: a wobbling pool with arms, and drops that got away. */
const splat = (x: number, y: number, R: number, arms: number, fill: string) => {
  const pts = Array.from({ length: arms * 2 }, (_, i) => { const a = (i / (arms * 2)) * Math.PI * 2; const m = i % 2 ? R * (0.62 + r(0.08)) : R * (1.02 + r(0.26)); return [x + Math.cos(a) * m * 1.15, y + Math.sin(a) * m * 0.86] as [number, number]; });
  const mid = (a: [number, number], b: [number, number]) => `${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}`;
  let d = `M${mid(pts.at(-1)!, pts[0]!)}`; pts.forEach((c, i) => { d += `Q${n(c[0])} ${n(c[1])} ${mid(c, pts[(i + 1) % pts.length]!)}`; });
  return p(d + 'Z', fill) + [[1.5, -0.5, 0.13], [-1.5, 0.35, 0.1], [1.25, 0.72, 0.09], [-1.2, -0.75, 0.08], [1.85, -0.2, 0.06]].map(([a, b, c]) => o(x + a! * R, y + b! * R, R * c! * 1.2, R * c!, fill)).join('');
};
/** Something folded, in a pile, seen from the front: the fold is on the left, the loose edges on the right. */
const fold = (x: number, y: number, w: number, h: number, c: string, line: string, trim = '') => p(`M${x + h * 0.5} ${y}Q${x + w * 0.5} ${y - 12} ${x + w} ${y + 4}L${x + w - 8} ${y + h * 0.48}L${x + w + 12} ${y + h * 0.54}L${x + w} ${y + h}Q${x + w * 0.5} ${y + h + 6} ${x + h * 0.5} ${y + h}Q${x - h * 0.12} ${y + h * 0.96} ${x} ${y + h * 0.46}Q${x + h * 0.02} ${y} ${x + h * 0.5} ${y}Z`, c) + (trim ? p(`M${x + w * 0.2} ${y - 5}h36l5 ${h + 8}h-36ZM${x + w * 0.2 + 58} ${y - 5}h15l5 ${h + 8}h-15Z`, trim) : '') +
  p(`M${x + w - 10} ${y + h * 0.5}Q${x + w * 0.5} ${y + h * 0.36} ${x + h * 0.7} ${y + h * 0.42}Q${x + h * 0.44} ${y + h * 0.5} ${x + h * 0.7} ${y + h * 0.6}Q${x + w * 0.3} ${y + h * 0.63} ${x + w * 0.46} ${y + h * 0.62}Q${x + h} ${y + h * 0.56} ${x + h * 0.74} ${y + h * 0.5}Q${x + w * 0.5} ${y + h * 0.46} ${x + w - 10} ${y + h * 0.5}Z`, line);
const tack = (x: number, y: number) => o(x - 4, y + 6, 15, 15, N) + o(x, y, 15, 15, V) + cut([[x - 7, y - 1, x + 5, y - 8, 6]], W);

/** dy is how far down the shirt the iron still is. scripts/reels.mjs films it. */
export function oneShirt(dy = 0) {
    dice(94);
    const c = 330; // the buttons run down here
    const painted = sign(724, 1590, '94', 330, W, { a: 'middle', deep: 18, rim: S, rimW: 12 }) + sign(724, 1722, 'seconds', 94, N, { a: 'middle' });
    const crease = (list: number[][], col: string) => list.map(([x, y, x2, y2, w], i) => { const b = i % 2 ? 0.22 : -0.22; const dx = x2! - x!; const dy = y2! - y!; return tube(bz(x!, y!, x! + dx * 0.3 - dy * b, y! + dy * 0.3 + dx * b, x! + dx * 0.7 - dy * b, y! + dy * 0.7 + dx * b, x2!, y2!), [2, w! * 0.9, w! * 1.3, w! * 0.7, 0], col, 14); }).join('');
    const iron = t('translate(724 1010)', p('M-14 -404Q176 -196 196 60L186 262Q0 290 -204 262L-214 60Q-190 -196 -14 -404Z', N) + p('M0 -420Q190 -210 206 50L196 244Q0 270 -196 244L-206 50Q-190 -210 0 -420Z', W) + p('M0 -330Q132 -160 152 50L146 206Q0 226 -146 206L-152 50Q-132 -160 0 -330Z', V) + p('M0 -330Q132 -160 152 50L146 206Q112 212 78 216Q110 20 0 -330Z', '#9E2348') +
      p('M-52 -96Q-52 -150 0 -150Q52 -150 52 -96L46 196Q0 212 -46 196Z', N) + p('M-34 -104Q-34 -134 0 -134Q34 -134 34 -104L30 176Q0 186 -30 176Z', B) + cut([[-16, -100, -12, 150, 14]], W) + o(0, -212, 26, 26, W) + cut([[0, -212, 12, -232, 8]], N) + o(-60, 226, 9, 9, S) + o(60, 226, 9, 9, S));
    return box(0, 0, 1080, 1920, B) +
      p(`M${c - 190} 520L${c - 420} 640V1920H1100V1010L1010 720L${c + 420} 600L${c + 170} 500Z`, L) +
      crease([[40, 760, 250, 980, 20], [30, 1080, 260, 1010, 16], [60, 1290, 280, 1420, 22], [20, 1580, 230, 1500, 16], [70, 1700, 290, 1830, 20], [420, 720, 520, 900, 16], [396, 1120, 500, 1040, 14], [390, 1330, 500, 1450, 18], [400, 1720, 500, 1640, 14], [960, 800, 1060, 1010, 20], [970, 1240, 1070, 1160, 14], [980, 1440, 1080, 1570, 20], [960, 1800, 1070, 1720, 16]], N) + crease([[60, 900, 200, 1040, 9], [70, 1420, 230, 1380, 8], [410, 1230, 490, 1290, 8], [980, 960, 1050, 1060, 9], [410, 1560, 490, 1520, 8], [990, 1660, 1070, 1620, 8]], S) +
      box(530, 1000 + dy, 388, 920, S) + p(`M530 ${1000 + dy}h10V1920h-10ZM908 ${1000 + dy}h10V1920h-10Z`, W) +
      box(c - 34, 590, 68, 1330, L) + pull(c - 36, 580, c - 34, 1940, 8, N, 0) + pull(c + 34, 580, c + 36, 1940, 8, N, 0) + [760, 1010, 1260, 1510, 1760].map((y) => o(c - 3, y + 4, 19, 19, N) + o(c, y, 18, 18, W) + o(c - 5, y, 3, 3, N) + o(c + 5, y, 3, 3, N)).join('') +
      p(`M${c - 188} 478Q${c} 420 ${c + 178} 470Q${c + 132} 560 ${c} 598Q${c - 132} 564 ${c - 188} 478Z`, N) + p(`M${c - 186} 478L${c - 236} 580L${c - 76} 716L${c} 594Q${c - 130} 560 ${c - 186} 478ZM${c + 176} 470L${c + 226} 570L${c + 80} 716L${c} 594Q${c + 130} 556 ${c + 176} 470Z`, S) + p(`M${c - 226} 572L${c - 78} 698L${c - 6} 588l6 10L${c - 76} 724L${c - 240} 584ZM${c + 216} 562L${c + 82} 698L${c + 6} 588l-6 10L${c + 80} 724L${c + 230} 576Z`, N) +
      // While the iron is still below, the words are not there yet.
      (dy ? painted + box(530, 1000, 388, 260 + dy, L) : '') + tube(bz(724, 1240 + dy, 760, 1420 + dy, 1010, 1220 + dy * 0.6, 1120, 1330), [22, 18, 18], N) + t(`translate(0 ${dy})`, iron) + (dy ? '' : painted) +
      sign(72, 216, 'How we iron', 172, L, { deep: 15, rim: B, rimW: 11 }) + sign(72, 384, 'a shirt', 172, L, { deep: 15, rim: B, rimW: 11 });
  }

export const doDinLaundry: Record<string, string> = {
  stains: (() => {
    dice(41);
    const row = (y: number, name: string, num: string, a: number, b: number, deep: number) => sign(104, y, name, a, L, { deep, rim: B, rimW: deep * 0.8 }) + sign(976, y, num, b, L, { a: 'end', deep, rim: B, rimW: deep * 0.8 });
    const scallop = Array.from({ length: 14 }, (_, i) => o(47 + i * 76, 384 + r(3), 38, 34 + r(3), L)).join('') + Array.from({ length: 14 }, (_, i) => o(47 + i * 76, 386 + r(3), 9, 9, B)).join('');
    const kiss = t('translate(590 1112) rotate(-9)', p('M-74 -2Q-44 -34 -20 -34Q-8 -34 0 -25Q8 -35 21 -34Q46 -32 76 -4Q38 -14 0 -9Q-38 -14 -74 -2ZM-70 6Q-36 -4 0 0Q38 -4 70 5Q42 38 0 38Q-42 38 -70 6Z', V) + cut([[-42, -24, -36, -8, 6], [-22, -32, -18, -8, 6], [24, -32, 20, -8, 6], [44, -24, 38, -8, 6], [-34, 28, -26, 4, 7], [-8, 36, -6, 6, 6], [14, 36, 12, 6, 6], [38, 26, 30, 4, 7]], B));
    return box(0, 0, 1080, 1350, B) + box(0, 0, 1080, 386, L) + scallop +
      sign(84, 176, 'Stains we', 150, B, { deep: 15 }) + sign(84, 326, 'have lost to', 150, W, { deep: 15 }) +
      o(906, 138, 100, 94, W) + o(909, 136, 86, 81, V) + words(909, 153, 'धुलाई', 58, H, W, { a: 'middle', w: 800 }) +
      row(694, 'Haldi', '37', 236, 312, 22) + pull(112, 744, 560, 736, 13, W) + row(886, 'Ink', '12', 160, 200, 14) + splat(600, 834, 66, 8, N) + row(1034, 'Paan', '9', 128, 150, 11) + splat(596, 990, 48, 9, V) +
      sign(104, 1154, 'Lipstick', 100, V) + kiss + sign(976, 1154, '1', 112, V, { a: 'end' }) +
      box(0, 1206, 1080, 144, L) + pull(-20, 1208, 1090, 1205, 12, W, 0.2) + words(540, 1288, 'Do Din Laundry, near Matunga station', 50, F, B, { a: 'middle' });
  })(),

  'one-sock': (() => {
    dice(14);
    const gone = [1, 4, 5]; const lean = [2.4, 0, -1, 1.6, 0, 0, -3.4];
    const tabs = lean.map((a, i) => { const x = n(98 + i * 126.4); return gone.includes(i) ? p(`M${x} 1066h127l-8 22l-20 -9l-24 15l-32 -12l-20 11l-22 -10Z`, B) : t(`rotate(${a} ${x + 63} 1070)`, box(x - 3, 1078, 122, 206, N) + box(x + 3, 1066, 120, 210, B) + words(x + 78, 1254, 'It’s mine', 48, F, L, { r: -90 })); }).join('');
    const bricks = Array.from({ length: 13 }, (_, i) => { const y = 20 + i * 108; return pull(-20, y, 1090, y + r(5), 6, N, 0.2) + [0, 1, 2, 3, 4].map((k) => pull(60 + (i % 2) * 112 + k * 224, y, 60 + (i % 2) * 112 + k * 224 + r(4), y + 106, 6, N, 0.2)).join(''); }).join('');
    const peg = t('translate(480 462) rotate(-5)', p('M-36 -58L30 -58L22 74L-28 74Z', N) + p('M-28 -62L-3 -62L-2 64L-21 64ZM5 -62L30 -62L24 64L4 64Z', B) + p('M-32 -14H34V-1H-32Z', S));
    return box(0, 0, 1080, 1350, L) + bricks + p('M88 72L974 80L970 1088L90 1088Z', N) + p('M98 58L984 66L982 1074L98 1074Z', B) + tabs +
      sign(146, 296, 'Lost', 286, L, { deep: 24, rim: B, rimW: 15 }) + sign(722, 206, 'one', 120, V, { hop: 4 }) + sign(716, 306, 'sock', 120, V, { hop: 4 }) +
      pull(150, 380, 930, 374, 22, W, 0.3) + box(150, 392, 780, 500, L) + pull(150, 892, 934, 896, 22, W, 0.3) + Array.from({ length: 5 }, (_, i) => pull(176, 490 + i * 88, 270 + (i % 2) * 40, 490 + i * 88, 8, S, 1) + pull(904, 490 + i * 88, 810 - (i % 2) * 40, 490 + i * 88, 8, S, 1)).join('') +
      pull(150, 446, 930, 452, 8, W, 0) + sock('translate(488 540) rotate(-5) scale(2.16)') + peg + words(540, 1010, 'Left foot. Last seen Tuesday.', 62, F, N, { a: 'middle' }) + tack(132, 92) + tack(950, 98);
  })(),

  'one-shirt': oneShirt(),

  'todays-wait': (() => {
    dice(24);
    const tag = p('M296 196L770 176L964 356L984 1572L86 1590L104 376Z', N) + p('M310 180L784 160L978 340L998 1556L100 1574L118 360Z', B) +
      p('M330 216L768 198L940 358L958 1518L140 1534L156 376Z M340 228L166 382L150 1524L948 1508L930 362L764 209Z', L, 'fill-rule="evenodd"') + o(546, 296, 58, 56, W) + o(546, 296, 34, 33, L) +
      words(548, 486, 'दो दिन', 128, H, N, { a: 'middle', w: 800 }) + pull(220, 530, 876, 524, 9, L) +
      words(212, 690, 'Today', 150, F, L) + words(250, 892, 'two', 236, F, L) + pull(214, 850, 640, 790, 34, V, 1, B) + pull(236, 890, 626, 838, 26, V, 1, B) +
      sign(540, 1244, 'four', 440, V, { a: 'middle', deep: 22, rim: B, rimW: 15, r: -4 }) + words(880, 1452, 'days', 150, F, L, { a: 'end' });
    return box(0, 0, 1080, 1920, L) + border(34, 34, 1012, 1900, 14, W) +
      fold(96, 1836, 890, 110, B, L, L) + fold(60, 1736, 950, 104, S, N) + sock('translate(812 1764) rotate(4) scale(.86)') + fold(84, 1632, 900, 108, W, S, V) + p('M452 1622L540 1618L506 1694L440 1674ZM548 1618L636 1624L650 1676L582 1694Z', N) + p('M452 1616L540 1612L508 1684L444 1664ZM548 1612L636 1618L646 1666L580 1684Z', S) + o(545, 1712, 11, 11, N) + o(545, 1709, 10, 10, S) +
      t('rotate(2 540 900)', tag) + tube(bz(470, -20, 520, 440, 590, 390, 604, -20), [12, 12], W, 40);
  })(),
};
