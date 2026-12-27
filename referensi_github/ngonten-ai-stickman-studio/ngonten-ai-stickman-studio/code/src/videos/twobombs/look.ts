// TWO BOMBS look: moods per take, the two flashes, transitions (cuts / dissolves / dips / flash cuts), caption pins.
import type { Tod } from '../../engine/look/look';
import {
  rgb,
  flash,
  type MoodKey,
  type FxEvent,
  type MoodName,
  type MoodState,
} from '../../engine/look/moods';
import { T0, T1, JUNC } from './stage';
import { BEAT_REAL, MERGED } from './timeline';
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
const SKY = { skyMix: 1, skyTop: rgb('#3f6fd8'), skyHor: rgb('#cfe0f6') };
// interiors: neutral warm fill (the base fill is blue-violet sky + red ground + lavender ambient + magenta lift = pink paper)
const INT = {
  fillSky: rgb('#dfe2ea'),
  fillGround: rgb('#d8c4a8'),
  ambCol: rgb('#ece4d6'),
  ambI: 0.45,
  lift: [0.018, 0.016, 0.014] as V3,
  gamma: [1, 1, 1] as V3,
  gain: [1.02, 1.0, 0.96] as V3,
  aoCol: rgb('#3a2a1e'),
  sat: 1.08,
  vib: 0.15,
  shTint: [1, 1, 1] as V3,
};
const L: Record<string, [MoodName, Partial<MoodState>]> = {
  morning: [
    'day',
    {
      ...SKY,
      lift: [0.02, 0.017, 0.016] as V3,
      ambCol: rgb('#e4e0d8'),
      fogCol: rgb('#d6e2f4'),
      fogD: 0.0035,
      fogH: 0.04,
      fogAuto: 0,
      fogMax: 0.6,
      sunEl: 38,
      sunI: 3.1,
    },
  ],
  sky: [
    'day',
    {
      ...SKY,
      ...INT,
      sat: 1.0,
      skyTop: rgb('#4f86dc'),
      skyHor: rgb('#cfe2f6'),
      fogD: 0.0,
      fogMax: 0,
      sunI: 3.0,
    },
  ],
  map: [
    'day',
    {
      ...SKY,
      fogD: 0,
      fogMax: 0,
      sunEl: 62,
      sunI: 2.6,
      fillI: 2.6,
      vignette: 0.3,
      ao: 0.8,
    },
  ],
  after: [
    'explosion',
    {
      fogD: 0.006,
      fogH: 0.03,
      fogAuto: 0,
      fogMax: 0.55,
      skyTop: rgb('#5a4a6a'),
      skyHor: rgb('#e8a070'),
      sunEl: 26,
    },
  ],
  burning: [
    'explosion',
    {
      fogD: 0.006,
      fogH: 0.03,
      fogAuto: 0,
      fogMax: 0.6,
      skyTop: rgb('#3a2840'),
      skyHor: rgb('#ff8a4a'),
      fireI: 8,
      exposure: 1.0,
    },
  ],
  hazy: [
    'day',
    {
      skyMix: 1,
      skyTop: rgb('#8a90a8'),
      skyHor: rgb('#e8d0b8'),
      fogCol: rgb('#d8c8b8'),
      fogD: 0.01,
      fogH: 0.05,
      fogAuto: 0,
      fogMax: 0.6,
      sat: 1.0,
      sunI: 2.2,
    },
  ],
  office: [
    'day',
    {
      ...INT,
      fillScale: 0.26,
      sunI: 2.0,
      sunCol: rgb('#ffd49c'),
      practCol: rgb('#ffb86a'),
      vignette: 0.75,
      ...SKY,
      fogD: 0.0012,
      fogH: 0.0,
      fogAuto: 0,
      fogMax: 0.22,
      fogCol: rgb('#f0dcc0'),
      sunEl: 28,
      shafts: 1.25,
      shaftCol: rgb('#ffd8a0'),
      dust: 1.0,
      rimCol: rgb('#ffc47a'),
      rimI: 0.75,
      moonCol: rgb('#7aa0f4'),
      moonI: 1.5,
      practI: 4.0,
      contrast: 1.1,
      exposure: 1.06,
    },
  ] /* v14: cool window FILL vs the warm lamps + rim (warm/cool contrast) */ /* v13: Rick-style office - a warm low window key with long shafts, deeper falloff, warm rim + lamp glow, dust haze */,
  wreck: [
    'day',
    {
      ...INT,
      fillScale: 0.7,
      sunI: 2.4,
      vignette: 0.42,
      ...SKY,
      skyTop: rgb('#6a5a6a'),
      skyHor: rgb('#e8b088'),
      fogD: 0.004,
      fogCol: rgb('#c8a890'),
      fogAuto: 0,
      fogMax: 0.5,
      shafts: 0.9,
      dust: 1,
      sat: 1.0,
      exposure: 1.0,
    },
  ],
  room: [
    'day',
    {
      ...INT,
      fillScale: 0.8,
      sunI: 2.6,
      vignette: 0.48,
      moonCol: rgb('#a8bff0'),
      moonI: 0.6,
      rimCol: rgb('#ffc47a'),
      rimI: 0.7,
      practCol: rgb('#ffb466'),
      contrast: 1.06,
      ...SKY,
      fogD: 0,
      fogMax: 0,
      sunEl: 30,
      shafts: 0.8,
      dust: 0.5,
      sat: 1.02,
      gain: [1.0, 1.0, 0.97],
      practI: 1.5,
      charTint: rgb('#fff0e0'),
    },
  ],
  oldroom: [
    'day',
    {
      ...INT,
      fillScale: 0.8,
      sunI: 2.8,
      vignette: 0.5,
      moonCol: rgb('#a8bff0'),
      moonI: 0.6,
      rimCol: rgb('#ffc47a'),
      rimI: 0.7,
      practCol: rgb('#ffb066'),
      practI: 2.2,
      contrast: 1.07,
      gain: [1.04, 1.0, 0.94],
      ...SKY,
      fogD: 0,
      fogMax: 0,
      sunEl: 28,
      shafts: 1,
      dust: 0.6,
      charTint: rgb('#ffe2bc'),
    },
  ],
  coast: [
    'day',
    {
      ...SKY,
      ...INT,
      fillSky: rgb('#d8e2f0'),
      lift: [0.02, 0.017, 0.016] as V3,
      ambCol: rgb('#e4e0d8'),
      fogCol: rgb('#d6e4f4'),
      fogD: 0.0022,
      fogH: 0.03,
      fogAuto: 0,
      fogMax: 0.6,
      sunEl: 34,
    },
  ],
  harbour: [
    'day',
    {
      ...SKY,
      lift: [0.02, 0.017, 0.016] as V3,
      fogCol: rgb('#d6e2f4'),
      fogD: 0.0022,
      fogH: 0.02,
      fogAuto: 0,
      fogMax: 0.55,
    },
  ],
};
const sunW: Record<string, number> = {
  morning: 120,
  after: 59.63,
  burning: 60,
  office: 200,
  wreck: 200,
  coast: 150,
  harbour: 200,
};
const mk = (
  at0: string | number,
  l: string,
  scene: any = {},
  o: Partial<MoodState> = {},
  blend = 0
): MoodKey =>
  ({
    at: typeof at0 === 'string' && MERGED.includes(at0) ? BEAT_REAL[at0] : at0,
    mood: L[l][0],
    o: { ...L[l][1], ...o },
    blend,
    scene: { sunAzWorld: sunW[l] ?? 140, ...scene },
  }) as MoodKey;
const lamps = (pts: V3[], i = 2.5) => ({
  practicals: pts.slice(0, 4).map((p) => ({ p, i, bulb: 0, flicker: 0 })),
});
const OFFL: V3[] = [
  [497, 2.7, -1],
  [502.5, 2.7, -1],
  [497, 2.7, 2.5],
  [502.5, 2.7, 2.5],
];
/* v15: office lit like the certificate room - warm pools from the two desk lamps (his drafting lamp, the boss's green banker's lamp), two dimmer pendants */
const OFFP = {
  practicals: [
    { p: [497.95, 1.22, -2.72] as V3, i: 4.2, bulb: 0.06, flicker: 0 },
    { p: [502.05, 1.02, -3.55] as V3, i: 4.2, bulb: 0.06, flicker: 0 },
    { p: [497, 2.7, -1] as V3, i: 1.1, bulb: 0, flicker: 0 },
    { p: [502.5, 2.7, 0.5] as V3, i: 1.1, bulb: 0, flicker: 0 },
  ],
};
const FIRES: V3[] = [
  [-48, 3, -45],
  [-75, 4, -34],
  [-120, 5, -48],
  [-30, 3, -33],
];
/* v9: the last calm morning is bright again - high sun so the road is sunlit (not the shaded street), warm fill, saturated */
const SUNNY: Partial<MoodState> = {
  sunEl: 66,
  sunI: 3.4,
  ambCol: rgb('#f2e6d0'),
  ambI: 0.55,
  sat: 1.2,
  vib: 0.25,
  gain: [1.05, 1.0, 0.93] as V3,
  fogCol: rgb('#e6ecf4'),
  fogMax: 0.35,
};
export const MOODS: MoodKey[] = [
  mk('hook', 'after', { fire: FIRES.slice(0, 2) }),
  mk('train', 'coast'),
  mk('map1', 'map'),
  mk('name', 'office', OFFP),
  mk('ships', 'office', OFFP),
  mk('sent', 'map'),
  mk('calendar', 'room', {
    practicals: [{ p: [200.2, 1.9, -0.4], i: 2.8, bulb: 0, flicker: 0 }],
  }),
  mk('clock', 'morning', {}, { ...SUNNY, skyMix: 0, fogMax: 0.12 }),
  mk('hears', 'morning', {}, { ...SUNNY, skyMix: 0, fogMax: 0.12 }),
  mk('bomber', 'morning', {}, { ...SUNNY, skyMix: 0, fogMax: 0.12 }),
  mk('white', 'morning', {}, SUNNY),
  mk(
    T0 - 0.3,
    'morning',
    {},
    { skyTop: rgb('#ffd870'), skyHor: rgb('#fff2c8'), skyMix: 1, sunDisc: 0 },
    0.25
  ) /* v9: the sky blooms white-yellow behind him over ~4 frames */,
  mk(
    'km',
    'morning',
    {},
    {
      ...SUNNY,
      sunI: 3.0,
      sunEl: 22,
      sunCol: rgb('#ffe6c4'),
      tint: [0.93, 0.98, 1.06] as V3,
      fogD: 0.0006,
      fogH: 0,
      fogAuto: 0,
      fogMax: 0.08,
      fogCol: rgb('#b8cce8'),
      skyMix: 0,
      sat: 1.22,
      vib: 0.3,
      contrast: 1.3,
      exposure: 0.95,
      lift: [-0.025, -0.025, -0.015] as V3,
      gain: [1.02, 1.0, 0.97] as V3,
      bloomI: 0.1,
      shafts: 0,
      dust: 0,
      vignette: 0.35,
    }
  ),
  /* v16: no peach veil - no shafts/dust, fuller contrast + saturation */ /* v15: clear warm low morning sun; far city melts into the warm dome horizon */ mk(
    'blast',
    'morning',
    {},
    {
      ...SUNNY,
      sunI: 2.4,
      sat: 1.1,
      skyTop: rgb('#6a7ab0'),
      skyHor: rgb('#e8c8a0'),
    }
  ),
  mk(
    'thrown',
    'morning',
    {},
    {
      ...SUNNY,
      sunI: 2.4,
      sat: 1.1,
      skyTop: rgb('#6a7ab0'),
      skyHor: rgb('#e8c8a0'),
    }
  ),
  mk(26.2, 'after', { sunAzWorld: 120 }, {}, 0.65),
  /* v13: same sun azimuth as the blast (the azimuth used to swap mid-blend = a 3-frame light flip); the dark comes in over 0.65 s */ /* v11: the street is still sunlit + intact until the wave hits (26.2), then the light dies into the dust */ mk(
    'ears',
    'after',
    { fire: FIRES.slice(0, 2) }
  ),
  mk('fire', 'burning', { fire: FIRES }),
  mk(
    'station',
    'morning',
    {},
    { fogCol: rgb('#e0d4c8'), fogD: 0.008, skyHor: rgb('#e8d8c8') }
  ),
  mk('home', 'map'),
  mk('office', 'office', OFFP),
  mk('walkin', 'office', OFFP),
  mk('boss', 'office', OFFP),
  mk('says', 'office', OFFP),
  mk('laughs', 'office', OFFP),
  mk('window', 'office', OFFP),
  mk('flash2', 'after', lamps(OFFL), { fogD: 0, fogMax: 0 }),
  mk(
    'km2',
    'morning',
    { sunAzWorld: 200 },
    {
      ...SUNNY,
      sunI: 3.0,
      sunEl: 30,
      skyMix: 0,
      fogD: 0.0006,
      fogH: 0,
      fogAuto: 0,
      fogMax: 0.15,
      fogCol: rgb('#b8cce8'),
      sat: 1.22,
      vib: 0.3,
      contrast: 1.16,
      exposure: 0.97,
      lift: [0, 0, 0.01] as V3,
      gain: [1.02, 1.0, 0.97] as V3,
      bloomI: 0.2,
      shafts: 0,
      dust: 0,
    }
  ),
  mk('up', 'wreck'),
  mk('old', 'oldroom', {
    practicals: [{ p: [261.5, 0.55, -2.15], i: 2.2, bulb: 0, flicker: 0 }],
  }),
  mk('cert', 'oldroom', {
    practicals: [{ p: [261.5, 0.55, -2.15], i: 2.2, bulb: 0, flicker: 0 }],
  }),
  mk('echo', 'after', { fire: FIRES.slice(0, 2) }),
  mk('echo2', 'after', { fire: FIRES.slice(0, 2) }),
];
export const FX: FxEvent[] = [
  flash(T0 - 0.02, 1.0, '#fff8ec'),
  flash(T1, 0.9, '#fff8ec'),
];
// v5: NO slice-wipes anywhere - face-to-face changes are blur-whips, map/insert changes plain dissolves (guard off)
const TRANSITIONS0 = [
  /* v7: 9 whips (location jumps only), 4 map push-throughs (dissolve at the end of the push into the dot), a dip for 'years later', cuts inside a location */
  { at: 'train', kind: 'whip' as const, dir: 1, ang: 0.3 },
  { at: 'map1', kind: 'whip' as const, dir: -1, ang: 0.3 },
  {
    at: 'name',
    kind: 'cut' as const,
  } /* v8: push-through, then a clean cut on the motion (no double image) */,
  { at: 'ships', kind: 'cut' as const },
  {
    at: 'sent',
    kind: 'dip' as const,
    frames: 12,
  } /* v16: a soft dip on the push (no whip blur frames, no face-over-map double image) */,
  {
    at: 'calendar',
    kind: 'cut' as const,
  } /* v8: push-through, then a clean cut on the motion (no double image) */,
  { at: 'clock', kind: 'whip' as const, dir: -1, ang: 0.3 },
  { at: 'hears', kind: 'cut' as const },
  { at: 'bomber', kind: 'cut' as const },
  { at: 'white', kind: 'cut' as const },
  { at: 'km', kind: 'flash' as const },
  { at: 'blast', kind: 'cut' as const },
  { at: 'thrown', kind: 'cut' as const },
  { at: 'ears', kind: 'whip' as const, dir: 1, ang: 0.3 },
  { at: 'fire', kind: 'cut' as const },
  { at: 'station', kind: 'whip' as const, dir: 1, ang: 0.3 },
  { at: 'home', kind: 'whip' as const, dir: -1, ang: 0.3 },
  {
    at: 'office',
    kind: 'cut' as const,
  } /* v8: push-through, then a clean cut on the motion (no double image) */,
  {
    at: 'walkin',
    kind: 'whip' as const,
    dir: 1,
    ang: 0.3,
  } /* v10: whip from the calendar to the door (was a hard cut) */,
  { at: 'boss', kind: 'cut' as const },
  { at: 'says', kind: 'cut' as const },
  { at: 'laughs', kind: 'cut' as const },
  { at: 'window', kind: 'cut' as const },
  { at: 'flash2', kind: 'cut' as const },
  {
    at: 'km2',
    kind: 'cut' as const,
  } /* v16: a short dip instead of the whip (no blur frames, no double image) */,
  {
    at: 'up',
    kind: 'cut' as const,
  } /* v16: short dip (no hard switch, no double image); v8: push-through, then a clean cut on the motion (no double image) */,
  {
    at: 'old',
    kind: 'whip' as const,
    dir: 1,
    ang: 0.3,
  } /* v10: no fade through black */,
  { at: 'cert', kind: 'cut' as const },
  {
    at: 'echo',
    kind: 'cut' as const,
  } /* v11: a MATCH cut - old face CU -> young burned face CU in the same screen spot */,
  { at: 'echo2', kind: 'cut' as const },
];
export const TRANSITIONS = TRANSITIONS0.filter(
  (x) => !MERGED.includes(x.at as string)
); /* v9: merged beats have no edit */
export const CAPTIONS: any[] = [
  { from: 0, to: 99, y: 0.7 },
]; /* v16: ONE caption height for the whole film - framing moves instead */
export const KEYS: any[] = [];
const BOSS_F: V3 = [501.0, 1.25, -4.15];
/* v13: the OTS blur EASES in over 12 frames (one rule per frame, px 0 -> 18) - no 1-frame focus pop */
export const FOCUS: any[] = [
  ...Array.from({ length: 12 }, (_, i) => ({
    from: 42.2 + i / 30,
    to: 42.2 + (i + 1) / 30 - 1e-4,
    focus: BOSS_F,
    px: (8 * (i + 1)) / 13,
  })),
  {
    from: 42.2 + 12 / 30,
    to: 47.25,
    focus: BOSS_F,
    px: 8 /* v15: 18 -> 8: the harbour through the window stays readable */,
  } /* v13: OTS - boss sharp, his shoulder soft */,
];
export const LOOK_DEBUG = false;
void JUNC;
export const CAPTION_STYLE = {
  proper: ['hiroshima', 'nagasaki', 'japan', 'tsutomu', 'yamaguchi', 'august'],
  size: 100,
  stroke: 7,
  weight: 800,
  font: 'Baloo2Caps, "Arial Rounded MT Bold", sans-serif',
  fontUrl: 'twobombs/fonts/Baloo2.ttf',
  shadow: 5,
  shadowA: 0.55,
};
export const INK_PX = 3.5; // v4: Rick-weight outlines on all set geometry (~2 px at 540, ~3.5 px at 1080)
