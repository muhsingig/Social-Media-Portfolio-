/**
 * The print shop. Helpers for cutting shapes out of paper and carving marks into them.
 * Runs only when the site is built, so none of this reaches a visitor's phone.
 */
export const C = {
  G: '#5B2A86', T: '#FF7A1A', M: '#BFE8D2', B: '#FFE27A', R: '#F7A6B8', L: '#1F6F8B', W: '#FFFFFF', K: '#1B1420',
  A: '#C4DAE2', /* pale lake: metal and mirrors */ D: '#C8420C', /* deep tangerine: wood and leather */ V: '#C42F5B', /* deep rose: lips */
};
type Pt = [number, number];
type Curve = (t: number) => Pt;

let s = 7;
export const seed = (n: number) => { s = n; };
const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const j = (a: number) => (rnd() - 0.5) * 2 * a;
const f = (n: number) => Math.round(n);

export const p = (d: string, fill: string, x = '') => `<path d="${d}" fill="${fill}"${x ? ` ${x}` : ''}/>`;
export const t = (tr: string, inner: string) => `<g transform="${tr}">${inner}</g>`;
export const o = (cx: number, cy: number, rx: number, ry: number, fill: string, rot = 0) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${fill}"${rot ? ` transform="rotate(${rot} ${f(cx)} ${f(cy)})"` : ''}/>`;

/** A part that can move, and a mouth piece that can be swapped. */
export const part = (name: string, inner: string) => `<g data-part="${name}">${inner}</g>`;
export const mouth = (shape: string, inner: string) => `<g data-mouth="${shape}">${inner}</g>`;
/** Trims whatever is inside to a shape. %% becomes a unique id for each drawing. */
export const clip = (name: string, shape: string, inner: string) => `<clipPath id="%%${name}">${shape}</clipPath><g clip-path="url(#%%${name})">${inner}</g>`;

/** Artwork that never changes is stored once per page and reused by every copy of the face. */
export function kit(id: string) {
  const defs: string[] = [];
  return { defs, once: (inner: string) => { defs.push(`<g id="${id}-${defs.length}">${inner}</g>`); return `<use href="#${id}-${defs.length - 1}"/>`; } };
}

export const ln = (x1: number, y1: number, x2: number, y2: number): Curve => (k) => [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];
export const ar = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number): Curve => (k) => { const a = ((a0 + (a1 - a0) * k) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; };
export const bz = (x0: number, y0: number, x1: number, y1: number, x2: number, y2: number, x3: number, y3: number): Curve => (k) => { const u = 1 - k; return [u * u * u * x0 + 3 * u * u * k * x1 + 3 * u * k * k * x2 + k * k * k * x3, u * u * u * y0 + 3 * u * u * k * y1 + 3 * u * k * k * y2 + k * k * k * y3]; };

/** One cut of the gouge: goes in fat, comes out in a point. */
export const wd = (x1: number, y1: number, x2: number, y2: number, w: number, b = 0) => {
  const dx = x2 - x1; const dy = y2 - y1; const l = Math.hypot(dx, dy) || 1; const nx = -dy / l; const ny = dx / l;
  const q = (k: number, m: number) => `${f(x1 + dx * k + nx * m)} ${f(y1 + dy * k + ny * m)}`;
  return `M${q(0, 0)}L${q(0.12, w * 0.42 + b * 0.35)}Q${q(0.4, w * 0.62 + b)} ${q(1, 0)}Q${q(0.4, -w * 0.5 + b)} ${q(0.1, -w * 0.4 + b * 0.3)}Z`;
};
export type Cut = [number, number, number, number, number, number?];
export const cut = (a: Cut[], c: string) => p(a.map((x) => wd(...x)).join(''), c);
export const comb = (P: Curve, Q: Curve, n: number, w: number, fill: string, b = 0, jit = 0.12) => {
  let d = '';
  for (let i = 0; i < n; i++) { const k = (i + 0.5) / n; const a = P(k); const c = Q(k); const m = 1 + j(jit); d += wd(a[0], a[1], a[0] + (c[0] - a[0]) * m, a[1] + (c[1] - a[1]) * m, w * (1 + j(0.18)), b); }
  return p(d, fill);
};
/** A tube that swells and thins along a curve. */
export const tube = (F: Curve, ws: number[], fill: string, n = 26) => {
  const L: string[] = []; const R: string[] = [];
  for (let i = 0; i <= n; i++) {
    const k = i / n; const a = F(Math.max(0, k - 0.01)); const b = F(Math.min(1, k + 0.01)); const c = F(k);
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; const nx = -(b[1] - a[1]) / l; const ny = (b[0] - a[0]) / l;
    const z = k * (ws.length - 1); const m = Math.min(ws.length - 2, Math.floor(z)); const w = (ws[m]! + (ws[m + 1]! - ws[m]!) * (z - m)) / 2;
    L.push(`${f(c[0] + nx * w)} ${f(c[1] + ny * w)}`); R.unshift(`${f(c[0] - nx * w)} ${f(c[1] - ny * w)}`);
  }
  return p(`M${[...L, ...R].join('L')}Z`, fill);
};
/** A solid edge that breaks up into long points, like a print. */
export const spk = (P: Curve, Q: Curve, n: number, fill: string, jit = 0.2, back = 6) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = P((i - 0.02) / n); const c = P((i + 1.02) / n); const h = P((i + 0.5) / n); const q = Q((i + 0.5) / n); const m = 1 + j(jit);
    const l = Math.hypot(h[0] - q[0], h[1] - q[1]) || 1; const bx = ((h[0] - q[0]) / l) * back; const by = ((h[1] - q[1]) / l) * back;
    d += `M${f(a[0] + bx)} ${f(a[1] + by)}L${f(a[0])} ${f(a[1])}L${f(h[0] + (q[0] - h[0]) * m)} ${f(h[1] + (q[1] - h[1]) * m)}L${f(c[0])} ${f(c[1])}L${f(c[0] + bx)} ${f(c[1] + by)}Z`;
  }
  return p(d, fill);
};
export const cres = (F: Curve, w: number, fill: string) => tube(F, [0, w * 0.7, w, w * 0.8, w * 0.4, 0], fill);
export const burst = (cx: number, cy: number, r0: number, r1: number, a0: number, a1: number, n: number, w: number, fill: string) => comb(ar(cx, cy, r0, r0, a0, a1), ar(cx, cy, r1, r1, a0, a1), n, w, fill);
export const rivet = (x: number, y: number, r: number, a = C.K, b = C.W) => o(x, y, r, r, a) + p(wd(x - r * 0.6, y + r * 0.1, x + r * 0.3, y - r * 0.6, r * 0.7, -r * 0.1), b);

/** An eyelid is a sheet that slides down behind the rim. At rest it is just out of sight. */
export const lidSheet = (x: number, y: number, r: number, fill: string, sag = 10) => p(`M${x - r - 40} ${y - 3.4 * r}H${x + r + 40}V${y - r - 2}Q${x} ${y - r - 2 + sag} ${x - r - 40} ${y - r - 2}Z`, fill);
export const lowSheet = (x: number, y: number, r: number, fill: string, sag = 10) => p(`M${x - r - 40} ${y + 3.4 * r}H${x + r + 40}V${y + r + 2}Q${x} ${y + r + 2 - sag} ${x - r - 40} ${y + r + 2}Z`, fill);
