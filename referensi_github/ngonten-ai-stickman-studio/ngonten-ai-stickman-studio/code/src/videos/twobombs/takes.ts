// TWO BOMBS camera: one take per SHOTLIST row. Authored POV keys (camera position + aim + vertical lens); every move
// lands on the stressed syllable of its noun (w('word')). Maps are shot top-down on the map table.
import {
  key,
  w,
  type Take,
  type Kick,
  type Whip,
  type Flash,
  type Props,
  type Setup,
} from '../../engine/camera/takes_api';
import type { V3 } from '../../engine/core/clock';
import { BEAT_REAL as R, MERGED } from './timeline';
import {
  JUNC,
  CLOCK_P,
  HEARS,
  BOSS,
  TSU_AT_BOSS,
  TSU_DESK,
  PASS,
  OLD_SEAT,
  OLD_WIN,
  OLD_CERT,
  STATION_TRAIN,
} from './stage';
import {
  OFFICE,
  LODGE,
  OLDROOM,
  STATION,
} from '../../engine/kits/japan45/sets';
import { MAPT, mapAt, planePt, chutePt } from './geo';

/** authored camera: from -> look at, vertical lens */
// `up` (fraction of frame height): tilt the aim down so the whole picture rides up - faces end above the caption band (y 0.72)
const pv = (
  at: any,
  from: V3,
  look0: V3,
  fov: number,
  o: Partial<Setup> & { up?: number } = {}
) => {
  const { up = 0, ...rest } = o;
  let look = look0;
  if (up) {
    const d = [look0[0] - from[0], look0[1] - from[1], look0[2] - from[2]],
      h = Math.hypot(d[0], d[2]),
      L = Math.hypot(h, d[1]);
    const pitch =
        Math.atan2(d[1], h) -
        Math.atan(2 * up * Math.tan((fov * Math.PI) / 360)),
      k = (L * Math.cos(pitch)) / h;
    look = [
      from[0] + d[0] * k,
      from[1] + L * Math.sin(pitch),
      from[2] + d[2] * k,
    ];
  }
  return key(at, `pos:${look.map((v) => v.toFixed(3)).join(',')},0.2`, 'MS', {
    shot: 'pov',
    from: `pos:${from.map((v) => v.toFixed(3)).join(',')}`,
    fov,
    creep: 1.5,
    ...rest,
  });
};
/** top-down on the map table: aim at map offset (x, z), height h above the map */
const mp = (
  at: any,
  x: number,
  z: number,
  h: number,
  fov: number,
  o: Partial<Setup> = {}
) => {
  // the map sits in the TOP 2/3 of the frame (the aim is pushed down-screen by 0.16 h) so captions never cover map labels
  const c = mapAt(x, z),
    d = 0;
  h *= 0.8;
  return pv(
    at,
    [c[0], c[1] + h, c[2] + h * 0.1 + d],
    [c[0], c[1], c[2] + d],
    fov,
    { creep: 1, ...o }
  );
};
const HK: V3 = [JUNC[0] + 2.2, 1.12, JUNC[2] + 0.3]; // his head at the junction (hook / echo)
export const PROPS: Props = {};
const mid3 = (a: V3, b: V3): V3 => [
  (a[0] + b[0]) / 2,
  (a[1] + b[1]) / 2,
  (a[2] + b[2]) / 2,
];
/* v8: shared poses where one take hands straight on to the next (matched cut = continuous camera) */
const TA: V3 = [
  501.05, 0, -2.25,
]; /* v13: the v12 stand point - camera positions keep it, looks use the new one */
const SAYS_A: [V3, V3] = [
  [TSU_AT_BOSS[0] + 0.15, 1.12, BOSS[2] + 0.45],
  [TSU_AT_BOSS[0], 1.0, TSU_AT_BOSS[2]],
];
const LAUGH_A: [V3, V3] = [
  [BOSS[0] - 0.4, 1.12, BOSS[2] + 1.95],
  [BOSS[0], 1.02, BOSS[2]],
];
const OLD_END: [V3, V3] = [
  [OLD_WIN[0] + 2.7, 1.2, OLD_WIN[2] + 0.45],
  [OLD_WIN[0] - 0.3, 1.1, OLD_WIN[2] - 0.3],
];
const TAKES0: Take[] = [
  {
    name: 'hook',
    fill: false,
    why: 'low MS: bandaged Tsutomu, the mushroom cloud towering over the roofs behind him down the cross street; slow push landing on "bomb"',
    keys: [
      pv(
        R.hook,
        [HK[0] + 2.7, 0.88, HK[2] + 0.35],
        [HK[0] - 3, 1.75, HK[2] - 0.1],
        64,
        { creep: 0, up: 0.08 }
      ),
      pv(
        0.05,
        [HK[0] + 2.35, 0.92, HK[2] + 0.28],
        [HK[0] - 3, 1.8, HK[2] - 0.1],
        60,
        { move: 'push', dur: 1.6, creep: 1, up: 0.08 }
      ) /* v6: he walks into the lens, so the camera pushes less */,
    ],
  },
  {
    name: 'train',
    fill: false,
    why: 'alongside the moving carriage (sea behind camera, hills behind the train): push to his window on "train"',
    keys: [
      pv(
        R.train,
        [PASS[0] - 3.2, 1.05, 7.2],
        [PASS[0] - 0.4, 1.05, PASS[2]],
        46
      ),
      pv(
        w('train'),
        [PASS[0] - 1.0, 1.1, 4.4],
        [PASS[0] - 0.1, 1.08, PASS[2]],
        40,
        { move: 'push', dur: 0.7, creep: 1.5 }
      ),
    ],
  },
  {
    name: 'map1',
    fill: false,
    why: 'top-down: map of Japan, the line Hiroshima -> Nagasaki; a 2nd cloud pops at Nagasaki on "next one"; creep toward it',
    keys: [
      mp(
        R.map1,
        -0.12,
        0.28,
        4.15,
        44
      ) /* v12: tighter - no table band at the bottom */,
      mp(w('next'), -0.14, 0.3, 4.35, 44, { move: 'push', dur: 0.6, creep: 1 }),
      mp(3.78, -0.728, 0.36, 2.4, 44, {
        move: 'glide',
        dur: 0.4,
        creep: 0,
        peak: 0.5,
      }),
      mp(4.07, -0.728, 0.36, 0.42, 44, {
        move: 'push',
        dur: 0.4,
        creep: 0,
        peak: 0.5,
      }) /* v7: push-through into the Nagasaki dot -> dissolve into the office */,
    ],
  },
  {
    name: 'name',
    fill: false,
    why: 'NAGA drafting office, across his drafting table: MS him at the plan -> MCU on "Yamaguchi" (name plate in the foreground)',
    keys: [
      pv(
        R.name,
        [TSU_DESK[0] + 0.1, 1.5, TSU_DESK[2] - 3.1],
        [TSU_DESK[0] - 0.02, 0.98, TSU_DESK[2]],
        46,
        { creep: 2 }
      ),
      pv(
        w('Yamaguchi'),
        [TSU_DESK[0] + 0.4, 1.85, TSU_DESK[2] - 3.3],
        [TSU_DESK[0] + 0.36, 1.0, TSU_DESK[2]],
        44,
        { move: 'push', dur: 0.8, creep: 2 }
      ),
    ],
  },
  {
    name: 'ships',
    fill: false,
    why: 'v5: ONE calm move - 3/4 front MS of him drawing the ship plan with the pencil -> slow push to MCU (face + pencil hand) and he looks up to us on "Nagasaki"',
    keys: [
      pv(
        R.ships + 0.2,
        [TSU_DESK[0] + 0.4, 1.82, TSU_DESK[2] - 3.2],
        [TSU_DESK[0] + 0.3, 0.98, TSU_DESK[2]],
        44,
        { move: 'glide', dur: 0.5, creep: 1 }
      ) /* v9: merged - the name take simply carries on (no jump cut at 5.89) */, // = the last 'name' framing: the cut is invisible, one continuous shot
      pv(
        w('designs'),
        [TSU_DESK[0] + 0.35, 1.38, TSU_DESK[2] - 1.85],
        [TSU_DESK[0] + 0.05, 0.88, TSU_DESK[2] - 0.05],
        44,
        { move: 'push', dur: 1.7, creep: 1, peak: 0.5 }
      ) /* v14: slower push (was a 3-frame lunge at 6.1) */,
    ],
  },
  {
    name: 'sent',
    fill: false,
    why: 'top-down: the train icon runs Nagasaki -> Hiroshima, the camera follows it; "3 MONTHS" pops on "3 months"',
    keys: [
      mp(
        R.sent,
        -0.2,
        0.24,
        3.9,
        44
      ) /* v14: wider - HIROSHIMA label no longer cropped at the top */ /* v12: labels in the top 60 %, the caption on blank sea/land */,
      mp(w('Hiroshima'), 0.05, 0.04, 4.5, 44, { move: 'pan', dur: 1.0 }),
      mp(w('months'), 0.08, 0.04, 4.5, 44, {
        move: 'push',
        dur: 0.5,
        creep: 1,
      }),
      mp(9.56, 0.505, -0.71, 2.4, 44, {
        move: 'glide',
        dur: 0.6,
        creep: 0,
        peak: 0.5,
      }) /* v11: slower, the tag is gone before the fast part */,
      mp(9.76, 0.505, -0.71, 0.42, 44, {
        move: 'push',
        dur: 0.4,
        creep: 0,
        peak: 0.5,
      }) /* v7: push-through into Hiroshima -> the lodge */,
    ],
  },
  {
    name: 'calendar',
    fill: false,
    why: 'HIRO lodging room: ECU the wall calendar AUGUST 6 1945 MONDAY on "6th" -> pull to MS (him packing the suitcase) on "day" -> push MCU beaming on "home"',
    keys: [
      pv(
        R.calendar,
        [LODGE.cal[0] - 0.05, LODGE.cal[1] - 0.3, LODGE.cal[2] + 1.5],
        [LODGE.cal[0], LODGE.cal[1] - 0.36, LODGE.cal[2]],
        36,
        { creep: 3 }
      ),
      pv(
        11.3,
        [LODGE.cal[0] - 0.03, LODGE.cal[1] - 0.12, LODGE.cal[2] + 1.33],
        [LODGE.cal[0], LODGE.cal[1] - 0.17, LODGE.cal[2]],
        36,
        { move: 'push', dur: 1.5, creep: 0 }
      ) /* v9: a slow push in on the date (not a static card) */,
      pv(
        w('day'),
        [LODGE.me[0] + 1.3, 2.35, LODGE.me[2] + 3.1],
        [LODGE.me[0] + 0.35, 0.55, LODGE.me[2] + 0.1],
        48,
        { move: 'pull', dur: 1.1, creep: 1.5, up: 0.04 }
      ),
      pv(
        w('home'),
        [LODGE.me[0] + 0.8, 1.15, LODGE.me[2] + 1.75],
        [LODGE.me[0] + 0.05, 1.02, LODGE.me[2]],
        40,
        { move: 'push', dur: 0.7, up: 0.04 }
      ),
    ],
  },
  {
    name: 'clock',
    fill: false,
    why: 'HIRO street, morning: ECU the street clock 8:15 -> crane down + pull to a FS of him walking the narrow street to the shipyard cranes on "shipyard"',
    keys: [
      pv(
        R.clock,
        [CLOCK_P[0] - 0.3, 3.4, CLOCK_P[2] + 1.9],
        [CLOCK_P[0], 3.42, CLOCK_P[2]],
        34,
        { creep: 1 }
      ),
      /* v10: crane down off the clock (camera stays on the +z side of the post) to a long-lens FS of him walking up the street
       TOWARD us, then a slow push to the front MS as he stops: his face is visible the whole time, no swing round him */
      pv(
        15.65,
        [HEARS[0] + 0.8, 1.75, CLOCK_P[2] + 1.3],
        [HEARS[0] - 0.3, 0.95, HEARS[2] - 1.2],
        34,
        { move: 'crane', dur: 1.75, creep: 0.6, up: 0.15, peak: 0.5 }
      ),
    ],
  },
  {
    name: 'hears',
    fill: false,
    why: 'MCU in front of him: he stops and cups his ear on "plane" -> crane down below him as he looks up on "up"',
    keys: [
      pv(
        16.75,
        [HEARS[0] + 0.05, 1.18, HEARS[2] + 2.5],
        [HEARS[0], 1.06, HEARS[2]],
        42,
        { move: 'push', dur: 1.2, creep: 0, up: 0.08, peak: 0.5 }
      ),
      pv(
        w('up'),
        [HEARS[0] + 0.3, 0.45, HEARS[2] + 2.0],
        [HEARS[0] + 0.05, 1.3, HEARS[2]],
        44,
        /* v15: low, BESIDE him - the tilt to the sky then never crosses his head */ {
          move: 'crane',
          dur: 0.6,
          creep: 1,
          up: 0.12,
          peak: 0.5,
        }
      ),
    ],
  },
  {
    name: 'bomber',
    fill: false,
    why: 'his POV up between the roofs + wires: long lens tracks the silver B-29 on "bomber" -> tilts to the two parachutes on "parachutes"',
    keys: [
      pv(18.1, [HEARS[0] + 0.3, 0.45, HEARS[2] + 2.0], planePt(18.1), 34, {
        move: 'pan',
        dur: 0.42,
        creep: 0,
        peak: 0.5,
      }) /* v16: a short fast tilt (0.42 s) - he holds the look-up longer, his head clears the frame in ~2 frames */ /* v15: merged - the camera stays low in front of him and TILTS up over his head to the sky (no travel past his head) */,
      pv(
        w('bomber'),
        [HEARS[0] + 0.3, 0.45, HEARS[2] + 2.0],
        planePt(18.45),
        32,
        { move: 'pan', dur: 0.5, creep: 0 }
      ),
      pv(18.79, [HEARS[0] + 0.3, 0.45, HEARS[2] + 2.0], planePt(18.94), 34, {
        move: 'pan',
        dur: 0.4,
        creep: 0,
      }),
      pv(
        w('parachutes'),
        [HEARS[0] + 0.3, 0.45, HEARS[2] + 2.0],
        mid3(planePt(19.9), chutePt(19.6)),
        30,
        { move: 'pan', dur: 0.8, creep: 0 }
      ) /* v6: the bomber stays in frame flying off while the chutes drift down */,
    ],
  },
  {
    name: 'white',
    fill: false,
    why: 'low CU of his face looking up, the sky blue -> the flash washes it white on "white" (full white < 0.5 s)',
    keys: [
      pv(
        R.white,
        [HEARS[0] + 0.02, 0.85, HEARS[2] - 1.75],
        [HEARS[0], 1.2, HEARS[2]],
        50,
        { creep: 2 }
      ) /* v6: whole face + headroom */,
    ],
  },
  {
    name: 'km',
    fill: false,
    why: 'v14: HIGH AERIAL of the real 3D city: the young cloud over the centre, a glowing 3 KM ring + line drawn on the ground to the pin on him; slow drift down toward him on "walk"',
    keys: [
      pv(R.km, [80, 120, -28], [-60, 50, -38], 74, {
        creep: 2,
        up: 0.02,
      }) /* v15: down the line behind him - the whole cloud on top, his pin at the bottom */,
      pv(w('walk'), [72, 110, -28], [-60, 40, -38], 72, {
        move: 'push',
        dur: 1.2,
        creep: 1,
        peak: 0.5,
      }),
    ],
  },
  {
    name: 'blast',
    fill: false,
    why: 'low MS in front of him: he stands full-figure, the cloud towering behind him down the cross street and the dust wall racing up it toward his back; slow push on "blast"',
    keys: [
      pv(
        R.blast,
        [JUNC[0] + 3.0, 0.72, JUNC[2] + 0.25],
        [JUNC[0] - 20, 5.2, JUNC[2] - 0.1],
        56,
        { creep: 2, up: 0.06 }
      ),
      pv(
        w('blast'),
        [JUNC[0] + 2.45, 0.7, JUNC[2] + 0.2],
        [JUNC[0] - 20, 5.0, JUNC[2] - 0.1],
        56,
        { move: 'push', dur: 0.9, creep: 3, up: 0.06 }
      ),
    ],
  },
  {
    name: 'thrown',
    fill: false,
    why: 'MS from the main street: the dust wall hits, he is lifted and flung across frame, lands flat; tiles + paper fly; camera recoils on "feet"',
    keys: [
      /* v12: SAME street look as the blast: low, in front of him, the cloud + the street behind; it follows his flight down to where he lands */
      pv(
        R.thrown,
        [JUNC[0] + 4.4, 0.95, JUNC[2] + 0.1],
        [JUNC[0] - 6, 1.9, JUNC[2] - 1.5],
        60,
        { creep: 1, up: 0.06 }
      ),
      pv(
        26.6,
        [JUNC[0] + 4.6, 0.95, JUNC[2] - 0.7],
        [JUNC[0] + 2.3, 0.7, JUNC[2] - 1.3],
        58,
        { move: 'glide', dur: 0.62, creep: 2, up: 0.08, peak: 0.5 }
      ),
    ],
  },
  {
    name: 'ears',
    fill: false,
    why: 'rubble + dust: MS he kneels, hand on his ringing ear on "burst" -> push CU: the burn on the left half of his face on "face"',
    keys: [
      pv(
        R.ears,
        [JUNC[0] + 4.6, 0.85, JUNC[2] - 0.45],
        [JUNC[0] + 1.3, 0.62, JUNC[2] - 0.8],
        46
      ),
      pv(
        w('burst'),
        [JUNC[0] + 4.0, 0.85, JUNC[2] - 0.5],
        [JUNC[0] + 1.3, 0.66, JUNC[2] - 0.8],
        44,
        { move: 'push', dur: 0.5 }
      ),
      pv(
        w('face'),
        [JUNC[0] + 2.7, 0.86, JUNC[2] - 0.68],
        [JUNC[0] + 1.3, 0.8, JUNC[2] - 0.8],
        42,
        { move: 'push', dur: 0.6, creep: 1 }
      ),
    ],
  },
  {
    name: 'fire',
    fill: false,
    why: '"the whole city BEHIND him is on fire": MS in front of him, burned and stunned, the burning street, smoke columns and the cloud stem behind; slow pull + crane up on "fire"',
    keys: [
      pv(
        R.fire,
        [JUNC[0] + 3.6, 1.0, JUNC[2] + 0.2],
        [-20, 1.9, JUNC[2] - 0.1],
        56,
        { creep: 2, up: 0.08 }
      ),
      pv(
        w('fire'),
        [JUNC[0] + 4.3, 1.2, JUNC[2] + 0.25],
        [-24, 2.6, JUNC[2] - 0.1],
        60,
        { move: 'crane', dur: 1.2, creep: 2, up: 0.08 }
      ),
    ],
  },
  {
    name: 'station',
    fill: false,
    why: 'HIRO station next morning: tracking MS alongside him limping down the platform (bandaged, other survivors waiting), the train beside; glide with him on "sense"',
    keys: [
      pv(
        R.station,
        [STATION.o[0] - 2.2, 1.25, -3.9],
        [STATION.o[0] - 3.2, 1.0, -1.2],
        46,
        { creep: 2 }
      ),
      pv(
        w('sense'),
        [STATION.o[0] - 0.2, 1.25, -3.9],
        [STATION.o[0] - 1.1, 1.0, -1.2],
        46,
        { move: 'glide', dur: 1.3, creep: 2 }
      ),
    ],
  },
  {
    name: 'home',
    fill: false,
    why: 'top-down: the train icon runs back Hiroshima -> Nagasaki on "home"',
    keys: [
      mp(R.home, -0.08, 0.2, 4.5, 44, {
        creep: 1.5,
      }) /* v16: wider - '日本 1945' no longer cropped */,
      mp(34.55, -0.728, 0.36, 2.4, 44, {
        move: 'glide',
        dur: 0.4,
        creep: 0,
        peak: 0.5,
      }),
      mp(34.79, -0.728, 0.36, 0.42, 44, {
        move: 'push',
        dur: 0.4,
        creep: 0,
        peak: 0.5,
      }) /* v7: the train reaches Nagasaki, push-through into the dot -> the office */,
    ],
  },
  {
    name: 'office',
    fill: false,
    why: 'NAGA office: ECU the wall calendar flipping 6-7-8-9 fast on "3 days later" -> pull + pan: he comes in through the door toward us, bandaged, clerks turn to stare -> push to MS on "office"',
    keys: [
      pv(
        R.office,
        [OFFICE.cal[0] - 2.1, OFFICE.cal[1] - 0.3, OFFICE.cal[2] - 0.1],
        [OFFICE.cal[0], OFFICE.cal[1] - 0.36, OFFICE.cal[2]],
        40,
        { creep: 2 }
      ), // v5: AUGUST header inside the frame
      pv(
        35.45,
        [OFFICE.cal[0] - 1.6, OFFICE.cal[1] - 0.12, OFFICE.cal[2] - 0.1],
        [OFFICE.cal[0], OFFICE.cal[1] - 0.1, OFFICE.cal[2]],
        40,
        { move: 'push', dur: 0.5, creep: 1 }
      ),
    ],
  },
  {
    name: 'walkin',
    fill: false,
    why: 'v7: from the door corner, over his shoulder: he limps in among the drafting desks, the clerks look up startled at the bandages (faces to us); small push on "office"',
    keys: [
      pv(R.walkin, [506.75, 1.62, 3.4], [502.75, 0.95, 0.55], 60, {
        creep: 1.5,
        up: 0.04,
      }) /* v9: lens 0.7 m to the right: his head clears the seated clerk's */,
      pv(w('office'), [506.0, 1.55, 3.75], [502.6, 0.98, 1.0], 56, {
        move: 'push',
        dur: 0.9,
        creep: 1.5,
        up: 0.04,
      }),
    ],
  },
  {
    name: 'boss',
    fill: false,
    why: 'close two-shot over Tsutomu\'s shoulder (his bandaged 3/4 face near, the boss behind his desk facing us, harbour window behind); push on "happened"',
    keys: [
      pv(
        R.boss,
        [TA[0] + 1.3, 1.85, TA[2] + 3.15],
        /* v18: from the room side, right of him: the boss stands clear BESIDE his head, never behind it */ [
          (BOSS[0] + TSU_AT_BOSS[0]) / 2,
          1.0,
          (BOSS[2] + TSU_AT_BOSS[2]) / 2,
        ],
        50,
        { creep: 3, up: 0.06 }
      ),
      pv(
        w('happened'),
        [TA[0] + 1.2, 1.85, TA[2] + 2.95],
        [
          (BOSS[0] + TSU_AT_BOSS[0]) / 2 - 0.1,
          1.0,
          (BOSS[2] + TSU_AT_BOSS[2]) / 2,
        ],
        47,
        { move: 'push', dur: 0.7, creep: 3, up: 0.06 }
      ),
    ],
  },
  /* v9: says / laughs / window are MERGED into the boss take: one continuous office take. The camera stays on the room side
     (+z) of the desk and swings round OUTSIDE both men (radius >= 2.2 m round whoever it aims at), never through a body or the desk */
  {
    name: 'says',
    fill: false,
    why: 'v9 (merged): swing round the outside to a 3/4 profile MCU of Tsutomu for "One bomb" -> "The whole city"',
    keys: [
      pv(
        39.3,
        [TA[0] + 0.9, 2.15, TA[2] + 2.6],
        [TSU_AT_BOSS[0] + 0.2, 0.95, TSU_AT_BOSS[2] - 0.6],
        46,
        { move: 'glide', dur: 1.1, creep: 0, up: 0.08, peak: 0.5 }
      ) /* round BEHIND him (room side), wide */,
      pv(
        40.1,
        [TA[0] + 2.3, 1.3, TA[2] + 0.15],
        [TSU_AT_BOSS[0], 1.05, TSU_AT_BOSS[2] - 0.1],
        33,
        { move: 'glide', dur: 0.95, creep: 0, up: 0.1, peak: 0.5 }
      ),
    ],
  },
  {
    name: 'laughs',
    fill: false,
    why: 'v9 (merged): pan across to the boss (3/4 front, desk edge in the foreground) as he bursts out laughing -> push on "crazy"',
    keys: [
      /* v10: no pan across the empty desk - ease back to a two-shot (both men in frame), then push in on the boss */
      pv(
        42.0,
        [501.2, 1.5, 0.0],
        [
          (BOSS[0] + TSU_AT_BOSS[0]) / 2 - 0.4,
          0.95,
          (BOSS[2] + TSU_AT_BOSS[2]) / 2,
        ],
        50,
        { move: 'glide', dur: 1.05, creep: 0, up: 0.08, peak: 0.5 }
      ) /* v13: two-shot across the desk corner, both faces clear */,
      pv(42.78, [500.72, 1.36, -1.45], [500.7, 1.12, -4.18], 30, {
        move: 'push',
        dur: 0.75,
        creep: 1,
        up: 0.1,
        peak: 0.5,
      }) /* v13: OVER HIS SHOULDER onto the boss (his shoulder a soft foreground edge, FOCUS on the boss) */,
      pv(w('crazy'), [500.73, 1.36, -1.6], [500.7, 1.12, -4.18], 29, {
        move: 'push',
        dur: 0.5,
        creep: 1,
        up: 0.1,
      }),
    ],
  },
  {
    name: 'window',
    fill: false,
    why: 'v9 (merged): tilt up to the office clock 11:02 on "right then" -> crane down + pull to a wide two-shot in front of the big window (the glow builds); WHITE on "white"',
    keys: [
      /* v11: back out THROUGH the two-shot (both men fully in frame) before the wide window frame - no near-empty frame, no half hero */
      pv(
        46.0,
        [501.2, 1.5, 0.0],
        [
          (BOSS[0] + TSU_AT_BOSS[0]) / 2 - 0.4,
          0.95,
          (BOSS[2] + TSU_AT_BOSS[2]) / 2,
        ],
        50,
        { move: 'glide', dur: 1.1, creep: 0, up: 0.08, peak: 0.5 }
      ),
      pv(46.75, [502.5, 1.45, 0.7], [500.95, 1.4, -3.6], 56, {
        move: 'pull',
        dur: 0.75,
        creep: 1.5,
        peak: 0.5,
      }),
    ],
  } /* v9: a slow pull to the wide two-shot in front of the big window, the 11:02 clock above them */,
  {
    name: 'flash2',
    fill: false,
    why: 'through the office window: Nagasaki - harbour + houses up the hills - and the SAME mushroom cloud (Hiroshima design) towering over it; slow push on "flash"',
    keys: [
      pv(R.flash2, [501.3, 1.55, -2.2], [526, 45, -345], 56, { creep: 0.5 }),
    ],
  }, // v5: ONE locked frame at the glass - no move through the bars, no clock in frame; stem + cap both in view
  {
    name: 'km2',
    fill: false,
    why: 'v14: the same aerial over Nagasaki: the cloud over the valley, the ring + line to the office pin; push down on it (whip/iris out as before)',
    keys: [
      pv(R.km2, [494, 120, 75], [512, -8, -170], 80, {
        creep: 2,
        up: 0.02,
      }) /* v15: behind the office, down the line: whole cloud on top, OFFICE pin at the bottom */,
      pv(50.4, [498, 60, 48], [510, -10, -170], 80, {
        move: 'push',
        dur: 1.8,
        creep: 0,
        peak: 0.4,
      }) /* v18: one slow push from the first frame; ends with the OFFICE pin AND the cloud both in frame */,
    ],
  },
  {
    name: 'up',
    fill: false,
    why: 'wrecked office (window blown in, papers): low MS, he pushes himself up from the floor; crane up with him on "up"',
    keys: [
      pv(R.up, [500.0, 0.95, 2.9], [499.7, 0.55, -1.2], 54, { creep: 1.5 }),
      pv(50.9, [500.1, 1.0, 2.5], [499.95, 0.75, -1.2], 50, {
        move: 'glide',
        dur: 0.8,
        creep: 1,
      }),
    ],
  } /* v6: wide enough for the whole lying body AND the standing man; a gentle settle once he is up */,
  {
    name: 'old',
    fill: false,
    why: 'years later: old Tsutomu at the window, modern Nagasaki (hills, towers, white bridge) behind him; slow push, he turns to us on "93"',
    keys: [
      pv(
        R.old,
        [OLD_WIN[0] + 3.6, 1.22, OLD_WIN[2] + 0.55],
        [OLD_WIN[0] - 0.35, 1.12, OLD_WIN[2] - 0.35],
        44,
        { creep: 1, up: 0.03 }
      ),
      pv(w('93'), OLD_END[0], OLD_END[1], 44, {
        move: 'push',
        dur: 0.9,
        creep: 0,
        up: 0.03,
      }),
    ],
  },
  {
    name: 'cert',
    fill: false,
    why: 'v9 (merged into old): the camera turns with him as he walks to the certificate -> MS him + certificate; push over his raised hand onto the certificate on "officially"; ease back for the nods on "both"',
    keys: [
      /* v10: the camera TRAVELS with him (same offset, keyed on his two walk legs) so he stays in frame the whole walk */
      pv(
        53.35,
        [258.85 + 0.45, 2.15, -2.05 + 2.9],
        [258.85 + 0.25, 0.95, -2.05],
        46,
        /* v14: higher - looks over the table, he is never hidden behind it */ {
          move: 'glide',
          dur: 1.25,
          creep: 0,
          up: 0.1,
          peak: 0.5,
        }
      ),
      pv(
        54.3,
        [OLD_CERT[0] + 0.35, 1.3, OLD_CERT[2] + 3.0],
        [OLD_CERT[0] - 0.05, 1.22, OLD_CERT[2] - 0.3],
        46,
        { move: 'glide', dur: 1.0, creep: 0, up: 0.16, peak: 0.5 }
      ),
      pv(
        54.85,
        [OLD_CERT[0] + 0.15, 1.5, OLD_CERT[2] + 2.5],
        [OLDROOM.cert[0] + 0.4, 1.36, OLDROOM.cert[2]],
        46,
        { move: 'push', dur: 0.8, creep: 1, up: 0.2 }
      ) /* v16: wider + tilted down so his face sits ABOVE the fixed 70 % caption */,
      pv(
        w('both'),
        [OLD_CERT[0] + 0.15, 1.4, OLD_CERT[2] + 2.9],
        [OLD_CERT[0] - 0.1, 1.22, OLD_CERT[2] - 0.3],
        44,
        { move: 'pull', dur: 0.7, creep: 1.5, up: 0.2 }
      ),
      pv(
        56.92,
        [OLD_CERT[0] + 0.12, 1.2, OLD_CERT[2] + 1.02],
        [OLD_CERT[0] - 0.02, 1.0, OLD_CERT[2]],
        46,
        { move: 'push', dur: 0.45, creep: 0, peak: 0.5 }
      ),
    ],
  } /* v11: push into his face -> MATCH CUT to the young burned face in the same spot (echo) */,
  {
    name: 'echo',
    fill: false,
    why: 'CU his burned face (head upper-middle, clear of the caption), the burning street + cloud stem behind; slow pull',
    keys: [
      pv(
        R.echo,
        [HK[0] + 1.3, 1.15, HK[2] + 0.02],
        [HK[0] - 3, 0.8, HK[2] - 0.05],
        46,
        { creep: 1, up: 0.1 }
      ),
      pv(
        w('bomb', { after: 57.63 }),
        [HK[0] + 1.75, 1.12, HK[2] + 0.12],
        [HK[0] - 3, 0.9, HK[2] - 0.05],
        48,
        { move: 'pull', dur: 1.2, creep: 1, up: 0.1 }
      ),
    ],
  },
  {
    name: 'echo2',
    fill: false,
    why: 'LOOP: cut wider and push to land EXACTLY on the frame-0 hook pose (last frame = frame 0)',
    keys: [
      pv(
        R.echo2 + 0.25,
        [HK[0] + 3.1, 0.88, HK[2] + 0.42],
        [HK[0] - 3, 1.75, HK[2] - 0.1],
        64,
        { move: 'pull', dur: 0.7, creep: 1, up: 0.08 }
      ) /* v9: merged - the echo take pulls wide (no cut at 59.24) */,
      pv(
        60.13,
        [HK[0] + 2.7, 0.88, HK[2] + 0.35],
        [HK[0] - 3, 1.75, HK[2] - 0.1],
        64,
        { move: 'push', dur: 1.0, creep: 0, up: 0.08 }
      ),
    ],
  },
];
export const KICKS: Kick[] = [
  { t: 47.3, a: 1.0, z: 0.4 },
  { t: 47.98, a: 0.5, z: 0.2 },
]; // v4: the window glass + room shudder as the 2nd blast arrives
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [
  { t: 21.08, a: 1 },
  { t: 21.08 + 2 / 30, a: 1 },
  { t: 47.26, a: 1 },
  { t: 47.26 + 2 / 30, a: 1 },
]; // v6: flash 1 hits as hard as flash 2   // v4: hard white blow-out from the window (2-3 frames pure white), then burn back
void MAPT;
void STATION_TRAIN;
/* v9: a MERGED beat's keys continue the previous take (its first key must carry a move: continuous travel, no cut) */
/* v15: the office keeps the harbour view SHARP through the window (ships + cranes read, not a blurry card) - light depth of field only */
for (const t of TAKES0)
  if (
    [
      'name',
      'ships',
      'office',
      'walkin',
      'boss',
      'says',
      'laughs',
      'window',
    ].includes(t.name)
  )
    t.keys.forEach((k: any) => {
      if (k.dof == null) k.dof = 2.5;
    });
export const TAKES: Take[] = [];
for (const t of TAKES0) {
  if (MERGED.includes(t.name) && TAKES.length) {
    const p = TAKES[TAKES.length - 1];
    TAKES[TAKES.length - 1] = { ...p, keys: [...p.keys, ...t.keys] };
  } else TAKES.push(t);
}
