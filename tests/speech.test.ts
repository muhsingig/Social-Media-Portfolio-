import { describe, expect, it } from 'vitest';
import { pauseAfter, plan, shapesOf } from '../src/scripts/speech.ts';
import { letter, sayHTML } from '../src/scripts/lettering.ts';

describe('speech timing', () => {
  it('closes the lips on m, b and p', () => {
    expect(shapesOf('mum')).toEqual(['shut', 'round', 'shut']);
    expect(shapesOf('bean')).toEqual(['shut', 'wide']);
  });
  it('does not pronounce a silent e', () => expect(shapesOf('late')).toEqual(['open']));
  it('always gives a word at least one beat', () => expect(shapesOf('—').length).toBe(1));
  it('moves the mouth for Hindi', () => expect(shapesOf('चाय')).toContain('open'));
  it('rests at punctuation, longest at an ellipsis', () => {
    expect(pauseAfter('so…')).toBeGreaterThan(pauseAfter('no.'));
    expect(pauseAfter('no.')).toBeGreaterThan(pauseAfter('wait,'));
    expect(pauseAfter('go')).toBe(0);
  });
  it('puts words in order and ends after the last beat', () => {
    const p = plan('Goa. Again. I am told it was nice.');
    const at = p.words.map((w) => w.at);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
    expect(p.total).toBeGreaterThan(p.words.at(-1)!.beats.at(-1)!.at);
  });
  it('makes a tired voice slower', () => expect(plan('Fine. Again.', 120, 2).total).toBeGreaterThan(plan('Fine. Again.', 60, 0.5).total));
});

describe('lettering', () => {
  it('gives the bank small print', () => {
    const w = letter('bank', 'I am chill. There is a certificate.');
    expect(w[0]!.size).toBeGreaterThan(w.at(-1)!.size);
    expect(w[2]!.breakAfter).toBe(true);
  });
  it('makes the sneaker louder as it goes', () => {
    const w = letter('sneaker', 'wait wait ok go');
    expect(w.at(-1)!.size).toBeGreaterThan(w[0]!.size);
  });
  it('gives screen readers the line exactly once, and escapes it', () => {
    const h = sayHTML('peg', 'No. <b>');
    expect(h.match(/class="sr"/g)).toHaveLength(1);
    expect(h).toContain('aria-hidden="true"');
    expect(h).not.toContain('<b>');
  });
});
