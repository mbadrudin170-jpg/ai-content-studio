// TWO BOMBS geometry shared by takes / set: the map table, the bomber + parachute flight paths, map states per take.
import type { V3 } from '../../engine/core/clock';
import type { MapState } from '../../engine/kits/japan45/map';
export const MAPT: V3 = [-300, 0.9, 0];
export const mapAt = (x: number, z: number): V3 => [
  MAPT[0] + x,
  MAPT[1],
  MAPT[2] + z,
];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a: number, b: number, x: number) => {
  const t = cl((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** the B-29 over Hiroshima: flies +x at 62 m/s, 230 m up, 75 m north of his street (z = -106) */
export const planePt = (t: number): V3 => [-150 + 62 * (t - 17.8), 230, -106];
export const CHUTE_T = 18.52; // v5 re-keyed to the corrected word timings
/** parachute k (0/1): released at CHUTE_T from the plane, falls fast then floats once open (~19.25), drifts east */
export const chutePt = (t: number, k = 0): V3 => {
  const u = Math.max(0, t - CHUTE_T - k * 0.12),
    p0 = planePt(CHUTE_T + k * 0.12);
  const fall =
    u < 0.55 ? 0.5 * 18 * u * u : 0.5 * 18 * 0.3025 + (u - 0.55) * 3.5;
  return [
    p0[0] + 40 * Math.min(u, 0.5) + 7 * Math.max(0, u - 0.5) + k * 9,
    p0[1] - 3 - fall,
    p0[2] + k * 6,
  ];
};
export const chuteOpen = (t: number, k = 0) =>
  sm(CHUTE_T + 0.4 + k * 0.12, CHUTE_T + 0.85 + k * 0.12, t);

/** map state per map take, from the real time */
export function mapState(take: string, t: number): MapState {
  switch (take) {
    case 'map1':
      return {
        kind: 'japan',
        line: 1,
        lineFrom: 'hiro',
        cloudH: 1,
        cloudN: sm(3.37, 3.61, t),
        train: false,
      };
    case 'sent':
      return {
        kind: 'japan',
        line: sm(7.46, 8.46, t),
        lineFrom: 'naga',
        train: true,
        label: '3 MONTHS',
        labelK: sm(8.96, 9.18, t) * (1 - sm(9.3, 9.4, t)),
      };
    case 'home':
      return {
        kind: 'japan',
        line: sm(34.04, 34.72, t),
        lineFrom: 'hiro',
        train: true,
        cloudH: 1,
      };
    case 'km':
      return {
        kind: 'hiro',
        ring: sm(21.71, 22.31, t),
        walk: sm(23.6, 24.6, t),
        walkLabel: sm(23.75, 24.0, t),
        dotK: 0.6 + 0.4 * sm(21.66, 21.86, t),
      };
    case 'km2':
      return {
        kind: 'naga',
        ring: sm(48.92, 49.42, t),
        walk: 0,
        walkLabel: 0,
        dotK: 1,
        labelFade: 1 - sm(49.58, 49.7, t),
      };
  }
  return { kind: 'japan' };
}
