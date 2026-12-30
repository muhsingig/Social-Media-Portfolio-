import type { Rig } from '../../scripts/actor.ts';
/** The one that is always leaving. Laces are eyebrows, and they never hold still. */
export const sneaker: Rig = {
  id: 'sneaker', beat: 54, rest: 0.3, gaze: [11, 10],
  pivots: { all: [300, 570], tongue: [302, 392], 'brow-l': [226, 216], 'brow-r': [380, 212], 'lid-l': [226, 216], 'lid-r': [380, 212] },
  faces: {
    listening: { all: { r: -2 }, 'lid-l': { y: 14 }, 'lid-r': { y: 12 }, 'brow-l': { r: -12 }, 'brow-r': { r: 4 }, tongue: { sy: 0.7, sx: 0.88 } },
    talking: { all: { r: 4, y: -6 }, 'lid-l': { y: 4 }, 'lid-r': { y: 4 }, 'brow-l': { r: 6 }, 'brow-r': { r: -8 } },
    smug: { all: { r: 9 }, 'lid-l': { y: 50, r: -6 }, 'lid-r': { y: 30, r: -6 }, 'brow-l': { r: -34 }, 'brow-r': { r: -14 }, tongue: { r: -14, sy: 0.9 } },
    shocked: { all: { r: -3, y: -8 }, 'brow-l': { r: 34, sy: 1.1 }, 'brow-r': { r: -34, sy: 1.1 }, tongue: { sy: 1.16, r: 4 } },
    sulking: { all: { r: -8, y: 8 }, 'lid-l': { y: 54, r: 12 }, 'lid-r': { y: 48, r: -12 }, 'brow-l': { r: -78 }, 'brow-r': { r: 78 }, tongue: { sy: 0.5, sx: 0.8 } },
    quiet: { 'lid-l': { y: 26 }, 'lid-r': { y: 24 }, 'brow-l': { r: -52 }, 'brow-r': { r: 52 }, tongue: { sy: 0.24, sx: 0.7, o: 0 } },
  },
  resting: { listening: 'shut', talking: 'open', smug: 'small', shocked: 'round', sulking: 'shut', quiet: 'shut' },
  mouths: { shut: {}, small: { tongue: { sy: 0.84, sx: 0.92 } }, open: { tongue: { sy: 1 } }, wide: { tongue: { sy: 0.92, sx: 1.06 } }, round: { tongue: { sy: 1.14, sx: 0.9 } } },
  blink: { pose: { 'lid-l': { y: 108 }, 'lid-r': { y: 96 } }, ms: 90, every: [1.2, 3] },
};
