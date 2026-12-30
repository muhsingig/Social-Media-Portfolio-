/* Fairly National Bank: everything is a banknote. Lines are carved, swell where the shadow is, and are never in a hurry. */
import { C, FONT, bz, ln, o, p, seed, t, words } from './kit.ts';
const { M, K, L, T, W, D } = C;
const F = FONT.bank; const S = FONT.read;
const TINT = '#A5D8C0'; /* mint, one pass darker: the underprint */
const DEEP = '#175A72'; /* lake, one pass darker */
type Pt = [number, number]; type Line = (k: number) => Pt;
const TAU = Math.PI * 2;
const num = (a: number[]) => a.map((n) => String(Math.round(n * 10) / 10)).join(' ').replace(/ -/g, '-');

/** A smooth carved line through any curve, stored as short relative steps. */
const sm = (G: Line, n: number) => {
  const h = 1 / n; const e = 1e-3; const q = (k: number): Pt => { const a = G(k - e); const b = G(k + e); return [((b[0] - a[0]) / (2 * e)) * h / 3, ((b[1] - a[1]) / (2 * e)) * h / 3]; };
  let [x, y] = G(0).map((v) => Math.round(v * 10) / 10) as Pt; let d = `M${num([x, y])}`;
  for (let i = 1; i <= n; i++) {
    const P = G(i * h); const v = q(i * h); const ex = Math.round((P[0] - x) * 10) / 10; const ey = Math.round((P[1] - y) * 10) / 10; const c2 = [P[0] - v[0] - x, P[1] - v[1] - y];
    if (i === 1) { const u = q(0); d += `c${num([u[0], u[1], c2[0]!, c2[1]!, ex, ey])}`; } else d += `s${num([c2[0]!, c2[1]!, ex, ey])}`;
    x += ex; y += ey;
  }
  return d;
};
const st = (d: string, c: string, w: number, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}"${x ? ` ${x}` : ''}/>`;
/** Rosette: m copies of an n-petal wave, each turned a little. */
const ros = (cx: number, cy: number, R: number, A: number, n: number, m: number, c: string, w: number, per = 4) =>
  st(Array.from({ length: m }, (_, j) => sm((k) => { const a = k * TAU; const r = R + A * Math.cos(n * a + (j / m) * TAU); return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }, n * per)).join(''), c, w);
/** Security wave: m strands plaited along a straight run. */
const plait = (x0: number, y0: number, x1: number, y1: number, A: number, n: number, m: number, c: string, w: number, beat = 0) => {
  const l = Math.hypot(x1 - x0, y1 - y0); const nx = -(y1 - y0) / l; const ny = (x1 - x0) / l;
  return st(Array.from({ length: m }, (_, j) => sm((k) => { const v = A * (beat ? 0.55 + 0.45 * Math.cos(k * TAU * beat) : 1) * Math.sin(k * TAU * n + (j / m) * TAU); return [x0 + (x1 - x0) * k + nx * v, y0 + (y1 - y0) * k + ny * v]; }, n * 4)).join(''), c, w);
};
/** One line that swells and thins. */
const swell = (G: Line, w: (k: number) => number, n: number) => {
  const a: number[] = []; const b: number[][] = [];
  for (let i = 0; i <= n; i++) { const k = i / n; const u = G(Math.max(0, k - 0.01)); const v = G(Math.min(1, k + 0.01)); const l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; const c = G(k); const h = Math.max(0.25, w(k) / 2); const nx = (-(v[1] - u[1]) / l) * h; const ny = ((v[0] - u[0]) / l) * h; a.push(c[0] + nx, c[1] + ny); b.unshift([c[0] - nx, c[1] - ny]); }
  return `M${num(a)} ${num(b.flat())}Z`;
};
/** Engraved surface: lines run from edge P to edge Q, and tone says how heavy each one is. */
const patch = (P: Line, Q: Line, n: number, tone: (u: number, v: number) => number, c = K, s = 8) => {
  let d = ''; for (let i = 0; i < n; i++) { const v = (i + 0.5) / n; d += swell((k) => { const a = P(k); const b = Q(k); return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; }, (k) => tone(k, v), s); }
  return p(d, c);
};
const box = (x: number, y: number, w: number, h: number, c: string) => p(`M${x} ${y}h${w}v${h}h${-w}z`, c);
const frame = (x: number, y: number, w: number, h: number, c: string, s: number) => st(`M${x} ${y}h${w}v${h}h${-w}z`, c, s);

/** The branch, as it appears on the letterhead. */
const crest = (x: number, y: number, s: number, c: string) => t(`translate(${x} ${y}) scale(${s})`, p('M0 34L50 4L100 34V42H0ZM6 48H94V54H6ZM2 90H98V96H2ZM-4 100H104V108H-4Z', c) + [12, 32, 58, 78].map((q) => p(`M${q} 58h10v28h-10z`, c)).join('') + p('M46 86V66Q50 60 54 66V86Z', c) + o(50, 26, 5, 5, M));

export const fairlyNationalBank: Record<string, string> = {
  'circular-47': (() => {
    seed(47);
    const band = (y: number) => box(30, y, 1020, 104, L) + plait(150, y + 52, 930, y + 52, 40, 12, 6, M, 1.8, 3) + st(`M150 ${y + 8}H930M150 ${y + 96}H930`, M, 2) + [92, 988].map((x) => box(x - 58, y + 4, 116, 96, M) + ros(x, y + 52, 38, 6, 18, 2, L, 1.6, 3) + frame(x - 52, y + 10, 104, 84, L, 2.5) + words(x, y + 64, '47', 34, F, K, { a: 'middle', w: 800 })).join('');
    const clause = (n: number, y: number, a: string[]) => words(100, y, `${n}.`, 34, F, L, { w: 700 }) + a.map((s, i) => words(160, y + i * 42, s, 34, S, K, { w: 520 })).join('');
    const stamp = t('translate(790 996) rotate(-13)', st('M0-176A176 176 0 1 1-.1-176Z', T, 11) + st('M0-158A158 158 0 1 1-.1-158Z', T, 3) + ros(0, 0, 134, 13, 30, 2, T, 3, 3) +
      box(-214, -50, 428, 100, M) + box(-206, -42, 412, 84, T) + words(0, 20, 'Approved', 62, F, K, { a: 'middle', w: 800, fit: 372 }) + words(0, -66, 'Monday', 30, F, D, { a: 'middle', w: 700 }) + words(0, 92, 'in full', 30, F, D, { a: 'middle', w: 700 }));
    return box(0, 0, 1080, 1350, M) +
      ros(656, 540, 296, 60, 14, 5, TINT, 2.6) + ros(656, 540, 176, 58, 10, 5, TINT, 2.6) + ros(656, 540, 76, 40, 6, 4, TINT, 2.6) +
      band(30) + band(1216) + [44, 1036].map((x) => plait(x, 134, x, 1216, 9, 26, 2, L, 2.2)).join('') + st('M60 134V1216M1020 134V1216', K, 2) +
      crest(102, 182, 0.86, K) + words(212, 228, 'Fairly National Bank', 40, F, K, { w: 700 }) + words(212, 272, 'To all nineteen branches, and the one kettle', 30, S, K) + st('M100 306H980M100 313H980', K, 2) +
      words(100, 366, 'Circular No. 47', 32, F, L, { w: 600 }) + words(980, 366, 'FNB 000047', 32, F, D, { a: 'end', w: 600 }) +
      words(92, 580, 'Vibes,', 214, F, K, { w: 800, ls: -6 }) + words(96, 728, 'revised.', 140, F, K, { w: 800, ls: -3 }) + st('M100 762H980', K, 5) + st('M100 772H980', K, 1.6) +
      clause(1, 836, ['The vibe is now good.', 'Until Friday it was', 'adequate.']) + clause(2, 976, ['Staff may say “no', 'worries” between', '11 and 4.']) + clause(3, 1116, ['All worries go on', 'Form 9, in triplicate.']) + stamp;
  })(),

  'we-did-not-call': (() => {
    seed(1931);
    const body = 'M392 640Q396 760 300 860Q196 960 170 1058H910Q884 960 780 860Q684 760 688 640Z';
    const cup = (m: number) => t(`translate(${540 + m * 330} 588) scale(${m} 1)`, p('M-96 -44Q-60 -84 0 -84Q92 -82 104 -10Q112 44 92 70H-92Q-120 20 -96 -44Z', M) + patch(bz(-92, -40, -112, 10, -100, 40, -88, 66), bz(60, -76, 108, -40, 110, 30, 90, 66), 15, (u, v) => 1.6 + 6 * Math.max(0, v - 0.45) + 3 * u, K, 7) + st('M-96-44Q-60-84 0-84Q92-82 104-10Q112 44 92 70H-92Q-120 20-96-44Z', K, 5) + p('M-104 62H104L96 96H-96Z', K) + st('M-92 74H92M-90 84H90', M, 2));
    const handle = p('M196 520Q300 432 540 432Q780 432 884 520L846 588Q760 524 540 524Q320 524 234 588Z', M) + patch(bz(200, 522, 330, 408, 750, 408, 880, 522), bz(236, 586, 350, 502, 730, 502, 844, 586), 11, (u, v) => 1.4 + 6.5 * v * v + 3 * Math.abs(u - 0.5), K, 16) + st('M196 520Q300 432 540 432Q780 432 884 520L846 588Q760 524 540 524Q320 524 234 588Z', K, 5);
    const cx = 540; const cy = 868;
    const holes = Array.from({ length: 10 }, (_, i) => { const a = ((-58 - i * 29) * Math.PI) / 180; const x = cx + 124 * Math.cos(a); const y = cy + 124 * Math.sin(a); return o(x, y, 30, 30, K) + o(x + 1, y + 2, 25, 25, M) + words(Math.round(x), Math.round(y + 11), String((i + 1) % 10), 30, S, K, { a: 'middle', w: 800 }); }).join('');
    const cord = (d: string) => st(d, K, 34) + st(d, M, 25) + st(d, K, 25, 'stroke-dasharray="4 9"');
    const fray = (x: number, y: number, m: number) => [[-20, 74], [-7, 92], [8, 86], [20, 62]].map(([a, l], i) => st(`M${x} ${y + a! * 0.35}q${m * l! * 0.5} ${a! * 0.3} ${m * l!} ${a! + (i % 2 ? -10 : 8)}`, i % 2 ? M : T, 7, 'stroke-linecap="round"')).join('');
    return box(0, 0, 1080, 1350, L) + ros(540, 790, 520, 70, 22, 4, DEEP, 3.4, 3) + ros(540, 790, 370, 80, 14, 4, DEEP, 3.4) +
      words(56, 232, 'it was', 208, F, W, { w: 800, ls: -6 }) + words(56, 410, 'not us.', 208, F, W, { w: 800, ls: -6 }) +
      cord('M880 1040C1010 1040 1040 1120 960 1160C880 1196 780 1170 640 1176') + cord('M-20 1130C120 1200 260 1190 430 1172') + fray(638, 1176, -1) + fray(432, 1172, 1) +
      p(body, M) + patch(bz(394, 650, 396, 800, 220, 880, 176, 1052), bz(686, 650, 684, 800, 860, 880, 904, 1052), 40, (u, v) => 1.2 + 7 * Math.max(0, v - 0.55) * 1.6 + 2.4 * Math.max(0, 0.2 - v) * 5 + 1.6 * u + 0.8, K, 10) + st(body, K, 6) +
      p('M150 1050H930L944 1096H136Z', K) + st('M160 1066H920M156 1080H924', M, 2.4) + p('M400 596H452L470 646H610L628 596H680L700 660H380Z', K) + st('M396 650H684', M, 2.4) +
      o(cx, cy, 178, 178, K) + o(cx, cy, 170, 170, M) + ros(cx, cy, 124, 40, 30, 3, K, 1.5, 3) + st(`M${cx} ${cy - 162}a162 162 0 1 1-.1 0z`, K, 3) + holes + o(cx, cy, 80, 80, K) + o(cx, cy, 74, 74, M) + ros(cx, cy, 60, 9, 24, 3, L, 1.8, 3) + crest(cx - 34, cy - 40, 0.68, K) + p(`M${cx + 118} ${cy + 84}l52 44l-12 14l-58-42z`, K) +
      t('translate(0 66)', handle + cup(-1) + cup(1)) +
      words(60, 1246, 'Times we have rung you for an OTP', 46, S, W, { w: 600 }) + words(60, 1304, 'since 1931: none.', 46, S, W, { w: 600 });
  })(),

  'locker-tour': (() => {
    seed(8);
    // One-point perspective. s is how near something is: 1 at the open locker, 0 at the vanishing point.
    const VX = 1300; const VY = 1060; const A = 1210; const dz = 0.407; const z = (i: number) => 1 + dz * i; const at = (i: number, Y: number): Pt => { const s = 1 / z(i); return [VX - A * s, VY + Y * s]; };
    const quad = (i0: number, Y0: number, i1: number, Y1: number) => `M${num([...at(i0, Y0), ...at(i1, Y0), ...at(i1, Y1), ...at(i0, Y1)])}Z`;
    const rows = [-700, -520, -190, 140, 480, 700];
    const q0 = (i0: number, Y0: number, i1: number, Y1: number) => `M${[...at(i0, Y0), ...at(i1, Y0), ...at(i1, Y1), ...at(i0, Y1)].map(Math.round).join(' ')}Z`;
    let faces = ''; let fine = ''; let marks = ''; let plates = ''; let nums = '';
    for (let i = 11; i >= -1; i--) for (let r = 0; r < 5; r++) {
      if ((i === 0 && r > 0 && r < 4) || (i === 1 && r > 0 && r < 4)) continue;
      const a = rows[r]!; const b = rows[r + 1]!; const h = b - a; const s = 1 / z(i + 0.34);
      faces += q0(i + 0.03, a + 12, i + 0.97, b - 12); if (i > 9) continue;
      fine += q0(i + 0.11, a + 32, i + 0.89, b - 32);
      const n = i < 6 ? Math.max(4, Math.round(h / (24 + Math.max(0, i) * 9))) : 0;
      for (let q = 0; q < n; q++) { const y = a + 44 + ((h - 88) * (q + 0.5)) / n; const u = at(i + 0.68, y); const v = at(i + 0.88, y); marks += `M${num([...u, ...v, v[0], v[1] + 7 / z(i)])}Z`; }
      const py = a + Math.max(88, h * 0.44); plates += q0(i + 0.16, py - 50, i + 0.6, py + 34);
      const [x, y] = at(i + 0.38, py); const size = Math.round(78 * s); const hidden = (i === 1 && r === 4) || i === 3;
      if (i >= 0 && size >= 27 && !hidden) nums += `<g transform="matrix(${i ? 0.52 : 0.62} ${(-((y - VY) / (VX - x)) * 0.6).toFixed(3)} 0 1 ${num([x, y])})">${words(0, Math.round(17 * s), String(41 + r + i * 5), size, F, M, { a: 'middle', w: 700 })}</g>`;
      if (i < 7) for (const e of [0.28, 0.48]) { const k = at(i + e, a + h * 0.79); nums += o(k[0], k[1], 9 * s, 12 * s, K); }
    }
    const wall = p(faces, M) + st(fine, K, 2) + p(marks + plates, K) + nums;
    // Inside the open one: the far wall faces us, the back wall runs away to the left.
    const [x1, y1] = at(1, -520); const [, y2] = at(1, 480); const inside = p(quad(0, -520, 1, 480), K) + p(`M190 ${y1 + 4}H${x1}V${y2 - 4}H190Z`, DEEP) + patch(ln(196, y1 + 10, 196, y2 - 10), ln(x1, y1 + 10, x1, y2 - 10), 22, (_, v) => 1 + 7 * (1 - v), K, 3) + p(`M190 ${y2 - 4}L90 1540L${x1} ${y2}Z`, L);
    const deck = 'M0-400C84-400 110-340 110-270C110-170 98-90 98 0C98 90 110 170 110 270C110 340 84 400 0 400C-84 400-110 340-110 270C-110 170-98 90-98 0C-98-90-110-170-110-270C-110-340-84-400 0-400Z';
    const truck = (y: number) => p(`M-96 ${y - 13}H96V${y + 13}H-96Z`, K) + p(`M-44 ${y - 40}H44V${y + 40}H-44Z`, W) + frameC(-44, y - 40, 88, 80) + [[-30, -26], [30, -26], [-30, 26], [30, 26]].map(([a, b]) => o(a!, y + b!, 6, 6, K)).join('') + [-1, 1].map((m) => p(`M${m * 86 - 24} ${y - 40}Q${m * 86} ${y - 48} ${m * 86 + 24} ${y - 40}V${y + 40}Q${m * 86} ${y + 48} ${m * 86 - 24} ${y + 40}Z`, W) + frameC(m * 86 - 24, y - 40, 48, 80) + st([-24, -8, 8, 24].map((q) => `M${m * 86 - 22} ${y + q}h44`).join(''), K, 3)).join('');
    const board = t('translate(276 1062) rotate(3)', p(deck, K, 'transform="translate(12 8)"') + p(deck, T) + st(deck, K, 5) + t('scale(.86 .95)', st(deck, K, 2.4)) + ros(0, 0, 56, 20, 12, 4, K, 2.4) + ros(0, 0, 24, 12, 8, 3, K, 2) + words(0, -118, 'FNB', 48, F, K, { a: 'middle', w: 800 }) + truck(-250) + truck(250));
    const dw = 350; const door = box(x1, y1, dw + 12, y2 - y1 + 10, K) + box(x1 + 6, y1 + 6, dw - 8, y2 - y1 - 12, M) + patch(ln(x1 + dw - 90, y1 + 12, x1 + dw - 90, y2 - 12), ln(x1 + dw - 4, y1 + 12, x1 + dw - 4, y2 - 12), 9, (_, v) => 1 + 7 * v, K, 3) + frame(x1 + 26, y1 + 26, dw - 48, y2 - y1 - 52, K, 3) + [90, 600].map((q) => box(x1 - 10, y1 + q, 24, 74, K) + st(`M${x1 - 8} ${y1 + q + 22}h20M${x1 - 8} ${y1 + q + 50}h20`, M, 2)).join('') +
      box(x1 + 270, y1 + 480, 60, 130, K) + box(x1 + 330, y1 + 500, 34, 24, K) + box(x1 + 330, y1 + 564, 34, 24, K) + o(x1 + 300, y1 + 545, 18, 18, M) +
      t(`rotate(-2 ${x1 + 160} ${y1 + 220})`, box(x1 + 34, y1 + 74, 262, 330, K) + box(x1 + 28, y1 + 66, 262, 330, W) + box(x1 + 28, y1 + 66, 262, 66, L) + words(x1 + 46, y1 + 110, 'Locker 42', 30, F, W, { w: 700 }) + words(x1 + 46, y1 + 180, 'Contents:', 32, S, K, { w: 500 }) + words(x1 + 46, y1 + 220, '1 skateboard.', 32, S, K, { w: 800 }) + words(x1 + 46, y1 + 284, 'Condition:', 32, S, K, { w: 500 }) + words(x1 + 46, y1 + 324, 'unridden.', 32, S, K, { w: 800 }) + st(`M${x1 + 46} ${y1 + 366}q20-34 34-4t30-4t34-6t40 6`, L, 4));
    // Floor tiles and ceiling battens all run to the same point.
    let tiles = ''; for (let i = -2; i < 9; i++) for (let j = 0; j < 9; j++) if ((i + j) % 2 === 0) { const q = (a: number, b: number): number[] => { const s = 1 / z(a); return [VX - A * s + b * 330 * s, VY + 700 * s]; }; tiles += `M${num([...q(i, j), ...q(i + 1, j), ...q(i + 1, j + 1), ...q(i, j + 1)])}Z`; }
    const rays = Array.from({ length: 26 }, (_, i) => `M${-900 + i * 92} 0L${VX} ${VY}`).join('');
    return box(0, 0, 1080, 1920, K) + st(rays, L, 2.4) + p('M-200 1920V1060H1300V1920Z', L) + p(tiles, M) + p(quad(-1.6, -716, 14, 716), K) + wall + inside + board + door +
      words(1022, 214, 'Welcome', 166, F, W, { a: 'end', w: 800, ls: -5 }) + words(1022, 376, 'to my', 166, F, W, { a: 'end', w: 800, ls: -5 }) + words(1022, 538, 'crib.', 166, F, T, { a: 'end', w: 800, ls: -5 }) +
      box(0, 1776, 1080, 144, K) + plait(0, 1776, 1080, 1776, 10, 26, 3, M, 2.4) + words(60, 1846, 'It is a room of lockers. Thank you for coming.', 40, S, W, { w: 600, fit: 960 });
  })(),

  'rate-my-pen': (() => {
    seed(3);
    const cy = 1000; const chain = 'M540 486C580 418 740 430 860 536C1040 690 1050 1080 976 1310C940 1420 890 1560 884 1728';
    const beads = (c: string, w: number, dx = 0, dy = 0) => st(chain, c, w, `stroke-linecap="round" stroke-dasharray="0 36"${dx || dy ? ` transform="translate(${dx} ${dy})"` : ''}`);
    const barrel = 'M462 700H618V1300H462Z';
    const pen = p('M452 500Q452 470 482 466H598Q628 470 628 500V700H452Z', L) + patch(ln(456, 500, 456, 698), ln(624, 500, 624, 698), 15, (_, v) => 1 + 9 * Math.pow(Math.abs(v - 0.34) * 1.4, 2), K, 3) + box(480, 486, 16, 200, W) +
      p(barrel, W) + patch(ln(462, 700, 462, 1300), ln(618, 700, 618, 1300), 17, (_, v) => 1 + 13 * Math.pow(Math.abs(v - 0.34), 1.6), K, 3) +
      p('M462 1300H618L574 1424H506Z', T) + patch(ln(464, 1302, 508, 1422), ln(616, 1302, 572, 1422), 13, (u, v) => (1 + 10 * Math.pow(Math.abs(v - 0.34), 1.6)) * (1 - 0.5 * u), K, 3) + p('M514 1424H566L548 1476H532Z', K) + p('M526 1430H536L538 1466H534Z', M) + o(540, 1482, 9, 9, K) +
      st('M452 500Q452 470 482 466H598Q628 470 628 500V700H618V1300L574 1424H506L462 1300V700H452Z', K, 6) + p('M446 690H634V716H446Z', K) + st('M452 703H628', M, 2.4) + p('M456 1290H624V1312H456Z', K) +
      p('M618 520H668Q684 520 684 540V840Q684 866 664 866Q650 866 650 846V566H618Z', L) + st('M618 520H668Q684 520 684 540V840Q684 866 664 866Q650 866 650 846V566H618Z', K, 5) + st('M664 560V840', M, 3);
    const leaf = (x: number, y: number, r: number, s: number) => t(`translate(${Math.round(x)} ${Math.round(y)}) rotate(${Math.round(r)}) scale(${s.toFixed(2)})`, p('M0 0Q24-54 0-124Q-24-54 0 0Z', M) + st('M0 0V-108M4-20l12-20M4-44l12-22M3-70l8-18', K, 3) + st('M0 0Q24-54 0-124Q-24-54 0 0Z', K, 3));
    const laurel = [-1, 1].map((m) => { let d = ''; for (let i = 0; i < 11; i++) { const a = ((90 - m * (16 + i * 11)) * Math.PI) / 180; const x = 540 + 366 * Math.cos(a); const y = cy + 366 * Math.sin(a); const g = 90 - m * (16 + i * 11) - (m === 1 ? 0 : -180); d += leaf(x, y, g - m * 32, 0.95 - i * 0.02) + leaf(x, y, g + m * 34, 0.9 - i * 0.02); } return d; }).join('');
    return box(0, 0, 1080, 1920, M) + st(Array.from({ length: 90 }, (_, i) => { const a = (i / 90) * TAU; return `M${num([540 + 470 * Math.cos(a), cy + 470 * Math.sin(a), 540 + 1200 * Math.cos(a), cy + 1200 * Math.sin(a)])}`; }).join(''), TINT, 8) +
      o(540, cy, 462, 462, L) + ros(540, cy, 446, 12, 60, 2, M, 2.2, 3) + ros(540, cy, 250, 150, 12, 6, DEEP, 5) + laurel +
      p('M330 1500H750L770 1560H310Z', K) + st('M330 1520H750M322 1540H758', M, 2.4) + p('M250 1560H830L850 1740H230Z', K) + frame(268, 1580, 544, 140, M, 3) + words(540, 1642, 'The pen.', 50, F, M, { a: 'middle', w: 800 }) + words(540, 1694, 'Kindly do not pull.', 36, S, M, { a: 'middle', w: 600 }) + box(0, 1796, 1080, 124, L) + plait(-20, 1858, 1100, 1858, 34, 12, 4, M, 2.2, 2) + box(150, 1740, 780, 60, K) + st('M160 1760H920M160 1780H920', M, 2.4) +
      t('translate(540 0) scale(1.24 1) translate(-540 0)', pen) + p('M497 760h86v490h-86z', W) + words(552, 1222, 'Property of the bank', 34, F, K, { r: -90, w: 700 }) + p('M836 1742a46 40 0 0 1 92 0z', K) + beads(K, 34) + beads(M, 24) + beads(W, 9, -4, -4) +
      words(540, 214, 'Rate', 176, F, K, { a: 'middle', w: 800, ls: -5 }) + words(540, 380, 'my pen.', 176, F, K, { a: 'middle', w: 800, ls: -5 });
  })(),
};
function frameC(x: number, y: number, w: number, h: number) { return `<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="none" stroke="#1B1420" stroke-width="4"/>`; }
