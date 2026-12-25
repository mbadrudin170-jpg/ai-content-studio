// GLASSDROP staging (builder): who stands where, acts, expressions, lip-sync and listener beats per take (SHOTLIST.md).
// Identity timeline: frame f = voice seconds * 30. Screen sides fixed: duke + king LEFT (-x), rupert + captain RIGHT (+x).
import { TOTAL, shotAt, S, type V3 } from '../../engine/core/clock';
import { PersonP, seq, sayRange, type Beat } from '../../engine/chars/rig';
import type { Expr, Who } from '../../engine/chars/charparts';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import { WORDS_REAL } from './timeline';
import { RC_EXT } from '../../engine/kits/royalcourt/exterior';
export { TOTAL, shotAt };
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

/** absolute frame of a voice time */
export const fr = (t: number) => Math.round(t * 30);
// ---- spoken lines (real voice timings) ----
export const SAY_RUPERT = sayRange(WORDS_REAL, '"Hit', 'hammer."');
export const SAY_DUKE1 = sayRange(WORDS_REAL, '"It\'s', 'fool!"');
export const SAY_DUKE2 = sayRange(WORDS_REAL, '"It\'s', 'trick!"', {
  after: 30,
});
export const SAY_KING = sayRange(WORDS_REAL, '"Hit', 'hammer."', { after: 60 });

// ---- set positions shared with set.tsx / takes.ts ----
export const P = {
  // take 1 hook
  king1: [-0.42, 0, -5.5] as V3,
  rupert1: [0.42, 0, -5.45] as V3,
  // take 5 court
  rupert5: [0.25, 0, -5.75] as V3,
  kingChair: [-2.35, 0, -6.7] as V3,
  // take 6 duke
  duke6: [-0.55, 0, -5.3] as V3,
  // take 7 swing
  king7: [-0.42, 0, -6.05] as V3,
  // take 8/9 anvil
  duke8: [-0.48, 0, -4.75] as V3,
  // take 10 pistol
  captain: [0.95, 0, -5.45] as V3,
  // take 12/13 red / snap
  duke12: [-0.3, 0, -5.0] as V3,
  rupert12: [0.75, 0, -5.9] as V3,
  // take 18 balloon (window bay)
  duke18: [4.45, 0, -1.35] as V3,
  jester: [4.55, 0, -0.12] as V3,
  // take 19 later
  amb: [0.95, 0, -5.55] as V3,
  king19: [-0.35, 0, -5.45] as V3,
};
// courtier horseshoe behind the test table (z < -6.6), and the hysterics crowd behind the anvil
const ROW: V3[] = [
  [-1.55, 0, -7.2],
  [-0.95, 0, -7.65],
  [-0.3, 0, -7.8],
  [0.85, 0, -7.6],
  [1.6, 0, -7.15],
];
const ROW8: V3[] = [
  [-1.45, 0, -5.95],
  [-0.75, 0, -6.45],
  [0.15, 0, -6.6],
  [0.95, 0, -6.35],
  [1.6, 0, -5.85],
];
const CROWD: Who[] = [
  'courtierA',
  'courtierB',
  'courtierC',
  'courtierD',
  'townB',
];

const after = (f: number, a: number) => f >= a;
type Q = PersonP;
const P0 = (who: Who, p: V3, o: Partial<Q> = {}): Q => ({
  who,
  p,
  act: 'idle',
  expr: 'neutral',
  ...(LOOKO[who] ?? {}),
  ...o,
});
// cast dressing (characters round 3): rupert's black leather gloves; the duke's plumed hat until the ricochet clips the plume (take 11)
const LOOKO: Partial<Record<Who, Partial<Q>>> = {
  rupert: { glove: '#1e1a20' },
};
/** a laugh that starts at absolute frame a (anticipation handled by the rig) */
const laughAt = (f: number, a: number, act: any, prev: any = 'idle') =>
  f >= a ? { act, lf: f - a, from: { act: prev } } : { act: prev };

export function stage(f: number): Stage {
  const s = shotAt(f),
    lf = s.lf,
    P_: Q[] = [],
    at = S(s.name),
    push = (q: Q) => P_.push(q);
  switch (s.name) {
    case 'hook': {
      const pedC: V3 = [0, 1.0, -5.15];
      push(
        P0('king', P.king1, {
          act: 'think',
          faces: [
            [0, 'suspicious'],
            [fr(2.85), 'startled'],
          ],
          gaze: [P.king1[0] + 0.05, 0.85, P.king1[2] + 0.3],
          beats: [
            [fr(0.5), 'lean'],
            [fr(1.9), 'squint'],
          ],
          tilt: 0.06,
        })
      );
      push(
        P0('rupert', P.rupert1, {
          ...seq(lf, [
            [0, 'idle', 'calm'],
            [fr(2.45) - at, 'handOut'],
          ]),
          dir: -1,
          prop: 'hammer',
          propFrom: fr(2.45),
          say: SAY_RUPERT,
          gaze: [P.king1[0], 1.4, P.king1[2]],
          beats: [[fr(1.2), 'blink']],
        })
      );
      push(
        P0('courtierB', [-1.1, 0, -7.4], {
          act: 'talk',
          expr: 'scheming',
          gaze: [-0.6, 1.4, -7.5],
          seed: 2,
        })
      );
      push(
        P0('courtierC', [-0.45, 0, -7.6], {
          act: 'idle',
          expr: 'suspicious',
          gaze: [-1.1, 1.4, -7.4],
          seed: 3,
        })
      );
      push(
        P0('courtierA', [1.15, 0, -7.5], {
          act: 'cross',
          expr: 'smug',
          gaze: pedC,
          seed: 5,
        })
      );
      break;
    }
    case 'palace': {
      // exterior establishing (kit PalaceExterior): courtiers chatting in the foreground, guards at the doors
      const E = RC_EXT,
        CW: Who[] = ['townA', 'townD', 'townC', 'townE', 'townF', 'ambassador'],
        EX: Expr[] = ['smirk', 'laugh', 'scheming', 'smug', 'laugh', 'smirk'];
      const FG: V3[] = [
        [-121.4, 0, 7.4],
        [-120.7, 0, 7.9],
        [-118.4, 0, 7.2],
        [-117.7, 0, 7.7],
        [-123.0, 0, 4.5],
        [-116.6, 0, 4.8],
      ];
      FG.forEach((p, i) =>
        push(
          P0(CW[i % CW.length], p as V3, {
            act: i % 2 ? 'talk' : 'laugh',
            lf: f - at + i * 7,
            expr: EX[i % EX.length],
            gaze: [FG[i ^ 1][0], 1.1, FG[i ^ 1][2]],
            seed: i * 1.7,
          })
        )
      );
      E.guards.forEach((p, i) =>
        push(
          P0(i % 2 ? 'footman' : 'captain', p as V3, {
            act: 'idle',
            expr: 'stern',
            gaze: 'cam',
            seed: 10 + i,
          })
        )
      );
      break;
    }
    case 'tadpole':
      break; // macro insert: the Delft bowl
    case 'anatomy': {
      // the duke stands soft behind the cushion: he winces when rupert plucks his wig hair (8.40)
      push(
        P0('duke', [-0.25, 0, -7.0], {
          faces: [
            [0, 'smug'],
            [fr(8.3), 'strained'],
            [fr(8.85), 'annoyed'],
          ],
          gaze: [0, 0.7, -6.2],
          beats: [[fr(8.4), 'wince']],
          seed: 4,
        })
      );
      push(
        P0('rupert', [0.55, 0, -6.95], {
          act: 'idle',
          expr: 'calm',
          gaze: [0, 0.7, -6.2],
        })
      );
      break;
    }
    case 'drip':
    case 'plunge': {
      push(
        P0('rupert', [39.05, 0, 0.15], {
          act: 'holdOut',
          expr: 'calm',
          gaze: [40.55, 0.5, 0.35],
          dir: 1,
        })
      );
      break;
    }
    case 'court': {
      // LAUGH STEP 1: titters behind fans, side-eyes, a fan snap (12.74), a temple twirl (13.55)
      push(
        P0('rupert', P.rupert5, {
          ...seq(lf, [[0, 'holdOut', 'deadpan']]),
          dir: -1,
          gaze: 'cam',
        })
      );
      push(
        P0('king', P.kingChair, {
          sit: true,
          act: 'think',
          expr: 'smirk',
          gaze: P.rupert5,
          seed: 1,
        })
      );
      const T0 = fr(12.1);
      push(
        P0('courtierB', [-0.5, 0, -6.45], {
          faces: [
            [0, 'neutral'],
            [T0, 'cackle'],
          ],
          ...laughAt(f, T0 + 2, 'laugh'),
          laughStyle: 0,
          gaze: [0.4, 1.0, -6.6],
          seed: 2,
        })
      );
      push(
        P0('courtierA', ROW[1], {
          faces: [
            [0, 'neutral'],
            [T0 + 3, 'smirk'],
          ],
          ...seq(lf, [
            [0, 'idle'],
            [fr(13.55) - at - 6, 'scratch'],
          ]),
          gaze: P.rupert5,
          seed: 5,
        })
      );
      push(
        P0('courtierD', [0.95, 0, -6.5], {
          faces: [
            [0, 'neutral'],
            [T0 + 5, 'laugh'],
            [fr(12.74), 'smugSide'],
          ],
          ...laughAt(f, T0 + 5, 'laugh'),
          laughStyle: 2,
          gaze: [-0.5, 1.0, -6.45],
          seed: 7,
        })
      );
      push(
        P0('courtierC', ROW[3], {
          faces: [
            [0, 'neutral'],
            [T0 + 2, 'smugSide'],
          ],
          act: 'cross',
          gaze: P.rupert5,
          seed: 3,
        })
      );
      push(
        P0('townB', ROW[4], {
          faces: [
            [0, 'neutral'],
            [T0 + 6, 'smirk'],
          ],
          act: 'idle',
          gaze: P.rupert5,
          seed: 9,
        })
      );
      break;
    }
    case 'duke': {
      // LAUGH STEP 2: the duke's open guffaw (head back, belly), others join staggered; then "It's glass, you fool!"
      const L0 = fr(14.55);
      push(
        P0('duke', P.duke6, {
          ...seq(lf, [
            [0, 'idle', 'smug'],
            [L0 - at, 'bellyLaugh', 'cryLaugh'],
            [fr(15.48) - at - 5, 'point', 'sneer'],
            [fr(16.12) - at - 5, 'shrug', 'evilGrin'],
          ]),
          say: SAY_DUKE1,
          gaze: [0.35, 1.0, -4.6],
          laughStyle: 2,
          seed: 4,
        })
      );
      const crowd: [Who, V3, Expr, any][] = [
        ['courtierA', [-1.35, 0, -6.6], 'laugh', 'laugh'],
        ['courtierC', [0.0, 0, -6.95], 'cackle', 'pointLaugh'],
        ['courtierD', [0.75, 0, -6.6], 'laugh', 'bellyLaugh'],
        ['townB', [1.5, 0, -6.6], 'cackle', 'laugh'],
      ];
      crowd.forEach(([w, p, e, a], i) => {
        const a0 = L0 + 3 + i * 3;
        push(
          P0(w, p, {
            faces: [
              [0, 'smirk'],
              [a0, e],
            ],
            ...laughAt(f, a0, a),
            gaze: P.duke6,
            laughStyle: (i % 4) as any,
            seed: i * 2.3,
          })
        );
      });
      break;
    }
    case 'swing':
    case 'swingHit':
    case 'swingKing': {
      const at = S('swing'),
        lf = f - at; // one continuous action over three camera set-ups
      // the king swings: anticipation 17.20, impact 18.43, the hammer bounces out of his hand, startled + stung hand
      const hit = fr(18.43),
        a0 = hit - 9;
      const act =
        f < a0
          ? seq(lf, [
              [0, 'idle', 'smug'],
              [fr(17.25) - at, 'point'],
            ])
          : f < hit + 4
            ? {
                act: 'hammer' as const,
                lf: f - a0,
                from: { act: 'idle' as const },
              }
            : {
                act: 'recoil' as const,
                lf: f - hit - 4,
                from: { act: 'hammer' as const },
              };
      push(
        P0('king', P.king7, {
          ...act,
          pointUp: true,
          faces: [
            [0, 'smug'],
            [fr(17.2), 'evilGrin'],
            [fr(18.78), 'startled'],
            [fr(19.25), 'strained'],
          ],
          prop: 'hammer',
          propUntil: hit + 2,
          gaze: [0, 0.66, -6.2],
          beats: [
            [fr(19.2), 'shake'],
            [fr(19.35), 'shake'],
          ],
          seed: 1,
        })
      );
      push(
        P0('rupert', [0.62, 0, -6.4], {
          act: 'idle',
          expr: 'calm',
          gaze: [0, 0.66, -6.2],
          beats: [[hit + 6, 'blink']],
        })
      );
      push(
        P0('courtierD', [1.3, 0, -7.5], {
          faces: [
            [0, 'smirk'],
            [hit + 4, 'surprised'],
          ],
          act: 'idle',
          gaze: [0, 0.66, -6.2],
          seed: 7,
        })
      );
      push(
        P0('courtierC', [0.05, 0, -7.7], {
          faces: [
            [0, 'smug'],
            [hit + 6, 'gasp'],
          ],
          act: 'cross',
          gaze: [0, 0.66, -6.2],
          seed: 3,
        })
      );
      break;
    }
    case 'anvil': {
      // footmen drop the anvil, the duke sets the drop on it (20.30) and heaves the sledge (21.45). LAUGH STEP 3: hysterics
      const H = fr(19.75);
      push(
        P0('duke', P.duke8, {
          ...seq(lf, [
            [0, 'idle', 'smug'],
            [fr(20.1) - at, 'holdOut', 'smug'],
            [fr(20.45) - at, 'idle', 'evilGrin'],
            [fr(21.25) - at, 'armsUp', 'strained'],
          ]),
          prop: 'drop',
          propUntil: fr(20.3),
          gaze: [0.05, 0.5, -4.9],
          seed: 4,
        })
      );
      push(
        P0('footman', [0.85, 0, -4.55], {
          ...seq(lf, [
            [0, 'armsUp', 'strained'],
            [8, 'idle', 'neutral'],
          ]),
          gaze: [0.05, 0.4, -4.9],
          seed: 6,
        })
      );
      const hyst: [Who, Expr, any][] = [
        ['courtierA', 'cryLaugh', 'kneeSlap'],
        ['courtierB', 'cryLaugh', 'wheeze'],
        ['courtierC', 'cackle', 'bellyLaugh'],
        ['courtierD', 'cryLaugh', 'pointLaugh'],
        ['townB', 'cryLaugh', 'kneeSlap'],
      ];
      hyst.forEach(([w, e, a], i) => {
        const a0 = H + [0, 4, 2, 6, 3][i];
        push(
          P0(w, ROW8[i], {
            faces: [
              [0, 'laugh'],
              [a0, e],
            ],
            ...laughAt(f, a0, a, 'laugh'),
            gaze: P.duke8,
            laughStyle: (i % 4) as any,
            seed: i * 1.7,
            tilt: i === 1 ? 0.25 : undefined,
          })
        );
      });
      push(
        P0('king', [-1.95, 0, -5.4], {
          faces: [[0, 'sheepish']],
          act: 'facepalm',
          gaze: P.duke8,
          seed: 8,
        })
      );
      break;
    }
    case 'cracks': {
      const hit = fr(22.52);
      push(
        P0('duke', P.duke8, {
          ...seq(lf, [
            [0, 'armsUp', 'strained'],
            [hit - at - 3, 'push', 'strained'],
            [hit - at + 14, 'jawDrop', 'jawDrop'],
          ]),
          gaze: [0.05, 0.4, -4.9],
          seed: 4,
        })
      );
      const shocked = hit + 3;
      const C2: [Who, Expr][] = [
        ['courtierA', 'cryLaugh'],
        ['courtierB', 'cryLaugh'],
        ['courtierC', 'cackle'],
        ['courtierD', 'cryLaugh'],
        ['townB', 'cryLaugh'],
      ];
      C2.forEach(([w, e], i) =>
        push(
          P0(w, ROW8[i], {
            faces: [
              [0, e],
              [shocked + (i % 3), 'paleShock'],
            ],
            ...(f < shocked
              ? { act: 'laugh' as const, lf: f, laughStyle: (i % 4) as any }
              : {
                  act: 'jawDrop' as const,
                  lf: f - shocked,
                  from: { act: 'laugh' as const },
                }),
            gaze: [0.05, 0.3, -4.9],
            seed: i * 1.7,
          })
        )
      );
      break;
    }
    case 'pistol': {
      // captain strides in (23.3-24.1), draws (24.45), aims (25.05), fires (25.18); courtiers duck + cover ears (25.05)
      const w0 = fr(23.3),
        w1 = fr(24.0),
        u = Math.min(1, Math.max(0, (f - w0) / (w1 - w0))),
        cp: V3 = [
          P.captain[0] + 0.9 * (1 - u),
          0,
          P.captain[2] + 0.35 * (1 - u),
        ];
      push(
        P0('captain', cp, {
          ...seq(lf, [
            [0, 'walk', 'stern'],
            [w1 - at, 'idle', 'stern'],
            [fr(24.45) - at - 5, 'point', 'stern'],
            [fr(25.05) - at - 5, 'aim', 'suspicious'],
          ]),
          view: f < w1 ? 'side' : undefined,
          dir: -1,
          prop: 'pistol',
          propFrom: fr(24.3),
          gaze: [0, 0.66, -6.2],
          seed: 2,
        })
      );
      push(
        P0('rupert', [1.35, 0, -6.55], {
          act: 'cross',
          expr: 'calm',
          gaze: [0, 0.66, -6.2],
        })
      );
      const duck = fr(25.05);
      (
        [
          ['courtierA', ROW[0]],
          ['courtierD', ROW[2]],
          ['courtierB', ROW[1]],
          ['king', [-1.2, 0, -6.9]],
        ] as [Who, V3][]
      ).forEach(([w, p], i) =>
        push(
          P0(w, p, {
            faces: [
              [0, 'neutral'],
              [duck - 4 + i, 'scared'],
            ],
            ...laughAt(f, duck + i * 2, 'cower'),
            gaze: [0, 0.66, -6.2],
            seed: i * 3.1,
          })
        )
      );
      break;
    }
    case 'bullet':
      break; // super-slow macro
    case 'red': {
      // red flood 29.62 (full 29.88), steam, yell "It's a trick!" + fist shake 31.12, snatch by the tail 31.95, rupert alarm 32.85
      const F0 = fr(29.62);
      push(
        P0('duke', P.duke12, {
          ...seq(lf, [
            [0, 'idle', 'annoyed'],
            [F0 - at, 'yell', 'furyRed'],
            [fr(31.12) - at - 5, 'fistShake'],
            [fr(31.95) - at - 10, 'reach'],
            [fr(32.55) - at, 'holdUp'],
          ]),
          reach: [0.05, 0.76, -4.95],
          say: { words: SAY_DUKE2, yell: true },
          fx: { flood: '#d4403a', floodAt: F0, steam: fr(30.0), shake: 0.6 },
          gaze: [0.45, 1.0, -5.3],
          tilt: 0.02,
          seed: 4,
        })
      );
      push(
        P0('rupert', [0.6, 0, -5.1], {
          ...seq(lf, [
            [0, 'handOut', 'calm'],
            [fr(32.3) - at, 'armsUp', 'startled'],
            [fr(32.9) - at, 'idle'],
          ]),
          dir: -1,
          glove: '#1e1a20',
          gaze: P.duke12,
          seed: 1,
        })
      );
      break;
    }
    case 'snap':
    case 'snapPalm':
    case 'snapFace': {
      const at = S('snap'),
        lf = f - at;
      // after the burst the duke holds a palm of glitter, red drains to pale (done 35.10); court gasps; rupert's tiny nod 36.90
      push(
        P0('duke', P.duke12, {
          faces: [
            [0, 'furyRed'],
            [fr(35.0), 'paleShock'],
          ],
          ...seq(lf, [
            [0, 'holdUp'],
            [fr(36.3) - at, 'handOut'],
          ]),
          fx: { pale: true },
          gaze: [0.05, 0.95, -4.95],
          seed: 4,
        })
      );
      push(
        P0('rupert', [1.25, 0, -6.4], {
          faces: [
            [0, 'startled'],
            [fr(36.2), 'calm'],
          ],
          ...seq(lf, [
            [0, 'idle'],
            [fr(36.9) - at, 'nod'],
          ]),
          gaze: P.duke12,
          seed: 1,
        })
      );
      push(
        P0('courtierA', [-1.6, 0, -6.2], {
          faces: [
            [0, 'smirk'],
            [fr(35.6), 'gasp'],
          ],
          act: 'idle',
          gaze: P.duke12,
          seed: 5,
        })
      );
      break;
    }
    case 'crack': {
      // the duke holds the cut-open drop by its tail; his face behind it, then pale at the burst
      push(
        P0('duke', [-0.75, 0, -7.4], {
          act: 'cross',
          faces: [
            [0, 'smug'],
            [fr(52.6), 'paleShock'],
          ],
          gaze: [-0.07, 0.7, -6.2],
          seed: 4,
        })
      );
      break;
    }
    case 'shell':
    case 'squeeze':
    case 'hithead':
      break; // cutaway inserts
    case 'balloon': {
      const hits = [55.9, 56.45, 56.95].map(fr),
        pop = fr(58.1);
      let act: any = 'idle',
        alf = 0,
        from: any = 'idle';
      hits.forEach((h, i) => {
        if (f >= h - 5) {
          act = 'point';
          alf = f - (h - 5);
          from = 'idle';
        }
        if (f >= h + 5) {
          act = 'recoil';
          alf = f - (h + 5);
          from = 'point';
        }
        if (f >= h + (i === 2 ? 16 : 11)) {
          act = 'idle';
          alf = f - (h + (i === 2 ? 16 : 11));
          from = 'recoil';
        }
      });
      if (f >= pop - 2) {
        act = 'recoil';
        alf = f - (pop - 2);
      }
      push(
        P0('duke', P.duke18, {
          act,
          lf: alf,
          from: { act: from },
          faces: [
            [0, 'smug'],
            [hits[0] + 3, 'annoyed'],
            [hits[1] + 3, 'strained'],
            [hits[2] + 4, 'dazed'],
            [pop - 1, 'startled'],
          ],
          beats: [
            [hits[2] + 4, 'shake'],
            [hits[2] + 7, 'flinch'],
          ],
          gaze: [4.5, 0.76, -0.78],
          seed: 4,
          tilt: 0.12,
        })
      );
      push(
        P0('jester', P.jester, {
          dir: -1,
          ...seq(lf, [
            [0, 'holdOut', 'smug'],
            [fr(57.25) - at, 'handOut', 'scheming'],
            [pop - at + 3, 'idle', 'triumph'],
          ]),
          gaze: P.duke18,
          seed: 6,
        })
      );
      break;
    }
    case 'dayon':
    case 'handover':
    case 'dayonEnd': {
      const at = S('dayon'),
        lf = f - at;
      // the ambassador laughs + points (59.90); the king steps in, smug, hands him a drop + hammer (61.20), "Hit it with a hammer."
      const L0 = fr(59.9);
      push(
        P0('ambassador', P.amb, {
          faces: [
            [0, 'smug'],
            [L0, 'cackle'],
            [fr(61.7), 'suspicious'],
          ],
          ...(f >= L0 && f < fr(61.4)
            ? {
                act: 'pointLaugh' as const,
                lf: f - L0,
                from: { act: 'idle' as const },
              }
            : { act: 'idle' as const }),
          laughStyle: 1,
          gaze: [0.6, 1.4, -6.5],
          seed: 3,
        })
      );
      const w0 = fr(60.6),
        w1 = fr(61.1),
        u = Math.min(1, Math.max(0, (f - w0) / (w1 - w0))),
        kp: V3 = [P.king19[0] - 0.7 * (1 - u), 0, P.king19[2] - 0.2 * (1 - u)];
      push(
        P0('king', kp, {
          ...seq(lf, [
            [0, 'walk', 'smugSide'],
            [w1 - at, 'handOut', 'smugSide'],
            [fr(61.967) - at, 'think'],
          ]),
          prop: 'hammer',
          propHand: 'L',
          view: f < w1 ? 'side' : undefined,
          dir: 1,
          say: SAY_KING,
          gaze: [P.amb[0], 1.1, P.amb[2]],
          seed: 1,
        })
      );
      break;
    }
  }
  const plumeGone = ['red', 'snap', 'balloon'].includes(s.name);
  P_.forEach((q) => {
    if (q.who === 'duke') {
      q.hat = 'cavalier';
      if (plumeGone) q.plume = false;
    }
  });
  return {
    people: P_,
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {} as Things,
    clock: 9,
    nStoryCars: 0,
  };
}
