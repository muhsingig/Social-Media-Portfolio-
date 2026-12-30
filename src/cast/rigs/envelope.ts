import type { Rig } from '../../scripts/actor.ts';
/** The new one. Nobody has told it who it is yet, so it is mostly eyes. */
export const envelope: Rig = {
  id: 'envelope', beat: 96, rest: 1, gaze: [15, 14],
  pivots: { all: [300, 560], flap: [300, 206], jaw: [300, 330], letter: [300, 340], string: [300, 260], 'eye-l': [190, 262], 'eye-r': [412, 256] },
  faces: {
    listening: { 'lid-l': { y: 12 }, 'lid-r': { y: 12 }, letter: { y: 40 } },
    talking: { all: { r: -2 }, 'lid-l': { y: 6 }, 'lid-r': { y: 8 }, letter: { y: 14 } },
    smug: { all: { r: 3 }, 'lid-l': { y: 42 }, 'lid-r': { y: 32 }, 'low-l': { y: -14 }, 'low-r': { y: -14 }, letter: { y: 40 }, string: { r: -4 } },
    shocked: { all: { y: -8 }, string: { y: -20 }, letter: { y: 0 } },
    sulking: { all: { r: -3, y: 6 }, 'lid-l': { y: 50 }, 'lid-r': { y: 50 }, letter: { y: 40 }, string: { y: 12 } },
    // Blank. Nobody has woken it yet, so it has no face at all.
    quiet: { 'eye-l': { sx: 0.01, sy: 0.01, o: 0 }, 'eye-r': { sx: 0.01, sy: 0.01, o: 0 }, string: { o: 0, y: 30 }, letter: { y: 40, o: 0 }, 'lid-l': { y: 90 }, 'lid-r': { y: 90 } },
  },
  resting: { listening: 'shut', talking: 'small', smug: 'shut', shocked: 'open', sulking: 'shut', quiet: 'shut' },
  mouths: { shut: {}, small: { flap: { y: -8 }, jaw: { y: 6 } }, open: { flap: { y: -26, sy: 0.96 }, jaw: { y: 20 } }, wide: { flap: { y: -16 }, jaw: { y: 14, r: 2 } }, round: { flap: { y: -24, sy: 0.94 }, jaw: { y: 12 } } },
  blink: { pose: { 'lid-l': { y: 90 }, 'lid-r': { y: 90 } }, ms: 170, every: [2.4, 5] },
};
