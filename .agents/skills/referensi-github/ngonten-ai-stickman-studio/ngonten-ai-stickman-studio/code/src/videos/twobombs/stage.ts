// TWO BOMBS staging: who stands where, acts, expressions, lip-sync per SHOTLIST take. Frames are ABSOLUTE (f = voice s * 30).
// Every set floor is y = 0 (train passengers stand on the carriage floor, rails sit below 0).
import { TOTAL, shotAt, type V3 } from '../../engine/core/clock';
import { PersonP, seq, sayRange, type Beat } from '../../engine/chars/rig';
import type { Expr } from '../../engine/chars/charparts';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import { WORDS_REAL, BEAT_START } from './timeline';
import { W } from './cast';
import {
  OFFICE,
  LODGE,
  OLDROOM,
  STATION,
  COAST,
  trainWindow,
} from '../../engine/kits/japan45/sets';
export { TOTAL, shotAt };
/** v9: the staging beat at frame f (v8 shot names; several now share one continuous camera take) */
const BEATS = Object.entries(BEAT_START).sort((a, b) => a[1] - b[1]);
export const beatAt = (f: number): string => {
  let n = BEATS[0][0];
  for (const [k, v] of BEATS) if (v <= f) n = k;
  return n;
};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};
export const fr = (s: number) => Math.round(s * 30);
export const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const sm = (a: number, b: number, x: number) => {
  const t = cl((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const walk = (f: number, a: number, b: number, p0: V3, p1: V3): V3 => {
  const u = cl((f - a) / (b - a));
  return [
    p0[0] + (p1[0] - p0[0]) * u,
    p0[1] + (p1[1] - p0[1]) * u,
    p0[2] + (p1[2] - p0[2]) * u,
  ];
};

// ---- spoken lines (real voice timings): only the two quoted lines move a mouth ----
export const SAY_TSU = {
  words: sayRange(WORDS_REAL, '"One', 'city."', { after: 39.75 }).filter(
    (w) => w[1] < 40.83 || w[1] > 41.22
  ),
}; // "One bomb," ... "The whole city." (skip "he says")
export const SAY_BOSS = {
  words: sayRange(WORDS_REAL, '"One', 'crazy."', { after: 42.71 }),
};

// ---- places ----
export const T0 = 21.08; // detonation 1 (the sky turns white)
export const T1 = 47.26; // detonation 2 (the window turns white)
export const JUNC: V3 = [-5.0, 0, -40]; // HIRO: the cross street junction where the blast catches him
export const CLOCK_P: V3 = [2.05, 0, -24.5]; // HIRO street clock (face toward +z)
export const HEARS: V3 = [0.3, 0, -31.2];
export const BOSS: V3 = [OFFICE.bossDesk[0] - 0.6, 0, -4.15],
  TSU_AT_BOSS: V3 = [
    OFFICE.bossDesk[0] - 1.3,
    0,
    -3.05,
  ]; /* v13: ~1.25 m apart, across the desk's left corner (over-the-shoulder coverage) */
export const TSU_DESK: V3 = [
  OFFICE.tsuDesk[0] + 0.1,
  0,
  OFFICE.tsuDesk[2] + 0.78,
];
export const CLERK_A: V3 = [497.85, 0, 1.4],
  CLERK_B: V3 = [501.35, 0, 1.75];
/** v6: the rest of the drafting room - clerks at the other tables (two drawing with pencils), so the office is a working office */
export const CLERKS_MORE: [string, V3, boolean][] = [
  [W.walkerA, [494.65, 0, 1.35], true],
  [W.clerkB, [503.95, 0, 0.95], false],
  [W.walkerB, [494.75, 0, 3.95], false],
  [W.clerkA, [499.95, 0, 4.15], true],
];
export const TRAIN = { v: 9, p: [COAST.o[0] + 24, COAST.rail, 0] as V3 }; // the coast train stands still; the world slides by (set.tsx)
export const PASS: V3 = (() => {
  const w = trainWindow(0, 2);
  return [TRAIN.p[0] + w[0], 0, TRAIN.p[2] + w[2] + 0.02];
})();
export const PASSENGERS: [number, number][] = [
  [0, 0],
  [0, 2],
  [0, 4],
  [0, 6],
  [1, 1],
  [1, 4],
];
export const STATION_TRAIN: V3 = [STATION.o[0] + 30, -1.05, 3];
export const OLD_SEAT: V3 = [
  OLDROOM.table[0] - 0.4,
  0,
  OLDROOM.table[2] - 0.62,
];
export const OLD_WIN: V3 = [OLDROOM.win[0] + 0.85, 0, OLDROOM.win[2] + 0.45];
export const OLD_CERT: V3 = [OLDROOM.cert[0] + 0.62, 0, OLDROOM.cert[2] + 0.55];
export const LODGE_ME: V3 = LODGE.me;

const Q = (who: any, p: V3, o: Partial<PersonP> = {}): PersonP => ({
  who,
  p,
  act: 'idle',
  expr: 'neutral',
  ...o,
});
const gz = (p: V3, y = 1.1): V3 => [p[0], y, p[2]];

export function stage(f: number): Stage {
  const s = { name: beatAt(f) },
    P: PersonP[] = [],
    push = (q: PersonP) => P.push(q),
    t = f / 30;
  switch (s.name) {
    case 'hook':
    case 'echo': {
      // aftermath at the junction: bandaged, dazed, looking into the lens; the cloud behind him
      // burned (not yet bandaged: the cloud is still rising), stunned, mouth CLOSED (the narrator speaks, not him)
      // v4 hook: frame 0 he stares back at the cloud; on "atomic" his head turns to us (loop: echo2 ends turning back to the cloud)
      const CLOUDG: V3 = [JUNC[0] - 30, 9, JUNC[2] - 2];
      // v6 hook = an ACTION: frame 0 (= loop end) he stares back at the cloud; at 0.25 s he turns and staggers two steps toward us (dazed), stops close
      const HKP: V3 =
        s.name === 'hook'
          ? walk(
              f,
              fr(0.25),
              fr(1.15),
              [JUNC[0] + 2.2, 0, JUNC[2] + 0.3],
              [JUNC[0] + 2.85, 0, JUNC[2] + 0.46]
            )
          : [JUNC[0] + 2.2, 0, JUNC[2] + 0.3];
      const stag = s.name === 'hook' && f >= fr(0.25) && f < fr(1.15);
      push(
        Q(W.burn, HKP, {
          ...(s.name === 'hook'
            ? {
                ...seq(
                  f,
                  [
                    [0, 'idle', 'sad'],
                    [fr(0.25), 'tiredWalk', 'sad'],
                    [fr(1.15), 'idle', 'sad'],
                  ],
                  10
                ),
                softFrom: 9,
              }
            : { act: 'idle' as const }),
          expr: 'sad',
          gaze: s.name === 'hook' && f < fr(0.4) ? CLOUDG : 'cam',
          faces:
            s.name === 'hook'
              ? [
                  [0, 'sad'],
                  [fr(1.15), 'stern'],
                ]
              : [
                  [0, 'sad'],
                ] /* v13: the echo stays 'sad' (no squint pop at 58.7; matches frame 0) */,
          blinks: [fr(s.name === 'hook' ? 0.68 : 57.9)],
        })
      );
      break;
    }
    case 'echo2': {
      // loop tail: ends in the exact frame-0 pose (tired, looking into the lens)
      push(
        Q(W.burn, [JUNC[0] + 2.2, 0, JUNC[2] + 0.3], {
          act: 'idle',
          expr: 'sad',
          gaze: f < fr(59.73) ? 'cam' : [JUNC[0] - 30, 9, JUNC[2] - 2],
          faces: [
            [0, 'stern'],
            [fr(59.93), 'sad'],
          ],
        })
      );
      break;
    }
    case 'train': {
      push(
        Q(W.bandT, [PASS[0], 0.5, PASS[2]], {
          act: 'idle',
          expr: 'stern',
          gaze: [PASS[0] + 30, 1.2, PASS[2]],
          beats: [[fr(2.3), 'blink']] as [number, Beat][],
        })
      );
      // a full train: other passengers at the neighbouring windows (some dozing, some looking out)
      const who = [W.clerkA, W.walkerA, W.walkerB, W.clerkB];
      PASSENGERS.filter(([i, k]) => !(i === 0 && k === 2)).forEach(
        ([i, k], n) => {
          const w = trainWindow(i, k);
          push(
            Q(who[n % 4], [TRAIN.p[0] + w[0], 0, TRAIN.p[2] + w[2] + 0.02], {
              act: 'idle',
              expr: n % 2 ? 'calm' : 'sad',
              gaze:
                n % 2
                  ? [TRAIN.p[0] + w[0] + 30, 1.2, 9]
                  : [TRAIN.p[0] + w[0] - 1, 0.6, 1],
              bg: true,
            })
          );
        }
      );
      break;
    }
    case 'name': {
      // at his drafting table, pencil on the plan, proud; looks up into the lens on his name
      push(
        Q(W.tsu, TSU_DESK, {
          ...seq(f, [
            [0, 'idle', 'calm'],
            [fr(4.88), 'proud', 'happy'],
          ]),
          gaze: f < fr(4.73) ? [TSU_DESK[0], 0.7, TSU_DESK[2] - 0.8] : 'cam',
          dir: 1,
        })
      );
      push(
        Q(W.clerkA, CLERK_A, {
          act: 'idle',
          expr: 'calm',
          sit: true,
          gaze: [CLERK_A[0] + 0.1, 0.6, CLERK_A[2] - 0.7],
          bg: true,
        })
      );
      push(
        Q(W.clerkB, CLERK_B, {
          act: 'drawPlan',
          expr: 'calm',
          sit: true,
          prop: 'pencil',
          propHand: 'R',
          gaze: [CLERK_B[0] + 0.1, 0.6, CLERK_B[2] - 0.7],
          bg: true,
        })
      );
      CLERKS_MORE.forEach(([w, q, d]) =>
        push(
          Q(w, q, {
            act: d ? 'drawPlan' : 'idle',
            expr: 'calm',
            sit: true,
            ...(d ? { prop: 'pencil', propHand: 'R' } : {}),
            gaze: [q[0] + 0.1, 0.6, q[2] - 0.7],
            bg: true,
          })
        )
      );
      break;
    }
    case 'ships': {
      // v5: drawing the cargo-ship plan with the pencil, head bent to it; looks up to us on "Nagasaki" (pencil stays in hand)
      push(
        Q(W.tsu, TSU_DESK, {
          act: 'drawPlan',
          expr: 'calm',
          prop: 'pencil',
          propHand: 'R',
          gaze:
            f < fr(6.72)
              ? [TSU_DESK[0] + 0.05, 0.62, TSU_DESK[2] - 0.6]
              : 'cam',
          faces: [
            [0, 'calm'],
            [fr(6.75), 'happy'],
          ],
        })
      );
      push(
        Q(W.clerkA, CLERK_A, {
          act: 'idle',
          expr: 'calm',
          sit: true,
          gaze: [CLERK_A[0] + 0.1, 0.6, CLERK_A[2] - 0.7],
          bg: true,
        })
      );
      push(
        Q(W.clerkB, CLERK_B, {
          act: 'drawPlan',
          expr: 'calm',
          sit: true,
          prop: 'pencil',
          propHand: 'R',
          gaze: [CLERK_B[0] + 0.1, 0.6, CLERK_B[2] - 0.7],
          bg: true,
        })
      );
      CLERKS_MORE.forEach(([w, q, d]) =>
        push(
          Q(w, q, {
            act: d ? 'drawPlan' : 'idle',
            expr: 'calm',
            sit: true,
            ...(d ? { prop: 'pencil', propHand: 'R' } : {}),
            gaze: [q[0] + 0.1, 0.6, q[2] - 0.7],
            bg: true,
          })
        )
      );
      break;
    }
    case 'calendar': {
      // packing: suitcase open beside him, he lays a shirt in, then beams on "home"
      push(
        Q(W.tsu, LODGE_ME, {
          ...seq(f, [
            [0, 'holdOut', 'happy'],
            [fr(12.88), 'idle', 'happy'],
            [fr(13.23), 'idle', 'happy'],
          ]),
          gaze: f < fr(12.83) ? [LODGE.case[0], 0.2, LODGE.case[2]] : 'cam',
          faces: [
            [0, 'happy'],
            [fr(13.23), 'happy'],
          ],
          beats: [
            [fr(13.25), 'nod'],
            [fr(13.53), 'nod'],
          ] as [number, Beat][],
        })
      ); // v4: tired relief (soft smile + nods), not a smug cheer
      break;
    }
    case 'clock':
    case 'hears':
    case 'bomber': {
      /* v9: ONE continuous street take (clock ECU -> he walks the street -> the camera swings round in front of him -> he hears the
         plane, looks up). The morning street lives on one timeline: nobody pops in or out at 15.75. */
      /* v10: he walks TOWARD the clock / camera (+z), so the crane from the clock finds his face, never his back */
      push(
        Q(
          W.clerkA,
          walk(
            f,
            fr(13.9),
            fr(21.6),
            [HEARS[0] + 4.0, 0, HEARS[2] - 6.5],
            [HEARS[0] - 3.6, 0, HEARS[2] - 6.5]
          ),
          { act: 'walk', expr: 'calm', view: 'side', dir: -1, bg: true }
        )
      );
      push(
        Q(
          W.walkerB,
          walk(
            f,
            fr(13.9),
            fr(21.6),
            [HEARS[0] - 1.6, 0, HEARS[2] - 3.4],
            [HEARS[0] - 1.6, 0, HEARS[2] - 9.5]
          ),
          { act: 'walk', expr: 'calm', view: 'back', bg: true }
        )
      );
      push(
        Q(W.walkerA, [HEARS[0] + 2.4, 0, HEARS[2] - 8], {
          act: f < fr(17.3) ? 'idle' : 'lookUp',
          expr: f < fr(17.3) ? 'calm' : 'suspicious',
          gaze:
            f < fr(17.3)
              ? [HEARS[0] - 1, 1.1, HEARS[2] - 4]
              : [HEARS[0], 40, HEARS[2] - 20],
          bg: true,
        })
      );
      // he walks up the street toward us, slows, stops, cups his ear (16.25 "hears"), then looks up on "up" (17.43)
      const p = walk(
        f,
        fr(13.9),
        fr(16.12),
        [HEARS[0] + 0.9, 0, HEARS[2] - 3.6],
        HEARS
      );
      if (f < fr(17.9))
        /* v16: once the fast tilt has swept past him he is not drawn (no blurred head lingering in the corner) */
        push(
          Q(W.tsu, p, {
            ...seq(f, [
              [0, 'walk', 'calm'],
              [fr(16.12), 'scratch', 'suspicious'],
              [fr(17.21), 'lookUpBig' as any, 'worried'],
            ]),
            gaze:
              f < fr(17.11)
                ? [HEARS[0] - 2, 1.4, HEARS[2] + 4]
                : [HEARS[0] + 0.05, 40, HEARS[2] + 4],
          })
        ); /* v15: eyes + head go UP toward the lens side (readable from the front) */
      break;
    }
    case 'white': {
      push(
        Q(
          W.clerkA,
          walk(
            f,
            fr(13.9),
            fr(21.6),
            [HEARS[0] + 4.0, 0, HEARS[2] - 6.5],
            [HEARS[0] - 3.6, 0, HEARS[2] - 6.5]
          ),
          {
            act: f < fr(20.9) ? 'walk' : 'recoil',
            expr: f < fr(20.9) ? 'calm' : 'startled',
            view: 'side',
            dir: -1,
            bg: true,
          }
        )
      );
      push(
        Q(W.walkerA, [HEARS[0] + 2.4, 0, HEARS[2] - 8], {
          act: 'lookUp',
          expr: 'suspicious',
          gaze: [HEARS[0], 40, HEARS[2] - 20],
          bg: true,
        })
      );
      push(
        Q(W.tsu, HEARS, {
          ...seq(f, [
            [0, 'lookUp', 'suspicious'],
            [fr(20.83), 'recoil', 'startled'],
          ]),
          gaze: [HEARS[0], 40, HEARS[2] - 20],
          faces: [
            [0, 'suspicious'],
            [fr(20.78), 'startled'],
          ],
        })
      );
      break;
    }
    case 'blast': {
      // small, back to camera, frozen, facing the cloud down the cross street
      // full figure facing us; at the rumble he glances back over his shoulder at the cloud, then the wall of dust comes
      push(
        Q(W.tsu, [JUNC[0] + 0.2 * sm(fr(25.86), fr(26.07), f), 0, JUNC[2]], {
          ...seq(f, [
            [0, 'idle', 'shock'],
            [fr(25.5), 'cower', 'strained' as any],
          ]),
          softFrom: 5,
          /* v18: one brace (arms crossed up in front of his face) held until the dust covers him - the cower->shield blend swung the arms down and out at 25.7 */ /* v16: straight scared -> brace: arms come UP and IN (cower) then over the head - no recoil flex/shrug */ fx: {
            shake: f >= fr(25.84) ? 1 : 0,
          },
          /* v13: the hit - forearm up over his eyes, knees buckle, the body shakes as the wall hits */ gaze:
            f < fr(24.99) ? 'cam' : [JUNC[0] - 40, 8, JUNC[2] + 6],
          faces: [
            [0, 'shock'],
            [fr(25.58), 'strained' as any],
          ] /* v16: eyes wide, then squeezed shut - never the half-lidded 'terrified' */,
          blinks: 'none',
          sleeve: true,
        })
      ); /* v14: eyes squeezed shut as the wall hits; thick shirt-sleeve arms in the dust beats */
      break;
    }
    case 'thrown': {
      // the wave hits at 26.35: thrown along +x in a real arc, lands flat on his back on "feet" (~26.75)
      // v3: the wall hits (26.33), he TUMBLES 16 f along a curved arc (spin past flat, limbs trailing), lands at 26.87 and bounces
      const A = fr(26.17),
        L = A + 16,
        u = cl((f - A) / (L - A)),
        ue = 1 - (1 - u) * (1 - u);
      const xz: V3 = [
        JUNC[0] + 1.3 * ue,
        f < A || f >= L ? 0 : 0.85 * Math.sin(Math.PI * u),
        JUNC[2] - 0.8 * ue,
      ]; /* v13: less sideways (head stays inside the frame mid-flight) */ /* v12: flung toward lens-right in the same street axis as the blast shot */ /* v7: shorter, slightly toward the lens: he lands inside the frame */
      if (f < A)
        push(
          Q(W.tsu, JUNC, {
            act: 'recoil',
            expr: 'terrified',
            view: 'side',
            dir: -1,
            lf: f - fr(25.84),
            sleeve: true,
          })
        );
      else
        push(
          Q(W.tsu, xz, {
            act: 'tumble' as any,
            lf: Math.max(0, f - A),
            view: 'side',
            dir: -1,
            expr: f < L ? 'terrified' : 'dumbstruck',
            blinks: 'none',
            sleeve: true,
            fx: { shake: f < L + 8 ? 1 : 0 },
          })
        );
      break;
    }
    case 'ears': {
      // sits up on his knees (27.46-28.0), hand to his ringing ear on "burst"; the burn is on his left cheek
      const K: V3 = [
        JUNC[0] + 1.3,
        0,
        JUNC[2] - 0.8,
      ]; /* v12: where the throw lands him */
      push(
        Q(W.burn, K, {
          ...seq(f, [
            [0, 'crouch', 'sad'],
            [fr(27.58), 'earsClamp', 'strained'],
            [fr(28.57), 'crouch', 'sad'],
          ]),
          gaze: 'cam',
          faces: [
            [0, 'sad'],
            [fr(27.63), 'strained'],
            [fr(28.62), 'sad'],
          ],
        })
      );
      break;
    }
    case 'fire': {
      // facing us, the city burning behind him; stunned, eyes down then up to us on "fire"
      push(
        Q(W.burn, [JUNC[0] + 1.6, 0, JUNC[2]], {
          ...seq(
            f,
            [
              [0, 'idle', 'sad'],
              [fr(30.35), 'cheek', 'sad'],
              [fr(31.15), 'idle', 'sad'],
            ],
            10
          ) /* v7: a dazed hand to his burned head */,
          softFrom: 9,
          gaze: f < fr(31.21) ? [JUNC[0] + 6, 0.5, JUNC[2] + 1.2] : 'cam',
          faces: [
            [0, 'sad'],
            [fr(31.26), 'worried'],
          ],
          blinks: [fr(31.21)],
        })
      );
      break;
    }
    case 'station': {
      // next morning: bandaged, limping along the platform to the waiting train
      // v7 acting: he limps along (sling arm, suitcase); a step jars him - he winces hard, sweats, then sets his jaw and keeps going
      const p = walk(
        f,
        fr(32.02),
        fr(33.98),
        [STATION.o[0] - 3.6, 0, -1.4],
        [STATION.o[0] - 1.0, 0, -1.4]
      );
      push(
        Q(W.band, p, {
          act: 'tiredWalk',
          expr: 'stern',
          gaze: [STATION.o[0] + 8, 1.2, 1.0],
          prop: 'suitcase',
          propHand: 'L',
          faces: [
            [0, 'stern'],
            [fr(32.62), 'strained'],
            [fr(33.3), 'stern'],
          ],
          beats: [
            [fr(32.6), 'wince'],
            [fr(32.95), 'flinch'],
            [fr(33.35), 'blink'],
          ] as [number, Beat][],
        })
      );
      // other survivors on the platform (background, still): waiting for the train
      push(
        Q(W.walkerA, [STATION.o[0] - 2.4, 0, 0.5], {
          act: 'idle',
          expr: 'sad',
          gaze: [STATION.o[0] - 2.4, 1.0, 3],
          bg: true,
        })
      );
      push(
        Q(W.walkerB, [STATION.o[0] - 4.6, 0, 0.3], {
          act: 'idle',
          expr: 'sad',
          gaze: [STATION.o[0] - 1, 1.0, -1.4],
          bg: true,
        })
      );
      push(
        Q(W.clerkB, [STATION.o[0] + 0.2, 0, 0.6], {
          act: 'idle',
          expr: 'worried',
          gaze: [STATION.o[0] - 2, 1.0, -1.4],
          bg: true,
        })
      );
      push(
        Q(W.clerkA, [STATION.o[0] - 6.4, 0, 0.7], {
          act: 'tiredWalk',
          expr: 'sad',
          gaze: [STATION.o[0] + 4, 1.0, 0.7],
          bg: true,
        })
      );
      break;
    }
    case 'office':
    case 'walkin': {
      // calendar flips (camera on the wall), then he walks in through the door 36.2 -> 37.6; clerks look up, shocked
      const p = walk(
        f,
        fr(31.9),
        fr(37.0),
        [OFFICE.door[0] - 0.4, 0, OFFICE.door[2]],
        [504.3, 0, 2.35]
      );
      push(
        Q(W.band, p, {
          ...(f < fr(37.0)
            ? { act: 'tiredWalk' as any }
            : {
                ...seq(
                  f,
                  [
                    [0, 'idle', 'stern'],
                    [fr(37.12), 'cheek', 'stern'],
                    [fr(37.95), 'idle', 'stern'],
                  ],
                  9
                ),
                softFrom: 10,
                view: 'side' as const,
                dir: -1 as const,
              }) /* v12: he stays in profile when he stops (no profile->front snap at 37.0) */ /* v7: stops, touches the bandage */,
          expr: 'stern',
          gaze: f < fr(37.0) ? [502.2, 1.2, 4.5] : [BOSS[0], 1.1, BOSS[2]],
        })
      );
      /* v7: four distinct clerks (no duplicate ids), two of them right in the walk-in frame; they look up one after another */
      (
        [
          [W.clerkB, [503.95, 0, 0.95], 0],
          [W.clerkA, [501.05, 0, 1.75] as V3, 4],
          [W.walkerB, CLERK_A, 7],
          [W.walkerA, [494.65, 0, 1.35], 10],
        ] as [string, V3, number][]
      ).forEach(([w, q, d]) =>
        push(
          Q(w, q, {
            act: 'idle',
            sit: true,
            ...seq(f, [
              [0, 'idle', 'neutral'],
              [fr(35.66) + d, 'idle', 'surprised'],
            ]),
            gaze: f < fr(35.6) + d ? [q[0], 0.6, q[2] - 0.7] : gz(p),
            blinks: 'none',
            bg: d > 4,
          })
        )
      );
      break;
    }
    case 'boss':
    case 'says':
    case 'laughs':
    case 'window': {
      /* v9: ONE continuous office take (boss asks -> "One bomb" -> boss laughs -> the window), so the acting runs on one timeline:
         no prop or pose pops at the old cut points */
      push(
        Q(W.boss, BOSS, {
          ...seq(
            f,
            [
              [0, 'hips', 'suspicious'],
              [fr(42.46), 'bellyLaugh', 'laugh'],
              [fr(43.0), 'talk', 'smug'],
              [fr(44.89), 'pointLaugh', 'cackle'],
              [fr(45.75), 'idle', 'smirk'],
              [fr(47.13), 'recoil', 'paleShock'],
            ],
            12
          ),
          say: { ...SAY_BOSS, vmap: { G: 'rest' } },
          faces: [
            [0, 'suspicious'],
            [fr(42.46), 'laugh'],
            [fr(43.0), 'smug'],
            [fr(44.89), 'cackle'],
            [fr(45.75), 'smirk'],
            [fr(47.1), 'paleShock'],
          ],
          gaze: gz(TSU_AT_BOSS, 1.05),
          laughStyle: f < fr(45.75) ? 2 : 0,
          softFrom: 10,
          autoAccent: false,
        })
      );
      push(
        Q(W.band, TSU_AT_BOSS, {
          ...seq(
            f,
            [
              [0, 'idle', 'stern'],
              [fr(40.03) - 4, 'pointUp', 'shaken' as any],
              [fr(41.27) - 7, 'spread', 'shaken' as any],
              [fr(42.15), 'idle', 'stern'],
              [fr(47.23), 'shield' as any, 'terrified'],
            ],
            12
          ),
          say: { ...SAY_TSU, gain: 1.0, vmap: { A: 'O', E: 'o', G: 'rest' } },
          faces: [
            [0, 'stern'],
            [fr(39.85), 'shaken' as any],
            [fr(42.15), 'stern'],
            [fr(47.2), 'terrified'],
          ],
          gaze: gz(BOSS, 1.15),
          view: 'auto',
          softFrom: 10,
          autoAccent: false,
          blinks: f >= fr(39.8) && f < fr(42.2) ? 'none' : undefined,
        })
      );
      break;
    }
    case 'up': {
      // wrecked office: flat on the floor -> pushes up to a crouch -> stands, determined, on "up" (51.3)
      const U: V3 = [500.3, 0, -1.2]; // v6: clear of the desk   // v5: shifted so the lying body (head to screen-left) is in frame
      push(
        Q(W.band, U, {
          ...seq(
            f,
            [
              [0, 'flat', 'strained'],
              [fr(50.5), 'getUp2' as any, 'strained'],
              [fr(51.65), 'idle', 'stern'],
            ] /* v9: key poses lying -> hands -> one knee -> stand, 1.2 s */ /* v6: one 1 s rise */
          ),
          /* v5: flat -> pushes up to his knees ("he gets") -> crouch ("back") -> stands ("up") */ getUpLen: 41,
          gaze: 'cam',
          faces: [
            [0, 'strained'],
            [fr(50.85), 'stern'],
          ],
        })
      );
      break;
    }
    case 'old':
    case 'cert': {
      /* v9: ONE continuous take, cane in his LEFT hand throughout. At the window, he turns to us on "93" (small smile + nods),
         then (52.75-53.95) walks across the room to the certificate, the camera turning with him; on "officially" he raises an
         open hand toward the frame (both in shot), then two small proud nods to us on "both bombs" */
      const VIA: V3 = [
        OLDROOM.table[0] - 0.75,
        0,
        OLDROOM.table[2] - 1.45,
      ]; /* round the far side of the low table (never through it, never at the lens) */
      const p =
        f < fr(53.25)
          ? walk(f, fr(52.55), fr(53.25), OLD_WIN, VIA)
          : walk(f, fr(53.25), fr(54.25), VIA, OLD_CERT);
      push(
        Q(W.old, p, {
          ...seq(
            f,
            [
              [0, 'idle', 'calm'],
              [fr(52.55), 'walk', 'calm'],
              [fr(54.25), 'idle', 'calm'],
              [fr(54.38), 'reachOut' as any, 'calm'],
              [fr(55.25), 'idle', 'calm'],
              [fr(55.5), 'handOut' as any, 'proud'],
              [fr(56.55), 'proud' as any, 'proud'],
            ],
            12
          ) /* v11: on the payoff he opens a hand to us, then stands tall, chin up */,
          prop: 'cane',
          propHand: 'L',
          view: f >= fr(52.55) && f < fr(54.25) ? 'auto' : undefined,
          gaze:
            f < fr(51.94)
              ? [OLDROOM.win[0] - 2, 1.4, OLDROOM.win[2]]
              : f < fr(52.55)
                ? 'cam'
                : f < fr(55.12)
                  ? [OLDROOM.cert[0], OLDROOM.cert[1], OLDROOM.cert[2]]
                  : 'cam',
          gazeFrom: [OLDROOM.cert[0], OLDROOM.cert[1], OLDROOM.cert[2]] as V3,
          gazeK:
            f < fr(55.12)
              ? 1
              : sm(
                  fr(55.12),
                  fr(55.12) + 12,
                  f
                ) /* v13: the head eases 3/4 -> front over 12 f */,
          dir: f >= fr(52.55) ? -1 : undefined,
          faces: [
            [0, 'calm'],
            [fr(51.99), 'happy'],
            [fr(52.5), 'calm'],
            [fr(55.45), 'proud'],
          ],
          blinks: [fr(51.89), fr(54.9)],
          beats: [
            [fr(52.14), 'nod'],
            [fr(52.53), 'nod'],
            [fr(55.9), 'nod'],
            [fr(56.25), 'nod'],
          ] as [number, Beat][],
        })
      );
      break;
    }
  }
  void t;
  return {
    people: P,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {} as Things,
    clock: 9,
    nStoryCars: 0,
  };
}
void ({} as Expr);
