import type { Rig } from '../../scripts/actor.ts';
/** The gossip. Leans in, looks sideways, and lifts its lid when the news is good. */
export const kettle: Rig = {
  id: 'kettle', beat: 82, rest: 0.8, gaze: [19, 17],
  pivots: { all: [300, 560], top: [376, 198], handle: [290, 268], spout: [300, 420], dent: [170, 420], glint: [366, 384], 'lid-l': [216, 278], 'lid-r': [358, 268] },
  faces: {
    listening: { all: { r: 2 }, 'lid-l': { y: 14 }, 'lid-r': { y: 10 } },
    talking: { all: { r: 5, x: 6 }, 'lid-l': { y: 30 }, 'lid-r': { y: 12 }, 'low-l': { y: -10 }, spout: { r: -3 } },
    smug: { all: { r: -3 }, 'lid-l': { y: 48 }, 'lid-r': { y: 40 }, 'low-l': { y: -20 }, 'low-r': { y: -18 }, handle: { r: 3 } },
    shocked: { all: { r: -4, y: -4 }, top: { r: 24, y: -20, x: 6 }, handle: { sy: 1.1, y: -4 }, spout: { r: 5 } },
    sulking: { all: { r: 5, y: 8 }, 'lid-l': { y: 60, r: 9 }, 'lid-r': { y: 54, r: -9 }, spout: { r: 13 }, handle: { sy: 0.9 }, top: { y: 4 } },
    quiet: { 'lid-l': { y: 44 }, 'lid-r': { y: 40 }, spout: { r: 6 }, dent: { sy: 0.1 }, glint: { sy: 0.02 } },
  },
  resting: { listening: 'shut', talking: 'small', smug: 'shut', shocked: 'round', sulking: 'shut', quiet: 'shut' },
  mouths: { open: { top: { r: 5, y: -4 } }, wide: { top: { r: 7, y: -5 } } },
  blink: { pose: { 'lid-l': { y: 106 }, 'lid-r': { y: 96 } }, ms: 150, every: [2.4, 5.5] },
};
