import type { Rig } from '../../scripts/actor.ts';
/** The vain one. Half-closed is its natural state. The lips do as little as possible. */
export const palette: Rig = {
  id: 'palette', beat: 98, rest: 1.2, gaze: [20, 14],
  pivots: { all: [300, 570], mirror: [300, 330], shine: [300, 232], lips: [300, 490], 'brow-l': [130, 350], 'brow-r': [470, 350], 'lash-l': [182, 414], 'lash-r': [418, 414] },
  faces: {
    listening: { all: { r: -2 }, 'lid-l': { y: 36 }, 'lid-r': { y: 40 }, 'brow-r': { y: -6 } },
    talking: { all: { r: -4 }, 'lid-l': { y: 48 }, 'lid-r': { y: 34 }, 'brow-r': { y: -14, r: -5 }, shine: { x: 26 } },
    smug: { all: { r: -6 }, 'lid-l': { y: 60 }, 'lid-r': { y: 56 }, 'low-l': { y: -10 }, 'low-r': { y: -10 }, 'brow-l': { y: -8 }, 'brow-r': { y: -20, r: -8 }, shine: { x: 60 } },
    shocked: { mirror: { y: -14 }, 'brow-l': { y: -28, r: 5 }, 'brow-r': { y: -28, r: -5 }, shine: { x: -50 }, lips: { sx: 1.05, sy: 1.05 } },
    sulking: { all: { r: 4 }, mirror: { sy: 0.94 }, 'lid-l': { y: 66 }, 'lid-r': { y: 66 }, 'brow-l': { y: 12, r: 11 }, 'brow-r': { y: 12, r: -11 }, lips: { sx: 0.9, y: -3 } },
    quiet: { 'lid-l': { y: 32 }, 'lid-r': { y: 32 }, 'brow-l': { r: -5 }, 'brow-r': { r: 5 } },
  },
  resting: { listening: 'shut', talking: 'small', smug: 'shut', shocked: 'round', sulking: 'shut', quiet: 'shut' },
  blink: { pose: { 'lid-l': { y: 104 }, 'lid-r': { y: 104 } }, ms: 340, every: [3.5, 7] },
};
