import type { Rig } from '../../scripts/actor.ts';
/** The tired one. Opens its lid about as far as it has to. */
export const suitcase: Rig = {
  id: 'suitcase', beat: 128, rest: 1.5, gaze: [12, 7],
  pivots: { all: [300, 550], top: [60, 380], low: [300, 420], sock: [300, 384], 'lid-l': [186, 224], 'lid-r': [412, 226] },
  faces: {
    listening: { 'lid-l': { sy: 0.62 }, 'lid-r': { sy: 0.56 }, sock: { y: -84 } },
    talking: { 'lid-l': { sy: 0.5 }, 'lid-r': { sy: 0.6 }, sock: { y: -84 } },
    smug: { all: { r: -2 }, 'lid-l': { sy: 0.7 }, 'lid-r': { sy: 0.4 }, sock: { y: -84 } },
    shocked: { all: { y: 6 }, 'lid-l': { sy: -0.42 }, 'lid-r': { sy: -0.5 }, sock: { y: 6, r: -5 } },
    sulking: { all: { r: 2, y: 8 }, 'lid-l': { sy: 0.8 }, 'lid-r': { sy: 0.78 }, sock: { y: -84 }, low: { sy: 0.96 } },
    quiet: { 'lid-l': { sy: 0.54 }, 'lid-r': { sy: 0.54 }, sock: { y: -190 } },
  },
  resting: { listening: 'shut', talking: 'small', smug: 'shut', shocked: 'open', sulking: 'shut', quiet: 'shut' },
  mouths: { shut: {}, small: { top: { r: -2.2, y: -6 } }, open: { top: { r: -4, y: -34 } }, wide: { top: { r: -6, y: -14 } }, round: { top: { r: -1, y: -36 } } },
  blink: { pose: { 'lid-l': { sy: 1 }, 'lid-r': { sy: 1 } }, ms: 620, every: [3, 6] },
};
