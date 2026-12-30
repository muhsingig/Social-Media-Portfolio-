import { describe, expect, it } from 'vitest';
import * as site from '../src/content/site.ts';

const everything = JSON.stringify(site);
const ids = Object.keys(site.chatter) as (keyof typeof site.chatter)[];

describe('the words', () => {
  it('gives every character at least eight lines', () => ids.forEach((id) => expect(site.chatter[id].length).toBeGreaterThanOrEqual(8)));
  it('says eight messages in all six voices', () => {
    expect(site.messages).toHaveLength(8);
    site.messages.forEach((m) => ids.forEach((id) => expect(m.says[id].length).toBeGreaterThan(10)));
  });
  it('contains no emoji and none of the banned phrases', () => {
    expect(everything).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(everything).not.toMatch(/content is king|scroll-stopping|\bviral\b|engaging content|live and breathe/i);
  });
  it('keeps each voice inside its own rules', () => {
    const lines = (id: (typeof ids)[number]) => [...site.chatter[id].map((l) => l.text), ...site.messages.map((m) => m.says[id])];
    lines('sneaker').forEach((l) => { expect(l).toBe(l.toLowerCase()); expect(l).not.toMatch(/\.$/); });
    lines('suitcase').forEach((l) => expect(l).not.toContain('!'));
    lines('bank').forEach((l) => expect(l).not.toMatch(/\b(it's|don't|i'm|can't|won't|we're)\b/i));
    lines('palette').forEach((l) => expect(l).not.toMatch(/\bsorry\b/i));
  });
});

describe('the evidence', () => {
  it('gives every result a platform, a period, a formula and its traffic', () =>
    site.brands.flatMap((b) => b.results).forEach((r) => [r.platform, r.period, r.formula, r.traffic].forEach((v) => expect(v.length).toBeGreaterThan(3))));
  it('marks every invented brand as a sample', () => site.brands.forEach((b) => expect(b.sample).toBe(true)));
  it('has three always and three never on each voice sheet', () => site.brands.forEach((b) => { expect(b.sheet.always).toHaveLength(3); expect(b.sheet.never).toHaveLength(3); }));
  it('only shows testimonials with permission', () => site.testimonials.forEach((t) => expect(t.permission).toBe(true)));
});

describe('the wall', () => {
  it('is thirty pieces and five empty days that never overlap', () => {
    expect(site.wall.pieces).toHaveLength(30);
    const used = new Set(site.wall.pieces.map((p) => p.day));
    site.wall.gaps.forEach((g) => expect(used.has(g.day)).toBe(false));
    expect(used.size + site.wall.gaps.length).toBe(30);
  });
  it('matches the count in its own introduction', () => {
    expect(site.wall.pieces.filter((p) => p.planned)).toHaveLength(19);
    expect(site.wall.intro).toContain('Nineteen');
  });
});
