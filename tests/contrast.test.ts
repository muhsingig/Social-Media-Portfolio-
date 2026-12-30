import { describe, expect, it } from 'vitest';
import { brands } from '../src/content/site.ts';

const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0]! + 0.7152 * c[1]! + 0.0722 * c[2]!;
};
export const ratio = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p) as [number, number]; return (x + 0.05) / (y + 0.05); };

describe('contrast', () => {
  it.each(brands.map((b) => [b.name, b.ink, b.colour]))('%s: text is AA on its own block', (_n, ink, colour) => {
    expect(ratio(ink, colour)).toBeGreaterThanOrEqual(4.5);
  });
  it('rejects white on the four light blocks, so nobody tries it', () => {
    ['#FF7A1A', '#BFE8D2', '#FFE27A', '#F7A6B8'].forEach((c) => expect(ratio('#FFFFFF', c)).toBeLessThan(4.5));
  });
});
