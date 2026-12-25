// GLASSDROP look (builder): moods per take, transitions (SHOTLIST counts), caption pins, the take-1 focus pull, key objects.
import type { Tod } from '../../engine/look/look';
import type { MoodKey } from '../../engine/look/moods';
import { D } from './props';
export const TOD: [number, Tod][] = [[0, 'day']];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
export const MOOD = (_f: number) => 0;
type V3 = [number, number, number];
// hall: warm window key from the right-wall windows (sun from +x +z), chandelier practicals
const HALL = {
  sunAzWorld: 49,
  practicals: [
    { p: [0, 4.5, -8.2] as V3, i: 5, bulb: 0.06, flicker: 0.25 },
    { p: [0, 4.5, -3.0] as V3, i: 5, bulb: 0.06, flicker: 0.25 },
    { p: [-1.4, 1.6, -11.0] as V3, i: 2.5, flicker: 0.3 },
  ],
};
const PAL = { sunEl: 42, shafts: 0 };
const UW = {
  tint: [0.78, 1.0, 1.08] as V3,
  sat: 1.05,
  vignette: 0.4,
  bloomI: 1.2,
  fogD: 0,
  dust: 0,
  shafts: 0,
};
const DIAG = {
  sat: 0.82,
  vignette: 0.42,
  bloomI: 1.25,
  bloomThr: 0.8,
  fogD: 0,
  dust: 0,
  shafts: 0,
};
export const MOODS: MoodKey[] = [
  { at: 'hook', mood: 'interior-palace', o: PAL, scene: HALL },
  {
    at: 'drip',
    mood: 'night-fire',
    o: { stars: 0, moonI: 0.15, fillScale: 0.3, fireI: 5 } as any,
    scene: { fire: [[40, 0.2, -1.05]], sunAzWorld: 0 },
  },
  { at: 'plunge', mood: 'day', o: UW, scene: { sunAzWorld: 0 } },
  {
    at: 'palace',
    mood: 'golden',
    o: { sunAz: 140, sunEl: 24, fogD: 0.003, fogAuto: 0 } as any,
    scene: {},
  },
  { at: 'court', mood: 'interior-palace', o: PAL, scene: HALL },
  { at: 'shell', mood: 'day', o: UW, scene: { sunAzWorld: 0 } },
  {
    at: 'squeeze',
    mood: 'interior-palace',
    o: { ...PAL, ...DIAG },
    scene: HALL,
  },
  { at: 'balloon', mood: 'interior-palace', o: PAL, scene: HALL },
  {
    at: 55.6,
    mood: 'interior-palace',
    blend: 1.6,
    o: { ...PAL, exposure: 0.82, tint: [1.05, 0.86, 1.02] },
    scene: HALL,
  },
  { at: 'dayon', mood: 'interior-palace', o: PAL, scene: HALL },
];
import { flash } from '../../engine/look/moods';
export const FX = [flash(35.5, 0.35, '#fff6e8')];
export const TRANSITIONS = [
  { at: 'tadpole', kind: 'cut' as const },
  { at: 'anatomy', kind: 'dissolve' as const, frames: 8 }, // graphic match: tadpole -> drop
  { at: 'drip', kind: 'cut' as const },
  { at: 'plunge', kind: 'cut' as const }, // hidden: zoom-through into the water
  { at: 'palace', kind: 'auto' as const, frames: 8 }, // place change: underwater -> the palace exterior
  { at: 'court', kind: 'cut' as const }, // cut inside
  { at: 'duke', kind: 'cut' as const }, // hard cut on the laugh
  { at: 'swing', kind: 'cut' as const },
  { at: 'swingHit', kind: 'cut' as const },
  { at: 'swingKing', kind: 'cut' as const },
  { at: 'anvil', kind: 'cut' as const },
  { at: 'cracks', kind: 'cut' as const }, // hidden: whip-tilt down with the sledge
  { at: 'pistol', kind: 'cut' as const }, // cut on the sledge-to-guard (no ghosted double faces)
  { at: 'bullet', kind: 'cut' as const }, // hidden: through the muzzle smoke
  { at: 'red', kind: 'cut' as const },
  { at: 'snap', kind: 'cut' as const }, // THE hard cut, "The tail snaps."
  { at: 'snapPalm', kind: 'cut' as const },
  { at: 'snapFace', kind: 'cut' as const },
  { at: 'shell', kind: 'dip' as const, frames: 8 },
  { at: 'squeeze', kind: 'cut' as const }, // match cut: same drop, same screen place
  { at: 'hithead', kind: 'cut' as const },
  { at: 'crack', kind: 'cut' as const },
  { at: 'balloon', kind: 'dissolve' as const, frames: 8 }, // graphic match: round head -> round bladder
  { at: 'dayon', kind: 'dissolve' as const, frames: 10 },
  { at: 'handover', kind: 'cut' as const },
  { at: 'dayonEnd', kind: 'cut' as const }, // time skip
];
export const CAPTIONS = [
  { from: 0, to: 63.7, y: 0.8 }, // ONE caption band for the whole film (judge v16): objects are framed above it
];
// take 1: 15-frame rack from the drop (lens ~9 cm) to the king's face (~0.75 m), landing on "king"
const sm = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
export const FOCUS = [
  {
    from: 0,
    to: 1.05,
    focus: (rt: number) => 0.09 + 0.66 * sm(0.22, 0.72, rt),
    px: 26,
  },
];
export const KEYS = [
  { from: 'hook', to: 'tadpole', at: D.hook, r: 0.14 },
  { from: 'anatomy', to: 'drip', at: D.cushionDrop, r: 0.14 },
  { from: 'duke', to: 'swing', at: D.dukeFg, r: 0.14 },
  { from: 'swing', to: 'anvil', at: D.pedDrop, r: 0.14 },
  { from: 'anvil', to: 'cracks', at: D.anvilDrop, r: 0.14 },
  { from: 'pistol', to: 'bullet', at: D.pedDrop, r: 0.14 },
  { from: 'bullet', to: 'red', at: D.pedDrop, r: 0.12 },
  { from: 'snap', to: 'shell', at: D.snapDrop, r: 0.14 },
  { from: 'squeeze', to: 'crack', at: D.secPed, r: 0.22 },
  { from: 'crack', to: 'balloon', at: D.secHold, r: 0.25 },
  { from: 'dayon', to: 63.7, at: D.endDrop, r: 0.14 },
];
export const LOOK_DEBUG = false;
