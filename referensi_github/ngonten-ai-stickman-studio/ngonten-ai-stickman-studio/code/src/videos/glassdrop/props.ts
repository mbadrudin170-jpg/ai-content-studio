// GLASSDROP key-object positions (builder), shared by set.tsx (props) and takes.ts / look.ts (camera + captions + keys).
// v6 HERO SCALE: the drop is drawn 3.5x real (head ~4.5 cm, egg-size next to the cartoon hands); grape / hair / lead ball match it.
// The cutaway section in the mechanism takes is drawn 5x so the shell / core / strands read on a 540 px frame.
import type {V3} from '../../engine/core/clock';
import {RC_ANCHORS as A, ANVIL_TOP_Y} from '../../engine/kits/royalcourt/anchors';
export const HS = 3.5;                 // hero scale of the drop (and its scale props)
export const SEC = 5;                  // cutaway section scale
export const HR = 0.0065 * HS;         // hero head radius (m)
const SR = 0.0065 * SEC;
export const REST = 0.3;               // resting drops roll 0.3 rad about z so the curled tail clears the surface
const CUSH_TOP = 0.62 + 0.024;   // v19: a cream cloth with gold trim on the pedestal (dark hair reads on it)   // our own black cushion (s 1.3) on the pedestal, drop sinks 6 mm into the velvet
export const D = {
  // take 1: rupert's palm (dir -1 handOut puts his 2D right hand here, seen from the hook cameras)
  hook: [-0.29, 0.76, -5.43] as V3,
  hookHammer: [0.02, 0.72, -5.22] as V3,
  cushionDrop: [-0.06, CUSH_TOP + HR, -6.08] as V3,   // at the cushion's front edge: the velvet stays behind it     // take 3: on the black velvet cushion
  pedDrop: [-0.06, 0.62 + HR, -6.2] as V3,               // takes 7, 10, 11: on the bare marble pedestal
  uw: [60, 0, 0] as V3,                                  // takes 4b, 14: underwater bucket stage
  dukeFg: [-0.05, 0.5, -4.15] as V3,                     // take 6: rupert's palm + drop in the right foreground
  anvilDrop: [A.anvil[0] - 0.04, ANVIL_TOP_Y + HR, A.anvil[2]] as V3,
  snapDrop: [0.17, 0.81, -5.02] as V3,                  // take 13: drop hanging from the duke's pinch (head down), in front of his chest
  secPed: [-0.07, 0.62 + SR, -6.2] as V3,               // takes 15-16: the half-section resting on the pedestal in the throne room
  secHold: [-0.09, 0.9, -6.2] as V3,                     // take 17: the half-section held by its tail over the pedestal
  bladder: [4.5, -0.11, -0.63] as V3,                     // take 18: fool's bladder stick origin (bladder centre +0.69 * s)
  endDrop: [-0.24, 0.76, -5.33] as V3,                 // take 19: drop on the king's palm (mirror of take 1)
};
