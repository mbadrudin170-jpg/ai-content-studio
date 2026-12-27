// CASTSHEET staging: frame = character * 12 + pose. The character stands alone at the origin; the camera never moves, so
// heights and proportions are comparable between characters and between sheets made on different days.
import { TOTAL, shotAt, type V3 } from '../../engine/core/clock';
import { PersonP } from '../../engine/chars/rig';
import { LOOKS } from '../../engine/chars/charparts';
import type { CarP, MeterP, Things } from '../../engine/kits/downtown/street';
import type { CartP } from '../../engine/kits/grocery/store';
import { CAST } from './cast';
import { POSES } from './timeline';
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
/** the 12 poses: label, rig fields (expression 'def' = the character's default from the registry, filled by model_sheet.sh) */
export const POSE_LIST: [string, Partial<PersonP>][] = [
  ['depan', { act: 'idle', gaze: 'cam' }],
  ['3/4', { act: 'idle', turn: 0.55, look: 0.6 }],
  ['samping', { act: 'idle', view: 'side', dir: 1 }],
  ['belakang', { act: 'idle', view: 'back' }],
  ['senang', { act: 'idle', expr: 'happy', gaze: 'cam' }],
  ['tertawa', { act: 'laugh', expr: 'laugh', gaze: 'cam' }],
  ['marah', { act: 'idle', expr: 'angry', gaze: 'cam' }],
  ['sedih', { act: 'slump', expr: 'sad', gaze: 'cam' }],
  ['kaget', { act: 'idle', expr: 'surprised', gaze: 'cam' }],
  ['cemas', { act: 'idle', expr: 'worried', gaze: 'cam' }],
  ['menunjuk', { act: 'point', expr: 'smug', gaze: 'cam' }],
  ['prop', { act: 'holdOut', gaze: 'cam' }],
];
import { SIG } from './sig';
export function stage(f: number): Stage {
  const fi = Math.max(0, Math.min(CAST.length * POSES - 1, Math.round(f))),
    ci = Math.floor(fi / POSES),
    pi = fi % POSES,
    who = CAST[ci] as PersonP['who'];
  const sig = SIG[who] ?? {},
    [, pose] = POSE_LIST[pi];
  const q: PersonP = {
    who,
    p: [0, 0, 0] as V3,
    act: 'idle',
    expr: (sig.expr ?? 'calm') as PersonP['expr'],
    seed: sig.seed ?? 1,
    ...pose,
  } as PersonP;
  if (pi === 11) {
    if (sig.prop) {
      q.prop = sig.prop as PersonP['prop'];
      q.propHand = (sig.propHand ?? 'R') as 'L' | 'R';
    } else {
      q.act = 'cross';
    }
  }
  void LOOKS;
  return {
    people: [q],
    carts: [],
    extra: [],
    cars: [],
    meters: [],
    things: {},
    clock: 9,
    nStoryCars: 0,
  };
}
