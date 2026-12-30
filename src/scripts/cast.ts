/** Finds the drawings on the page, gives each one an actor, and puts off-screen ones to sleep. */
import { gsap } from 'gsap';
import { rigs } from '../cast/rigs/index.ts';
import type { Expression, VoiceId } from '../content/types.ts';
import { Actor, still } from './actor.ts';
import { sayHTML } from './lettering.ts';

const actors = new WeakMap<Element, Actor>();
const awake = new Set<Actor>();

const watcher = new IntersectionObserver((entries) => {
  for (const e of entries) {
    const a = actors.get(e.target);
    if (!a) continue;
    if (e.isIntersecting) { a.wake(); awake.add(a); } else { a.sleep(); awake.delete(a); }
  }
}, { rootMargin: '250px' });

export function actorFor(svg: Element | null | undefined): Actor | null {
  if (!(svg instanceof SVGSVGElement)) return null;
  const known = actors.get(svg);
  if (known) return known;
  const rig = rigs[svg.dataset['face'] as keyof typeof rigs];
  if (!rig) return null;
  const a = new Actor(svg, rig);
  actors.set(svg, a);
  a.face((svg.dataset['expression'] ?? 'listening') as Expression, 0);
  watcher.observe(svg);
  return a;
}

/* Eyes follow the mouse, or the last touch. Without either, they glance about on their own. */
let last = 0;
let queued = false;
let px = 0; let py = 0;
export const attention = { free: true };
addEventListener('pointermove', (e) => {
  px = e.clientX; py = e.clientY; last = performance.now();
  if (queued || !attention.free) return;
  queued = true;
  requestAnimationFrame(() => { queued = false; awake.forEach((a) => { if (!a.hushed) a.lookAt(px, py); }); });
}, { passive: true });
setInterval(() => {
  if (document.hidden || still() || !attention.free || performance.now() - last < 2600 || !awake.size) return;
  const list = [...awake].filter((a) => !a.hushed);
  const a = list[Math.floor(Math.random() * list.length)];
  a?.look((Math.random() - 0.5) * 2.4, (Math.random() - 0.4) * 1.4);
}, 900);

/** Puts a line into an element and reveals it word by word as the actor says it. */
export async function speak(actor: Actor | null, el: HTMLElement, voice: VoiceId | 'none', text: string, face: Expression = 'talking') {
  el.innerHTML = sayHTML(voice, text);
  await perform(actor, el, text, face);
}

/** The same, for a line that is already on the page. */
export async function perform(actor: Actor | null, el: HTMLElement, text: string, face: Expression = 'talking') {
  const words = el.querySelectorAll('.w');
  el.classList.add('waiting');
  words.forEach((w) => w.classList.remove('on'));
  const show = (i: number) => words[i]?.classList.add('on');
  if (actor) await actor.say(text, show, face);
  // If it was interrupted, or there is no actor, finish the sentence so nothing stays hidden.
  words.forEach((w) => w.classList.add('on'));
  if (!el.dataset['busy']) el.classList.remove('waiting');
}

/** Calls fn once when the element is properly on screen. */
export function onArrive(el: Element, fn: () => void, amount = 0.45) {
  const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { io.disconnect(); fn(); } }, { threshold: amount });
  io.observe(el);
}

export const later = (s: number, fn: () => void) => gsap.delayedCall(s, fn);
