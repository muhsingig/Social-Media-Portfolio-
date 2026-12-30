/** Turns a sentence into mouth shapes and timings. No DOM in here, so it can be tested. */
export type Mouth = 'shut' | 'small' | 'open' | 'wide' | 'round';
export interface Beat { shape: Mouth; at: number }
export interface WordTiming { word: string; at: number; beats: Beat[] }
export interface Plan { words: WordTiming[]; total: number }

const VOWEL: Record<string, Mouth> = { a: 'open', e: 'wide', i: 'wide', y: 'small', o: 'round', u: 'round' };
/** Lips close on these, whatever the vowel is doing. */
const CLOSED = /[mbp]/;

/** Hindi vowels, so a line in Devanagari still moves its mouth properly. */
const HINDI: Record<string, Mouth> = { 'ा': 'open', 'अ': 'open', 'आ': 'open', 'ि': 'wide', 'ी': 'wide', 'इ': 'wide', 'ई': 'wide', 'े': 'wide', 'ै': 'wide', 'ए': 'wide', 'ु': 'round', 'ू': 'round', 'ो': 'round', 'ौ': 'round', 'ओ': 'round', 'उ': 'round' };

export function shapesOf(word: string): Mouth[] {
  const w = word.toLowerCase();
  const out: Mouth[] = [];
  let lastWasVowel = false;
  for (const ch of w) {
    const v = VOWEL[ch] ?? HINDI[ch];
    if (v) {
      if (!lastWasVowel) out.push(v);
      lastWasVowel = true;
    } else {
      lastWasVowel = false;
      if (CLOSED.test(ch) && out[out.length - 1] !== 'shut') out.push('shut');
    }
  }
  // A silent e at the end is not a beat.
  if (/[^aeiouy]e[.,!?…]*$/.test(w) && out.length > 1) out.pop();
  if (/\d/.test(w)) out.push('open', 'small');
  return out.length ? out : ['small'];
}

/** Milliseconds of silence after a word, from its punctuation. */
export function pauseAfter(word: string): number {
  if (/…|\.\.\.$/.test(word)) return 420;
  if (/[.!?]["'”’)]*$/.test(word)) return 300;
  if (/[,;:]["'”’)]*$/.test(word)) return 110;
  return 0;
}

/** beat: how long one mouth shape lasts. rest: multiplies the pauses. A tired suitcase has a big one. */
export function plan(text: string, beat = 78, rest = 1): Plan {
  let at = 0;
  const words = text.trim().split(/\s+/).map((word) => {
    const beats = shapesOf(word).map((shape, i) => ({ shape, at: at + i * beat }));
    const start = at;
    at += beats.length * beat + beat * 0.45 + pauseAfter(word) * rest;
    return { word, at: start, beats };
  });
  return { words, total: Math.round(at) };
}
