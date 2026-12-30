// GLASSDROP solids (builder): hall columns, pedestal, anvil block, walls; glassworks walls. Waivers need a written reason.
import { RC_ANCHORS as A } from '../../engine/kits/royalcourt/anchors';
type Box = [number, number, number, number, number, number, string];
const cols: Box[] = [-3.6, 3.6].flatMap((x) =>
  [-9, -5.4, -1.8, 1.8, 5.4].map((z): Box => [
    x - 0.3,
    x + 0.3,
    0,
    5.2,
    z - 0.3,
    z + 0.3,
    `column ${x},${z}`,
  ])
);
export const SOLIDS: Box[] = [
  ...cols,
  [-0.12, 0.12, 0, 0.6, -6.32, -6.08, 'pedestal'],
  [
    A.anvil[0] - 0.2,
    A.anvil[0] + 0.2,
    0,
    0.28,
    A.anvil[2] - 0.2,
    A.anvil[2] + 0.2,
    'anvil block',
  ],
  [-6.3, -6, 0, 6.4, -14.4, 8, 'left wall'],
  [6, 6.3, 0, 6.4, -14.4, 8, 'right wall'],
  [-6, 6, 6.25, 7, -14.4, 8, 'ceiling'],
  [36, 44, 0, 4, 3.3, 3.6, 'gw front wall'],
  [36, 44, 3.35, 3.7, -3, 3.4, 'gw roof'],
  [36.6, 36.9, 0, 4, -3, 3.4, 'gw wall L'],
  [43.1, 43.4, 0, 4, -3, 3.4, 'gw wall R'],
  [36, 44, 0, 4, -2.8, -2.55, 'gw back wall'],
];
export const LOGIC_SOLIDS: Box[] = [
  [-0.2, 0.2, 0, 0.6, -6.4, -6.0, 'pedestal'],
];
export const GATE_WAIVERS: { key: string; kind: string; why: string }[] = [];
