/**
 * Six wordless voices, made from each object. Loaded only when the visitor turns sound on.
 * Everything is generated here. There are no audio files.
 */
import type { Mouth } from './speech.ts';

let ctx: AudioContext | null = null;
let out: GainNode;
let noise: AudioBuffer;

const LIFT: Record<Mouth, number> = { shut: 0.8, small: 0.92, open: 1, wide: 1.18, round: 0.86 };

export async function start() {
  ctx ??= new AudioContext();
  await ctx.resume();
  if (!noise) {
    out = ctx.createGain();
    out.gain.value = 0.22;
    out.connect(ctx.destination);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
}

export const stop = () => ctx?.suspend();

function tone(type: OscillatorType, from: number, to: number, ms: number, vol: number, delay = 0) {
  const c = ctx!; const t = c.currentTime + delay; const end = t + ms / 1000;
  const o = c.createOscillator(); const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  o.frequency.exponentialRampToValueAtTime(to, end);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, end);
  o.connect(g).connect(out);
  o.start(t); o.stop(end + 0.02);
}

function hiss(freq: number, q: number, ms: number, vol: number, type: BiquadFilterType = 'bandpass') {
  const c = ctx!; const t = c.currentTime; const end = t + ms / 1000;
  const s = c.createBufferSource(); const f = c.createBiquadFilter(); const g = c.createGain();
  s.buffer = noise; s.loop = true;
  f.type = type; f.frequency.value = freq; f.Q.value = q;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, end);
  s.connect(f).connect(g).connect(out);
  s.start(t, Math.random()); s.stop(end + 0.02);
}

const VOICES: Record<string, (k: number, shape: Mouth) => void> = {
  // A whistle through a spout, with steam behind it.
  kettle: (k) => { tone('sine', 880 * k, 1040 * k, 90, 0.35); hiss(3200, 1.2, 90, 0.18); },
  // Coins landing in a metal box.
  bank: (k) => { [2093, 3136, 4699].forEach((f, i) => tone('triangle', f * k, f * k * 0.995, 120 - i * 25, 0.16, i * 0.012)); },
  // Rubber on a clean floor.
  sneaker: (k) => { tone('sawtooth', 700 * k, 1500 * k, 45, 0.1); hiss(2400, 7, 45, 0.3); },
  // An old hinge.
  suitcase: (k) => { tone('sawtooth', 96 * k, 72 * k, 170, 0.22); hiss(380, 4, 150, 0.3); },
  // A compact case clicking shut, and a small ring from the mirror.
  palette: (k, s) => { if (s === 'shut') hiss(5200, 2, 16, 0.5, 'highpass'); else tone('sine', 1568 * k, 1560 * k, 190, 0.2); },
  // Wood on wood.
  peg: (k) => { tone('square', 320 * k, 150 * k, 34, 0.3); hiss(1100, 3, 26, 0.5); },
  // Paper.
  envelope: (k) => { hiss(2600 * k, 0.8, 70, 0.35); },
};

export function beat(id: string, shape: Mouth) {
  if (ctx?.state === 'running') VOICES[id]?.(LIFT[shape] * (0.97 + Math.random() * 0.06), shape);
}
