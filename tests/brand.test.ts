import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { brands } from '../src/content/site.ts';
import { headlineOf, labelOf, startingNumbers } from '../src/lib/brand.ts';

const secret = { ...brands[0]!, name: 'Real Client Ltd', confidential: true };

describe('a confidential brand', () => {
  it('never shows its name or an exact number', () => {
    expect(labelOf(secret)).not.toContain('Real Client');
    expect(headlineOf(secret)).not.toMatch(/\d/);
    expect(startingNumbers(secret)).toEqual([]);
  });
  it('shows a range once there is one', () => {
    const r = { ...secret.results[0]!, range: 'Grew more than tenfold' };
    expect(headlineOf({ ...secret, results: [r] })).toBe('Grew more than tenfold');
  });
  it('cannot leak through a page that prints the name directly', () => {
    const files = readdirSync('src', { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.astro'));
    const bad = files.filter((f) => /\b(b|next)\.(name|headline)\b/.test(readFileSync(join('src', f), 'utf8')));
    expect(bad).toEqual([]);
  });
});
