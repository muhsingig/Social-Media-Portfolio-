import type { Rig } from '../../scripts/actor.ts';
/** The institution. Moves as little as a building should. Its shutters are slow and so is it. */
export const bank: Rig = {
  id: 'bank', beat: 108, rest: 360, gaze: [18, 11],
  pivots: { all: [300, 574], 'brow-l': [300, 44], 'brow-r': [300, 44], coin: [338, 522], knob: [300, 32] },
  faces: {
    listening: { 'lid-l': { y: 22 }, 'lid-r': { y: 22 }, coin: { o: 0, y: -70 } },
    talking: { 'lid-l': { y: 16 }, 'lid-r': { y: 30 }, 'brow-l': { r: 2 }, coin: { o: 0, y: -70 } },
    smug: { 'lid-l': { y: 46 }, 'lid-r': { y: 46 }, 'low-l': { y: -12 }, 'low-r': { y: -12 }, 'brow-l': { r: 3 }, 'brow-r': { r: -6 }, coin: { o: 0, y: -70 } },
    shocked: { all: { y: -3 }, 'brow-l': { r: 9, y: -14 }, 'brow-r': { r: -9, y: -14 }, knob: { y: -26 }, coin: { o: 1 } },
    sulking: { all: { y: 4 }, 'lid-l': { y: 58 }, 'lid-r': { y: 58 }, 'brow-l': { r: -3, y: 9 }, 'brow-r': { r: 3, y: 9 }, coin: { o: 0, y: -70 } },
    quiet: { 'lid-l': { y: 30 }, 'lid-r': { y: 30 }, coin: { o: 0, y: -70 } },
  },
  resting: { listening: 'shut', talking: 'small', smug: 'shut', shocked: 'open', sulking: 'small', quiet: 'small' },
  blink: { pose: { 'lid-l': { y: 92 }, 'lid-r': { y: 92 } }, ms: 460, every: [5, 9] },
};
