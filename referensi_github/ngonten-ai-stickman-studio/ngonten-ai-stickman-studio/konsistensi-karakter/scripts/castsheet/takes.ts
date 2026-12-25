// CASTSHEET camera: locked off, full figure, slightly above the hip; the same for every character (heights compare).
import { CAST } from './cast';
import {
  K,
  type Take,
  type Kick,
  type Whip,
  type Flash,
  type Props,
} from '../../engine/camera/takes_api';
export const PROPS: Props = {};
export const TAKES: Take[] = [
  {
    name: 'sheet',
    why: 'locked-off full figure for the model sheet',
    keys: [K(0, CAST[0], 'WS', 0, 3, 34, { creep: 0 })],
  },
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
