/** Small drawing helpers for the sample posts. Everything returns SVG text. */
export { C, p, o, t, tube, comb, burst, cut, wd, ln, ar, bz, spk, cres, seed } from '../cast/draw.ts';
/** Text. size in drawing units, a = start | middle | end. */
export const words = (x: number, y: number, s: string, size: number, font: string, fill: string, o: { a?: 'start' | 'middle' | 'end'; r?: number; w?: number; i?: boolean; ls?: number; fit?: number } = {}) =>
  `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${fill}" text-anchor="${o.a ?? 'start'}"${o.w ? ` font-weight="${o.w}"` : ''}${o.i ? ' font-style="italic"' : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.fit ? ` textLength="${o.fit}" lengthAdjust="spacingAndGlyphs"` : ''}${o.r ? ` transform="rotate(${o.r} ${x} ${y})"` : ''}>${s.replace(/&/g, '&amp;')}</text>`;
/** A rectangle cut by hand: none of the corners is quite right. */
export const card = (x: number, y: number, w: number, h: number, fill: string, k = 8) => `<path d="M${x + k * 0.6} ${y + k}L${x + w - k} ${y - k * 0.3}L${x + w + k * 0.4} ${y + h - k * 0.8}L${x - k * 0.5} ${y + h + k * 0.5}Z" fill="${fill}"/>`;
export const FONT = { chai: "'Caprasimo',serif", bank: "'Unbounded Variable',sans-serif", jaldi: "'Barlow Condensed',sans-serif", late: "'Special Elite',serif", dekho: "'Bodoni Moda Variable',serif", dodin: "'Kalam',cursive", hindi: "'Anek Devanagari Variable',sans-serif", head: "'Dela Gothic One',sans-serif", read: "'Schibsted Grotesk Variable',sans-serif" };
