// GLASSDROP camera (builder): one continuous take per SHOTLIST row; keys arrive on the stressed syllable of their word.
// v6: hero-scale drop -> close framings always keep context (cushion / pedestal edge, a hand, a face or the hall soft behind);
// every survival test ends on a held CU of the intact, glinting drop; mechanism stays in the throne room.
import {
  key,
  w,
  type Take,
  type Kick,
  type Whip,
  type Flash,
  type Props,
} from '../../engine/camera/takes_api';
import { SHOT_REAL as R } from './timeline';
import { D, HR } from './props';
import {
  RC_PROPS,
  RC_ANCHORS as A,
} from '../../engine/kits/royalcourt/anchors';
import { RC_EXT_PROPS } from '../../engine/kits/royalcourt/exterior';
import type { V3 } from '../../engine/core/clock';
const off = (p: V3, d: V3): V3 => [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
const sm = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const LEN = 0.2; // hero drop: head -> tail tip (m)
const DROP = (p: V3): [V3, V3] => [
  off(p, [LEN * 0.38, 0.004, 0]),
  [LEN * 0.6, 0.035, 0.035],
]; // whole hero drop box (resting)
const SECL = 0.0065 * 5 * 8.5; // section length (s = 5)
export const PROPS: Props = {
  ...RC_PROPS,
  hookDrop: DROP(D.hook),
  hookAll: [off(D.hook, [0.06, -0.03, 0.03]), [0.16, 0.1, 0.08]],
  tad: [
    [-0.02, 0.73, -6.2],
    [0.2, 0.08, 0.09],
  ],
  cushDrop: [off(D.cushionDrop, [0.06, -0.01, 0]), [0.2, 0.06, 0.12]], // drop + the cushion edge
  cushHead: [off(D.cushionDrop, [0.0, 0, 0]), [0.07, 0.04, 0.05]],
  headGrape: [off(D.cushionDrop, [-0.035, 0.0, 0]), [0.08, 0.04, 0.05]],
  tailTip: [off(D.cushionDrop, [0.12, 0.0, 0.01]), [0.1, 0.04, 0.05]],
  rodArea: [
    [40.1, 0.75, 0.3],
    [0.6, 0.35, 0.3],
  ],
  dripZone: [
    [40.55, 0.47, 0.35],
    [0.09, 0.12, 0.09],
  ],
  uwDrop: (f: number) => {
    const u = f / 30 - 10.7,
      y = 0.54 - 0.28 * sm(0, 0.75, u) - 0.04 * sm(0.75, 1.4, u);
    return [
      [D.uw[0], y + 0.02, D.uw[2] - 0.04],
      [0.04, 0.06, 0.04],
    ];
  },
  court: [
    [-0.6, 1.0, -6.6],
    [1.9, 0.9, 1.2],
  ],
  dukeFg: [D.dukeFg, 0.06],
  pedTop: [
    [0, 0.7, -6.2],
    [0.25, 0.08, 0.25],
  ],
  pedDrop: DROP(D.pedDrop),
  swingZone: [off(D.pedDrop, [-0.1, 0.09, 0]), [0.24, 0.11, 0.08]],
  anvilTopW: [off(D.anvilDrop, [0.04, 0, 0]), [0.18, 0.06, 0.12]],
  anvilSide: [
    [A.anvil[0], 0.4, A.anvil[2]],
    [0.34, 0.24, 0.2],
  ],
  floorDrop: [
    [A.anvil[0] + 0.42, HR + 0.02, A.anvil[2] + 0.25],
    [0.14, 0.05, 0.1],
  ],
  captArea: [
    [0.72, 0.85, -5.35],
    [0.6, 0.32, 0.2],
  ],
  yard: [
    [0.5, 0.05, -5.8],
    [0.45, 0.05, 0.25],
  ],
  lane: [off(D.pedDrop, [-0.15, 0.03, 0.12]), [0.3, 0.06, 0.12]],
  headGrape2: [off(D.pedDrop, [-0.02, 0.0, 0]), [0.1, 0.04, 0.05]],
  dangle: [[0.03, 1.0, -5.0], 0.12],
  snapDrop: [off(D.snapDrop, [0, 0.07, 0]), [0.05, 0.14, 0.05]],
  snapHead: [D.snapDrop, [0.05, 0.06, 0.05]],
  palm: [
    [0.03, 0.76, -5.4],
    [0.1, 0.07, 0.08],
  ],
  burst: [off(D.snapDrop, [-0.06, 0.06, 0]), [0.2, 0.2, 0.1]],
  uwFall: [
    [D.uw[0] + 0.05, 0.52, D.uw[2] + 0.05],
    [0.08, 0.12, 0.04],
  ],
  uwCut: [
    [D.uw[0] + 0.08, 0.42, D.uw[2] + 0.05],
    [0.16, 0.06, 0.02],
  ],
  uwRim: [
    [D.uw[0] - 0.01, 0.41, D.uw[2] + 0.05],
    [0.05, 0.04, 0.01],
  ],
  secPed: [off(D.secPed, [SECL * 0.35, 0.01, 0]), [SECL * 0.6, 0.07, 0.04]],
  secCore: [off(D.secPed, [0.03, 0.01, 0]), [0.08, 0.05, 0.03]],
  secHead: [off(D.secPed, [0.01, 0.06, 0]), [0.08, 0.1, 0.03]],
  secHold: [off(D.secHold, [SECL * 0.4, 0.03, 0]), [SECL * 0.65, 0.12, 0.04]],
  secRaceP: [off(D.secPed, [0.14, 0.13, 0]), [0.19, 0.05, 0.03]],
  secHoldHead: [off(D.secHold, [0.03, 0.03, 0]), [0.08, 0.07, 0.03]],
  secRace: [off(D.secHold, [0.15, 0.06, 0]), [0.28, 0.12, 0.04]],
  pin: [off(D.bladder, [0, 0.86, 0.15]), [0.12, 0.15, 0.18]],
  bladderC: [off(D.bladder, [0, 0.86, 0]), 0.25],
  endDrop: DROP(D.endDrop),
  handover: [
    [0.2, 0.77, -5.45],
    [0.12, 0.07, 0.08],
  ],
  ...RC_EXT_PROPS,
};
export const TAKES: Take[] = [
  {
    name: 'hook',
    fill: false,
    why: 'f0: the drop on rupert\'s gloved palm + the king\'s face behind, rack to the king, pull to the two-shot on "glass", push on "hammer"',
    keys: [
      key(R.hook, ['head:king', 'prop:hookDrop'], 'CU', {
        az: 22,
        el: -4,
        zoom: 1.3,
        sy: 0.1,
        creep: 1.5,
        ecu: true,
      }),
      key(w('glass'), ['head:king', 'head:rupert', 'prop:hookDrop'], 'CU', {
        move: 'pull',
        az: 10,
        el: -10,
        zoom: 1.15,
        dur: 1.0,
        ecu: true,
      }),
      key(w('hammer'), ['head:king', 'head:rupert', 'prop:hookDrop'], 'CU', {
        move: 'arc',
        az: 24,
        el: -6,
        zoom: 1.15,
        dur: 0.9,
        ecu: true,
      }),
    ],
  },
  {
    name: 'tadpole',
    fill: false,
    why: 'CU from above 45 deg on the tadpole in the Delft bowl (bowl rim + table in frame), creep push',
    keys: [
      key(R.tadpole, 'prop:tad', 'CU', { az: 0, el: 4, zoom: 2.1, creep: 2.5 }),
    ],
  },
  {
    name: 'anatomy',
    fill: false,
    why: 'graphic match: the drop on the cushion (cushion edge + hall soft), arc to the head, grape, truck along the tail to the hair',
    keys: [
      key(R.anatomy, 'prop:cushDrop', 'CU', {
        az: 0,
        el: 24,
        zoom: 1.35,
        creep: 1.5,
      }),
      key(w('head'), 'prop:cushHead', 'CU', {
        move: 'arc',
        az: 30,
        el: 24,
        zoom: 1.35,
        dur: 1.0,
      }),
      key(w('grape'), 'prop:headGrape', 'CU', {
        az: 22,
        el: 24,
        zoom: 1.35,
        dur: 0.9,
      }),
      key(w('hair'), 'prop:tailTip', 'CU', {
        az: 6,
        el: 24,
        zoom: 1.35,
        dur: 1.2,
      }),
    ],
  },
  {
    name: 'drip',
    fill: false,
    why: 'MS rupert at the furnace with the glowing rod, tilt down following the drip on "dripping"',
    keys: [
      key(R.drip, ['rupert', 'prop:rodArea'], 'MS', {
        az: -25,
        el: 2,
        fov: 70,
      }),
      key(w('dripping'), 'prop:dripZone', 'CU', {
        move: 'tilt',
        az: -18,
        el: 6,
        dur: 0.7,
      }),
    ],
  },
  {
    name: 'plunge',
    fill: false,
    enter: { kind: 'through' },
    why: 'through the water surface: follow the sinking, cooling drop, arrive on "water"',
    keys: [
      key(R.plunge, 'prop:uwDrop', 'MCU', {
        shot: 'pov',
        from: 'pos:60.02,0.36,0.26',
        fov: 72,
      }),
      key(w('water'), 'prop:uwDrop', 'CU', {
        shot: 'pov',
        from: 'pos:60.02,0.36,0.26',
        fov: 62,
      }),
    ],
  },
  {
    name: 'palace',
    fill: false,
    why: 'exterior establishing: crane down over Whitehall at golden hour, courtiers chatting in the foreground',
    keys: [
      key(R.palace, 'pos:-120,8,-12,5', 'WS', {
        shot: 'pov',
        from: 'pos:-118.5,15,22',
        fov: 50,
        creep: 0,
      }),
      key(12.95, 'pos:-120,4.2,-12,2.3', 'MS', {
        move: 'crane',
        az: 3,
        el: -6,
        fov: 56,
        dur: 1.3,
      }),
    ],
  },
  {
    name: 'court',
    fill: false,
    why: 'cut inside: rupert holding the drop up, the gigglers behind their fans, push to MS on "mind"',
    keys: [
      key(R.court, ['rupert', 'courtierB', 'courtierD'], 'FS', {
        az: 6,
        el: 2,
      }),
      key(w('mind'), ['rupert', 'courtierB', 'courtierD'], 'MS', {
        move: 'push',
        az: 6,
        el: -2,
        dur: 0.5,
      }),
    ],
  },
  {
    name: 'duke',
    fill: false,
    why: 'short whip-pan left: duke MS with rupert\'s palm + drop large in the right foreground, push to MCU on "fool"',
    keys: [
      key(R.duke, ['duke', 'prop:dukeFg'], 'MS', { az: 16, el: -2 }),
      key(w('fool'), ['duke', 'prop:dukeFg'], 'MCU', {
        move: 'push',
        az: 16,
        el: -2,
        dur: 0.9,
      }),
    ],
  },
  {
    name: 'swing',
    fill: false,
    why: 'MS king hammer raised + pedestal, tilt down with the swing to the drop on the impact, HOLD the intact drop, pull to MCU king on "off"',
    keys: [key(R.swing, ['king', 'prop:pedDrop'], 'MS', { az: 55, el: -16 })],
  },
  {
    name: 'swingHit',
    fill: false,
    why: 'cut to the macro: the hammer comes down, bounces off in slow motion, the drop sits intact',
    keys: [
      key(R.swingHit, 'prop:swingZone', 'CU', {
        az: 2,
        el: 4,
        sy: -0.2,
        zoom: 1.5,
        creep: 1.5,
      }),
      key(18.95, 'prop:pedDrop', 'CU', {
        move: 'push',
        az: 6,
        el: 3,
        dur: 0.6,
        sy: -0.2,
        zoom: 1.5,
      }),
    ],
  },
  {
    name: 'swingKing',
    fill: false,
    why: 'cut to the low MCU of the startled king shaking his stung hand',
    keys: [key(R.swingKing, 'king', 'MCU', { az: 30, el: -12, creep: 3 })],
  },
  {
    name: 'anvil',
    fill: false,
    why: 'tilt down onto the drop on the anvil on "anvil", pull back + up to the duke with the sledge and the roaring court on "hammer"',
    keys: [
      key(R.anvil, ['duke', 'prop:anvil'], 'MS', { az: 14, el: 4 }),
      key(w('anvil'), 'prop:anvilTopW', 'CU', {
        move: 'tilt',
        az: 14,
        el: 14,
        dur: 0.8,
      }),
      key(
        w('hammer', { after: 21 }),
        ['duke', 'courtierB', 'courtierC'],
        'MS',
        { move: 'pull', az: 10, el: -14, dur: 0.9 }
      ),
    ],
  },
  {
    name: 'cracks',
    fill: false,
    enter: { kind: 'whip', dir: 'D', dur: 0.2 },
    why: 'whip-tilt down with the sledge: the anvil, kick push on "cracks", then down to the drop lying intact on the floor',
    keys: [
      key(R.cracks, 'prop:anvilSide', 'CU', { az: 28, el: 6 }),
      key(w('cracks'), 'prop:anvilSide', 'CU', {
        move: 'snap',
        az: 28,
        el: 6,
        zoom: 1.15,
        dur: 0.45,
      }),
      key(22.98, 'prop:floorDrop', 'CU', {
        move: 'tilt',
        az: 20,
        el: 22,
        dur: 0.4,
      }),
    ],
  },
  {
    name: 'pistol',
    fill: false,
    why: 'MCU captain drawing the flintlock, pull back + arc to the side-profile WS: captain R, drop L, yard-rod between on "three"',
    keys: [
      key(R.pistol, 'prop:captArea', 'MCU', { az: -10, el: -10 }),
      key(w('three'), ['captain', 'prop:pedDrop', 'prop:yard'], 'MS', {
        move: 'arc',
        az: -62,
        el: 8,
        dur: 1.2,
      }),
    ],
  },
  {
    name: 'bullet',
    fill: false,
    enter: { kind: 'through' },
    why: 'through the smoke: slow macro lane with the ball coming in, the hit on "bullet", hold the intact head + grape',
    keys: [
      key(R.bullet, 'prop:lane', 'CU', {
        az: 4,
        el: 10,
        creep: 2,
        sy: -0.28,
        zoom: 1.7,
      }),
      key(w('bullet'), 'prop:pedDrop', 'CU', {
        move: 'push',
        az: 6,
        el: 10,
        dur: 0.5,
        sy: -0.28,
        zoom: 1.7,
      }),
      key(w('scratch'), 'prop:headGrape2', 'CU', {
        move: 'push',
        az: 10,
        el: 10,
        dur: 0.9,
        sy: -0.28,
        zoom: 1.7,
      }),
      key(w('grape', 2), 'prop:headGrape2', 'CU', {
        move: 'push',
        az: 12,
        el: 10,
        dur: 0.6,
        sy: -0.28,
        zoom: 1.7,
      }),
    ],
  },
  {
    name: 'red',
    fill: false,
    why: 'MCU duke, push to CU on "face", pull back with the snatch: the drop held up by its tail beside his red face on "tail"',
    keys: [
      key(R.red, 'duke', 'MCU', { az: 14, el: -2 }),
      key(w('face'), 'head:duke', 'CU', {
        move: 'push',
        az: 14,
        el: -2,
        dur: 0.7,
        ecu: true,
      }),
      key(w('tail', { after: 33 }), ['head:duke', 'prop:dangle'], 'MCU', {
        move: 'pull',
        az: 14,
        el: -2,
        dur: 0.9,
      }),
    ],
  },
  {
    name: 'snap',
    fill: false,
    why: 'HARD CUT: locked on the duke raised hand + the hanging drop beside his red face; push in on the burst around his fingers',
    keys: [
      key(R.snap, ['head:duke', 'prop:snapDrop'], 'CU', {
        az: 8,
        el: 0,
        creep: 0,
        ecu: true,
      }),
      key(35.4, 'prop:burst', 'CU', { move: 'push', az: 8, el: 0, dur: 0.9 }),
    ],
  },
  {
    name: 'snapPalm',
    fill: false,
    why: 'hard cut: insert of his open palm holding a little heap of glitter',
    keys: [key(R.snapPalm, 'prop:palm', 'CU', { az: 10, el: 30, creep: 2 })],
  },
  {
    name: 'snapFace',
    fill: false,
    why: 'hard cut: his pale-shock face',
    keys: [key(R.snapFace, 'head:duke', 'CU', { az: 10, el: -2, creep: 3 })],
  },
  {
    name: 'shell',
    fill: false,
    why: 'follow the hot drop down into the water, arc to the side as it is sliced on "outside", push to the blue rim on "shell"',
    keys: [
      key(R.shell, 'prop:uwCut', 'CU', { az: 34, el: 2 }),
      key(w('outside'), 'prop:uwCut', 'CU', {
        move: 'arc',
        az: 0,
        el: 0,
        dur: 1.0,
      }),
      key(w('shell'), 'prop:uwRim', 'CU', {
        move: 'push',
        az: 0,
        el: 0,
        dur: 1.0,
      }),
    ],
  },
  {
    name: 'squeeze',
    fill: false,
    why: 'in the throne room: the half-section on the pedestal, locked creep; slow arc on "side"',
    keys: [
      key(R.squeeze, 'prop:secCore', 'CU', {
        az: 0,
        el: 10,
        creep: 1.2,
        sy: -0.28,
        zoom: 1.7,
      }),
      key(w('side'), 'prop:secCore', 'CU', {
        move: 'arc',
        az: 16,
        el: 10,
        dur: 1.2,
        sy: -0.28,
        zoom: 1.7,
      }),
    ],
  },
  {
    name: 'hithead',
    fill: false,
    why: 'side view on the pedestal, kick push on "head" (the hit), creep to "back"',
    keys: [
      key(R.hithead, 'prop:secPed', 'CU', {
        az: 8,
        el: 10,
        sy: -0.28,
        zoom: 1.7,
      }),
      key(w('head', { after: 46 }), 'prop:secHead', 'CU', {
        move: 'snap',
        az: 8,
        el: 10,
        dur: 0.45,
        sy: -0.28,
        zoom: 1.7,
      }),
      key(w('back'), 'prop:secHead', 'MCU', {
        move: 'push',
        az: 6,
        el: 10,
        dur: 1.0,
        sy: -0.28,
        zoom: 1.7,
      }),
    ],
  },
  {
    name: 'crack',
    fill: false,
    why: 'locked square-on view of the section on the pedestal: the crack races the lead ball in the lane above; burst on "once"',
    keys: [
      key(R.crack, 'prop:secRaceP', 'CU', {
        shot: 'pov',
        from: 'pos:0.07,0.8,-5.3',
        fov: 36,
        creep: 1.5,
      }),
    ],
  },
  {
    name: 'balloon',
    fill: false,
    why: 'graphic match; MS duke + jester at the window bay, bladder big, push to the pin on "pin", pull back on "gone"',
    keys: [
      key(R.balloon, ['duke', 'prop:bladderC', 'jester'], 'MS', {
        az: -90,
        el: -4,
        zoom: 1.12,
      }),
      key(w('pin'), 'prop:pin', 'CU', {
        move: 'push',
        az: -84,
        el: 2,
        dur: 0.4,
      }),
      key(w('gone'), ['duke', 'prop:bladderC', 'jester'], 'MS', {
        move: 'pull',
        az: -88,
        el: -4,
        zoom: 1.12,
        dur: 0.6,
      }),
    ],
  },
  {
    name: 'dayon',
    fill: false,
    why: 'days later: MS ambassador laughing, arc to the king offering drop + hammer on "king"',
    keys: [
      key(R.dayon, 'ambassador', 'MS', { az: 12, el: -2 }),
      key(w('king', { after: 60 }), ['king', 'ambassador'], 'MS', {
        move: 'arc',
        az: -12,
        el: -6,
        dur: 0.9,
      }),
    ],
  },
  {
    name: 'handover',
    fill: false,
    why: 'insert: the king holds out the drop + hammer to the ambassador, close on the hand',
    keys: [
      key(R.handover, 'prop:handover', 'CU', { az: -25, el: 4, creep: 2.5 }),
    ],
  },
  {
    name: 'dayonEnd',
    fill: false,
    why: 'back on the king, push to the palm + face (mirror of f0) on "hammer"',
    keys: [
      key(R.dayonEnd, ['king', 'ambassador'], 'MCU', { az: -20, el: -6 }),
      key(w('hammer', { after: 62.9 }), ['head:king', 'prop:endDrop'], 'CU', {
        move: 'push',
        az: 22,
        el: -4,
        zoom: 1.3,
        sy: 0.1,
        dur: 1.2,
        ecu: true,
      }),
    ],
  },
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
