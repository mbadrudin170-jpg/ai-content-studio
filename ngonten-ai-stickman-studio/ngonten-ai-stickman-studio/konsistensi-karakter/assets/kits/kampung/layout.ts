// KIT kampung: world layout (metres, y up). The warung faces +z (the road). Camera az 0 = looking from the road at the warung.
export type V3 = [number, number, number];
export const WARUNG = {x0: -3.6, x1: 3.6, back: -2.2, front: 1.9, roofBack: 3.05, roofFront: 2.55};
export const COUNTER = {x0: -2.3, x1: 0.9, z0: -0.75, z1: -0.2, h: 0.95};
export const BENCH = {x0: -2.75, x1: -0.55, z: 0.95, h: 0.45, d: 0.34};
export const CART = {x: 2.35, z: 0.85, w: 1.25, d: 0.58, h: 0.88};          // gerobak gorengan (centre, size)
export const STOVE = {x: 1.42, z: 0.92, y: 0.86};                          // burner centre on the cart's side shelf (top)
export const KNOB: V3 = [1.42, 0.79, 1.2];                                 // gas knob on the stove front
export const TUBE: V3 = [1.42, 0, 1.25];                                   // LPG 3 kg tube under the shelf
export const CLOCK: V3 = [0.15, 2.12, -2.12];                              // wall clock centre (face +z)
export const CLOCK_R = 0.3;
export const POSTER: V3 = [2.5, 1.62, -2.13];
export const JAR: V3 = [0.42, 0.95, -0.45];                               // toples UDARA on the counter (base centre)
export const LEGEND: V3 = [0.02, 0.95, -0.42];
export const KERIPIK: V3 = [0.76, 0.95, -0.42];
export const CANDLE: V3 = [-0.38, 0.95, -0.42];
export const ROAD = {z0: 3.2, z1: 10.2, mid: 6.7};
export const LANE_NEAR = 4.9, LANE_FAR = 8.5;
/** seats on the bench (people sit with p = floor point under the hip) */
export const SEAT = {joko: [-2.25, 0, 1.14] as V3, darto: [-1.2, 0, 1.14] as V3};
export const SPOT = {ujang: [-3.05, 0, 1.0] as V3, sri: [-1.55, 0, -1.3] as V3, rani: [0.95, 0, 1.75] as V3, raniKnob: [0.92, 0, 1.5] as V3, raniJar: [-0.7, 0, 2.6] as V3};
type Box = [number, number, number, number, number, number, string];
/** checker solids: [x0, x1, y0, y1, z0, z1, name] */
export function kampungSolids(): Box[] {
  const W = WARUNG, C = COUNTER, B = BENCH, K = CART;
  return [
    [W.x0, W.x1, 0, 3.1, W.back - 0.25, W.back, 'warung back wall'],
    [W.x0 - 0.12, W.x0, 0, 2.9, W.back, -0.2, 'warung left wall'], [W.x1, W.x1 + 0.12, 0, 2.9, W.back, -0.2, 'warung right wall'],
    [W.x0, W.x1 + 0.3, 2.5, 3.15, W.back, W.front + 0.35, 'zinc roof'],
    [C.x0, C.x1, 0, C.h, C.z0, C.z1, 'counter'],
    [B.x0, B.x1, 0, B.h, B.z - B.d / 2, B.z + B.d / 2, 'bench'],
    [K.x - K.w / 2 - 0.45, K.x + K.w / 2, 0, 1.3, K.z - K.d / 2, K.z + K.d / 2 + 0.1, 'gerobak'],
    [-3.45, -3.3, 0, 2.6, 1.72, 1.88, 'post L'], [3.3, 3.45, 0, 2.6, 1.72, 1.88, 'post R'],
    [-9, 9, 0, 4.5, 12.2, 16, 'houses across the road'],
  ];
}

/** rider hip point on a motorbike pose (world); the motor faces +x rotated by ry */
export const seatOfMotor = (p: V3, ry: number): V3 => { const lx = -0.3; return [p[0] + lx * Math.cos(ry), 0.36, p[2] - lx * Math.sin(ry)]; };
