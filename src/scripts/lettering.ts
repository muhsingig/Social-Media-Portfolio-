/** Words as pictures: how each voice sets its own type. Used on the server and in the browser. */
import type { VoiceId } from '../content/types.ts';

export interface Word { text: string; size: number; dy: number; turn: number; breakAfter: boolean }

const ME = /^(me|my|i|i'm|i’m|i'd|i’d|i've|i’ve|myself|we)[.,!?…]*$/i;

export function letter(voice: VoiceId | 'none', text: string): Word[] {
  const raw = text.trim().split(/\s+/);
  const n = raw.length;
  let sentence = 0;
  let depth = 0;
  // Which sentence each word is in, and where it falls inside it.
  const info = raw.map((w) => {
    if (w.startsWith('(')) depth++;
    const here = { s: sentence, aside: depth > 0, ends: /[.!?…]["'”’)]*$/.test(w) };
    if (/\)/.test(w)) depth = Math.max(0, depth - 1);
    if (here.ends) sentence++;
    return here;
  });
  const lengths = new Map<number, number>();
  info.forEach((x) => lengths.set(x.s, (lengths.get(x.s) ?? 0) + 1));
  const last = info[n - 1]?.s ?? 0;

  return raw.map((t, i) => {
    const x = info[i]!;
    const p = n > 1 ? i / (n - 1) : 0;
    const w: Word = { text: t, size: 1, dy: 0, turn: 0, breakAfter: false };
    switch (voice) {
      case 'kettle': // Bobs like something simmering, then drops to a whisper.
        w.dy = i % 3 === 1 ? -0.05 : i % 3 === 2 ? 0.03 : 0;
        w.turn = i % 4 === 1 ? -1.5 : i % 4 === 3 ? 1.5 : 0;
        if (x.aside || (last > 0 && x.s === last)) w.size = 0.82;
        break;
      case 'bank': // A bold opening, then the small print.
        w.size = x.s === 0 && last > 0 ? 1.12 : last > 0 ? 0.66 : 1;
        w.breakAfter = x.s === 0 && x.ends && last > 0;
        break;
      case 'sneaker': // Gets louder because it is getting closer.
        w.size = 0.82 + p * 0.5;
        break;
      case 'suitcase': // Every sentence sinks at the end.
        w.size = 1.04 - p * 0.16;
        if (x.ends) { w.dy = 0.14; w.turn = 2; }
        break;
      case 'palette': // The most important word is always itself.
        if (ME.test(t)) w.size = 1.42;
        break;
      case 'peg': // One fact to a line. The short ones hit hardest.
        w.size = (lengths.get(x.s) ?? 9) <= 2 ? 1.4 : 1;
        w.breakAfter = x.ends && i < n - 1;
        break;
      default:
    }
    return w;
  });
}

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The visual copy is hidden from screen readers. They get the plain sentence once. */
export function sayHTML(voice: VoiceId | 'none', text: string): string {
  const words = letter(voice, text).map((w) => {
    const style = `${w.size !== 1 ? `--s:${w.size.toFixed(2)};` : ''}${w.dy ? `--y:${w.dy}em;` : ''}${w.turn ? `--r:${w.turn}deg;` : ''}`;
    return `<span class="w"${style ? ` style="${style}"` : ''}>${escape(w.text)}</span>${w.breakAfter ? '<br>' : ' '}`;
  }).join('');
  return `<span class="sr">${escape(text)}</span><span class="ws" aria-hidden="true">${words}</span>`;
}
