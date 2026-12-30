import type { Rig } from '../../scripts/actor.ts';
/** The honest one. One eye, two jaws and no idea what tact is. */
export const peg: Rig = {
  id: 'peg', beat: 74, rest: 0.9, gaze: [30, 26],
  pivots: { all: [244, 440], 'jaw-l': [0, 0], 'jaw-r': [0, 0], 'lid-l': [0, 0], 'low-l': [0, 0], 'brow-l': [0, 0] },
  faces: {
    listening: { 'brow-l': { x: -34, y: -54, r: -4 }, 'lid-l': { x: 9, y: 14 } },
    talking: { all: { r: 2 }, 'brow-l': { x: -39, y: -63, r: 3 } },
    smug: { all: { r: -5 }, 'brow-l': { x: -23, y: -37, r: -12 }, 'lid-l': { x: 30, y: 48 }, 'low-l': { x: -14, y: -22 } },
    shocked: { all: { r: -3 }, 'brow-l': { x: -55, y: -88, r: -2 } },
    sulking: { all: { r: 9 }, 'brow-l': { x: -14, y: -22, r: 12 }, 'lid-l': { x: 32, y: 52, r: 8 } },
    quiet: { 'brow-l': { x: -32, y: -51 }, 'lid-l': { x: 14, y: 22 } },
  },
  resting: { listening: 'shut', talking: 'small', smug: 'shut', shocked: 'wide', sulking: 'shut', quiet: 'shut' },
  mouths: {
    shut: {}, small: { 'jaw-r': { r: -6 }, 'jaw-l': { r: 4 } }, open: { 'jaw-r': { r: -15 }, 'jaw-l': { r: 9 } },
    wide: { 'jaw-r': { r: -21 }, 'jaw-l': { r: 11 } }, round: { 'jaw-r': { r: -11 }, 'jaw-l': { r: 8 } },
  },
  blink: { pose: { 'lid-l': { x: 76, y: 122 } }, ms: 120, every: [2, 4.5] },
};
