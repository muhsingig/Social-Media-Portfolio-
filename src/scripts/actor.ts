/**
 * One actor = one drawing plus a small table of poses (its "rig").
 * The drawing never changes. The actor moves its parts and swaps its mouth pieces, like cut-paper animation.
 */
import { gsap } from 'gsap';
import type { Expression } from '../content/types.ts';
import { plan, type Mouth } from './speech.ts';

/** x, y in drawing units. r in degrees. o is visibility: 0 or 1. */
export interface Move { x?: number; y?: number; r?: number; sx?: number; sy?: number; o?: number }
export type Pose = Record<string, Move>;

export interface Rig {
  id: string;
  /** beat: length of one mouth shape in ms. rest: how much it stretches a pause (1 is normal). */
  beat: number;
  rest: number;
  /** How far the pupils travel. */
  gaze: [x: number, y: number];
  /** The point each part turns or scales around. */
  pivots: Record<string, [number, number]>;
  faces: Record<Expression, Pose & { mouth?: never }>;
  /** Which mouth piece each expression rests on. */
  resting: Record<Expression, Mouth>;
  /** Moving mouth parts, on top of the swapped pieces. Optional. */
  mouths?: Partial<Record<Mouth, Pose>>;
  blink: { pose: Pose; ms: number; every: [number, number] };
}

export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const NEUTRAL: Required<Move> = { x: 0, y: 0, r: 0, sx: 1, sy: 1, o: 1 };
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export class Actor {
  readonly parts = new Map<string, SVGElement>();
  readonly #mouths = new Map<string, SVGElement[]>();
  #pupils: { x: (v: number) => void; y: (v: number) => void }[] = [];
  #poseParts: Set<string>;
  #mouthParts: Set<string>;
  #expression: Expression = 'listening';
  #talk: gsap.core.Timeline | null = null;
  #finish: (() => void) | null = null;
  #blinkTimer = 0;
  #awake = false;
  /** Set by the sound switch. Called on every beat. */
  static onBeat: ((id: string, shape: Mouth) => void) | null = null;
  /** Serious moments switch this on. */
  hushed = false;
  /** 1 is normal speed. Used where six of them speak in a row. */
  tempo = 1;

  #ready = false;

  constructor(readonly svg: SVGSVGElement, readonly rig: Rig) {
    this.#poseParts = new Set(Object.values(rig.faces).flatMap((p) => Object.keys(p)));
    this.#mouthParts = new Set(Object.values(rig.mouths ?? {}).flatMap((p) => Object.keys(p)));
  }

  /** Measuring a drawing is slow work, so it waits until the drawing is nearly on screen. */
  #prepare() {
    if (this.#ready) return;
    this.#ready = true;
    const { svg, rig } = this;
    svg.querySelectorAll<SVGElement>('[data-part]').forEach((el) => this.parts.set(el.dataset['part']!, el));
    svg.querySelectorAll<SVGElement>('[data-mouth]').forEach((el) => {
      const k = el.dataset['mouth']!;
      this.#mouths.set(k, [...(this.#mouths.get(k) ?? []), el]);
    });
    for (const [name, [x, y]] of Object.entries(rig.pivots)) {
      const el = this.parts.get(name);
      if (el) gsap.set(el, { svgOrigin: `${x} ${y}` });
    }
    for (const name of ['pupil-l', 'pupil-r']) {
      const el = this.parts.get(name);
      if (!el) continue;
      const o = { duration: still() ? 0.01 : 0.28, ease: 'power3.out' };
      this.#pupils.push({ x: gsap.quickTo(el, 'x', o), y: gsap.quickTo(el, 'y', o) });
    }
    this.face(this.#expression, 0);
  }

  get expression() { return this.#expression; }
  get talking() { return this.#talk !== null; }

  #apply(pose: Pose, parts: Iterable<string>, duration: number) {
    for (const name of parts) {
      const el = this.parts.get(name);
      if (!el) continue;
      const m = { ...NEUTRAL, ...pose[name] };
      gsap.to(el, {
        x: m.x, y: m.y, rotation: m.r, scaleX: m.sx, scaleY: m.sy, autoAlpha: m.o,
        duration: still() ? 0 : duration, ease: 'back.out(1.6)', overwrite: 'auto',
      });
    }
  }

  face(e: Expression, duration = 0.22) {
    this.#expression = e;
    this.svg.dataset['expression'] = e;
    if (!this.#ready) return;
    this.#apply(this.rig.faces[e], this.#poseParts, duration);
    if (!this.#talk) this.mouth(this.rig.resting[e]);
  }

  mouth(shape: Mouth) {
    if (!this.#ready) return;
    this.#mouths.forEach((els, k) => els.forEach((el) => { el.style.display = k === shape ? 'inline' : 'none'; }));
    const pose = this.rig.mouths?.[shape];
    if (this.#mouthParts.size) this.#apply({ ...this.rig.faces[this.#expression], ...pose }, this.#mouthParts, 0.07);
  }

  /** dx, dy from -1 to 1. */
  look(dx: number, dy: number) {
    const [gx, gy] = this.rig.gaze;
    const len = Math.max(1, Math.hypot(dx, dy));
    for (const p of this.#pupils) { p.x((dx / len) * gx); p.y((dy / len) * gy); }
  }

  /** Look at a point on the screen. */
  lookAt(px: number, py: number) {
    const b = this.svg.getBoundingClientRect();
    const reach = Math.max(180, b.width * 0.6);
    this.look((px - (b.left + b.width / 2)) / reach, (py - (b.top + b.height / 2)) / reach);
  }

  lookAtElement(el: Element) {
    const b = el.getBoundingClientRect();
    this.lookAt(b.left + b.width / 2, b.top + b.height / 2);
  }

  /** Speaks a line. Resolves when it has finished, or as soon as it is interrupted. */
  say(text: string, onWord?: (index: number) => void, face: Expression = 'talking'): Promise<void> {
    this.#prepare();
    this.quiet();
    this.face(face);
    const script = plan(text, this.rig.beat, this.rig.rest);
    if (still()) {
      // No movement: one held face and the whole line at once.
      this.mouth('open');
      script.words.forEach((_, i) => onWord?.(i));
      return wait(Math.min(2600, 500 + script.words.length * 90));
    }
    return new Promise((resolve) => {
      this.#finish = resolve;
      const tl = gsap.timeline({ onComplete: () => this.#end(face) });
      tl.timeScale(this.tempo);
      this.#talk = tl;
      script.words.forEach((w, i) => {
        tl.call(() => onWord?.(i), [], w.at / 1000);
        w.beats.forEach((b) => tl.call(() => { this.mouth(b.shape); if (!this.hushed) Actor.onBeat?.(this.rig.id, b.shape); }, [], b.at / 1000));
        const pause = (script.words[i + 1]?.at ?? script.total) - w.beats[w.beats.length - 1]!.at;
        if (pause > this.rig.beat * 1.8) tl.call(() => this.mouth('shut'), [], (w.beats[w.beats.length - 1]!.at + this.rig.beat) / 1000);
      });
      tl.set({}, {}, script.total / 1000);
    });
  }

  #end(face: Expression) {
    this.#talk = null;
    this.mouth(this.rig.resting[face === 'talking' ? 'listening' : face]);
    if (face === 'talking') this.face('listening');
    this.#finish?.();
    this.#finish = null;
  }

  /** Stop talking now. */
  quiet() {
    if (!this.#talk) return;
    this.#talk.kill();
    this.#talk = null;
    this.mouth('shut');
    this.#finish?.();
    this.#finish = null;
  }

  blink() {
    if (still() || !this.#awake) return;
    const { pose, ms } = this.rig.blink;
    const names = Object.keys(pose);
    this.#apply({ ...this.rig.faces[this.#expression], ...pose }, names, ms / 2000);
    gsap.delayedCall(ms / 1000, () => this.#apply(this.rig.faces[this.#expression], names, ms / 1600));
  }

  /** Only awake actors blink. Off-screen ones are asleep and cost nothing. */
  wake() {
    if (this.#awake) return;
    this.#prepare();
    this.#awake = true;
    const [min, max] = this.rig.blink.every;
    const next = () => {
      this.#blinkTimer = window.setTimeout(() => { this.blink(); next(); }, (min + Math.random() * (max - min)) * 1000);
    };
    if (!still()) next();
  }

  sleep() {
    this.#awake = false;
    clearTimeout(this.#blinkTimer);
    this.quiet();
  }
}
