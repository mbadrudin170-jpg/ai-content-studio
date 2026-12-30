// TWO BOMBS set (builder): the japan45 world per take + every time-driven story element (maps, calendar flip, the bomber,
// parachutes, the flash, the cloud + blast wave, debris, fire, ringing ear, the window going white). Pure functions of the frame.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { shotAt } from '../../engine/core/clock';
import { charPts, camAt } from '../../engine/camera/camera';
import { LAYER_FX } from '../../engine/look/post';
import {
  house,
  cityMats,
  buildHiro,
  buildShipyard,
  StreetClock,
  HIRO,
  Office,
  OFFICE,
  Harbour,
  Lodge,
  Train,
  WindowFrame,
  Station,
  Coast,
  OldRoom,
  B29,
  Parachute,
  SkyClouds,
  MushroomCloud,
  Debris,
  FlashSprite,
  MapTable,
  cached,
  softTex,
  paperTex,
} from '../../engine/kits/japan45';
import { Fire, Smoke } from '../../engine/kits/stormtown/fx';
import {
  hash,
  Builder,
  G,
  RNG,
  toon,
  withColor,
} from '../../engine/kits/stormtown/ink';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {
  MAPT,
  mapState,
  mapAt,
  planePt,
  chutePt,
  chuteOpen,
  CHUTE_T,
} from './geo';
import {
  beatAt,
  T0,
  T1,
  JUNC,
  CLOCK_P,
  HEARS,
  TRAIN,
  STATION_TRAIN,
  PASSENGERS,
  PASS,
  cl,
  sm,
  type Stage,
} from './stage';
import { paintInjuries } from './cast';
export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: 'twobombs/voice.wav',
  bed: null,
};
export const useSetData = () => null;
type V3 = [number, number, number];
type Props = {
  d: any;
  f: number;
  st: Stage;
  cam: THREE.Vector3;
  vel: (THREE.Vector3 | null)[];
  tod: Tod;
};

function pt(
  st: Stage,
  who: string,
  f: number,
  cam: THREE.Vector3,
  vel: (THREE.Vector3 | null)[],
  k: 'handR' | 'handL' | 'head'
): V3 | null {
  const i = st.people.findIndex((p) => p.who === who);
  if (i < 0) return null;
  const q = (charPts(st.people[i], f, cam, vel[i]) as any)[k] as THREE.Vector3;
  return [q.x, q.y, q.z];
}
// ---------------------------------------------------------------- static world pieces (built once, cloned per mount)
const Hiro: React.FC = () => {
  const g = useMemo(() => cached('hiro', () => buildHiro(cityMats())), []);
  return <primitive object={g} />;
};
const Yard: React.FC<{ p: V3; ry?: number }> = ({ p, ry = 0 }) => {
  const g = useMemo(
    () => cached('yard', () => buildShipyard(cityMats(), 1)),
    []
  );
  return <primitive object={g} position={p} rotation={[0, ry, 0]} />;
};
const HYPO: V3 = HIRO.hypo,
  NAGA_HYPO: V3 = [528, -6, -345];
/** v3: the blast wave as a readable, opaque dust wall: billowing tan puffs rolling along +x down the cross street. front = x of the
 *  leading edge; puffs fill [front - len, front] x [z0, z1], height grows toward the back. Toon, deterministic, never past `stop`. */
/** v5: the dust wall as SOFT billowing sprites (soft-edged, semi-transparent, grey-brown) - no solid balloon spheres */
/** v6: the flash-2 view - the office stands on a bluff over the harbour: a slope of tiled roofs falling to the water right below the
 *  window, cargo ships in the bay, and Urakami Cathedral (red brick, twin domed towers) on the hill to the right of the cloud */
function buildNagaView() {
  const b = new Builder(),
    m = cityMats(),
    r = RNG(91);
  const yAt = (z: number) =>
    -0.5 +
    (z + 20) *
      0.1; /* v15: the slope stays ABOVE the sea (top -5.9); before it sank under it and roofs stood in the bay */
  b.box(
    m.earth,
    [515, -4.2, -50],
    [260, 1.4, 66],
    [-0.0997, 0, 0],
    '#7a6c54'
  ); /* v17: the slope runs on under the water = a real shoreline (no slab front) */ // the slope below the office

  /* v16: break the straight tray edge - timber piers, moored boats and a line of shore trees along the quay */
  for (let x = 430; x < 605; x += 14 + r() * 10) {
    b.box(m.flat, [x, -5.75, -84], [2.2, 0.35, 14], undefined, '#5a4636');
    for (const s2 of [-1, 1])
      if (r() < 0.7)
        b.box(
          m.flat,
          [x + s2 * 3.2, -5.6, -82 - r() * 8],
          [2.2, 1.0, 6],
          [0, (r() - 0.5) * 0.3, 0],
          r() < 0.5 ? '#3a3a44' : '#7a4a30'
        );
  }
  for (let x = 432; x < 600; x += 5 + r() * 6)
    b.sph(
      m.flat,
      [x, -3.5, -70 + r() * 2],
      [3.6, 3.0, 3.6],
      r() < 0.5 ? '#4a7a44' : '#5e8a4a'
    ); // quay at the foot of the slope
  /* v18: the slope town on a street grid - rows every 7 m, one house per 6.4 m lot, all upright and the same way round (no heaps, no overlaps) */
  for (let row = 0; row < 7; row++) {
    const z = -22 - row * 7;
    if (row === 3) continue;
    for (let x = 440; x < 592; x += 6.4) {
      const q = r(),
        w = 4.4 + r() * 1.2,
        d = 4.6 + r() * 0.8;
      if (q < 0.08) {
        const s2 = 1.8 + r() * 1.2;
        b.sph(
          m.flat,
          [x, yAt(z) + s2 * 0.5, z - 2],
          [s2 * 1.4, s2, s2 * 1.4],
          r() < 0.5 ? '#4a7a44' : '#5e8a4a'
        );
        continue;
      }
      if (q < 0.14) continue;
      b.push([x + w / 2, yAt(z) - 0.5, z], Math.PI / 2);
      house(b, m, r, d, w, 0, { two: r() < 0.25 });
      b.pop();
    }
  }
  /* v18: the shipyard slipway is tied to the shore - a sloped concrete causeway runs from the quay up to it (the ship no longer sits on a lone slab mid-bay) */
  b.box(m.flat, [486, -6.65, -100], [12, 8, 51], [0.117, 0, 0], '#6f6a64');
  for (const sx of [-5.4, 5.4])
    b.box(
      m.flat,
      [486 + sx, -2.45, -100],
      [0.5, 0.5, 51],
      [0.117, 0, 0],
      '#4a4440'
    );
  /* v18: irregular shoreline - low land points pushing into the bay between the piers */
  for (const [x, w, dz] of [
    [438, 34, 9],
    [470, 22, 14],
    [497, 30, 6],
    [528, 18, 12],
    [556, 36, 8],
    [590, 24, 15],
  ] as [number, number, number][])
    b.add(
      HILL_G,
      m.earth,
      [x, -7.0, -73 - dz * 0.5],
      [w, 2.6, dz + 8],
      undefined,
      '#7a6c54'
    );
  // cargo ships at anchor in the bay
  for (const [x, z, ry] of [
    [470, -175, 0.2],
    [540, -200, -0.3],
    [505, -240, 0.1],
    [585, -165, 0.5],
  ] as [number, number, number][]) {
    b.push([x, -6, z], ry, 1.3);
    b.box(m.flat, [0, 1.4, 0], [24, 3.2, 6], undefined, '#3a3a44');
    b.box(
      m.flat,
      [0, 3.1, 0],
      [24.2, 0.4, 6.2],
      undefined,
      '#5a4636'
    ); /* v15: dark timber deck (read as a pink slab from above) */
    b.add(
      G.prism,
      m.flat,
      [12.5, 1.6, 0],
      [6, 6.2, 3.4],
      [0, 0, -Math.PI / 2],
      '#3a3a44'
    );
    b.box(m.flat, [-6, 5, 0], [5, 3.6, 4.6], undefined, '#e8e4dc');
    b.cyl(m.flat, [-2.5, 6.5, 0], 0.8, 4, '#2a2a30');
    for (const mx of [6, -11])
      b.tube(m.flat, [mx, 3, 0], [mx, 12, 0], 0.18, '#5a4a3a');
    b.pop();
  }
  // Urakami Cathedral on its hill (right of the cloud)
  b.add(G.sphLo, m.hill, [556, -22, -290], [120, 84, 90], undefined, '#8aa870');
  /* v7: Urakami Cathedral as a recognisable church: red-brick nave with a dark pitched roof, the twin-tower FRONT facing the
     office (towers with white string courses, octagonal belfries, green domes + crosses), gable + rose window between them */
  b.push(
    [552, 17.5, -290],
    0.3,
    1.15
  ); /* v16: sane scale - about 3-4 houses tall (was 2.4 = 15x a house) */
  const brick = '#b4583e',
    trim = '#efe6d4',
    roof = '#3e3a44',
    dome = '#6e9a84';
  b.box(m.flat, [0, 4.5, -6], [10, 9, 22], undefined, brick);
  b.add(G.prism, m.flat, [0, 9, -6], [10.6, 4.2, 22.4], [0, 0, 0], roof); // nave + roof
  b.box(m.flat, [0, 4.5, 5.6], [8.6, 9, 1.4], undefined, brick);
  b.add(G.prism, m.flat, [0, 9, 5.6], [8.6, 3.6, 1.4], [0, 0, 0], brick); // front gable wall
  b.cyl(m.flat, [0, 9.6, 6.35], 1.5, 0.15, trim, 'cyl24', [Math.PI / 2, 0, 0]);
  b.cyl(m.flat, [0, 9.6, 6.42], 1.1, 0.15, '#3a3050', 'cyl24', [
    Math.PI / 2,
    0,
    0,
  ]); // rose window
  b.box(m.flat, [0, 2.6, 6.35], [2.4, 5.2, 0.2], undefined, '#2a2430');
  b.add(G.prism, m.flat, [0, 5.2, 6.35], [2.4, 1.0, 0.2], [0, 0, 0], '#2a2430'); // door
  b.box(m.flat, [0, 13.2, 5.6], [0.35, 2.4, 0.35], undefined, trim);
  b.box(m.flat, [0, 13.6, 5.6], [1.3, 0.35, 0.35], undefined, trim); // gable cross
  for (const sx of [-5.6, 5.6]) {
    b.box(m.flat, [sx, 7.5, 5.2], [4, 15, 4], undefined, brick);
    for (const by of [5, 10, 15])
      b.box(m.flat, [sx, by, 5.2], [4.3, 0.45, 4.3], undefined, trim);
    b.cyl(m.flat, [sx, 17.4, 5.2], 1.75, 3.6, brick, 'cyl8');
    for (const wa of [0, 1, 2, 3])
      b.box(
        m.flat,
        [
          sx + Math.sin((wa * Math.PI) / 2) * 1.7,
          17.6,
          5.2 + Math.cos((wa * Math.PI) / 2) * 1.7,
        ],
        [0.8, 1.8, 0.8],
        undefined,
        '#2a2430'
      );
    b.cyl(m.flat, [sx, 19.35, 5.2], 1.95, 0.4, trim, 'cyl8');
    b.sph(m.flat, [sx, 20.4, 5.2], [3.6, 3.4, 3.6], dome);
    b.box(m.flat, [sx, 22.9, 5.2], [0.3, 2.2, 0.3], undefined, '#e8d8a0');
    b.box(m.flat, [sx, 23.3, 5.2], [1.2, 0.3, 0.3], undefined, '#e8d8a0');
    for (const wy of [7, 12])
      b.box(m.flat, [sx, wy, 7.25], [1.0, 2.0, 0.1], undefined, '#2a2430');
  }
  b.pop();
  return b.build({ ink: false });
}
/** v8: fire-street dressing behind him - a snapped telegraph pole lying across the street, a second one leaning on its wires,
 *  two collapsed burning house frames (charred posts + a fallen roof beam), scattered tiles */
function buildFireDress() {
  const b = new Builder(),
    m = cityMats(),
    ch = '#2a1c1c',
    cw = '#3a2620';
  b.push([JUNC[0], 0, JUNC[2]]);
  b.tube(m.flat, [-5.0, 0.12, -2.6], [-9.6, 0.55, 2.1], 0.11, '#4a2e22');
  b.box(m.flat, [-9.4, 0.62, 1.9], [0.12, 0.12, 1.2], [0, 0.78, 0], '#4a2e22'); // fallen pole + crossarm
  b.tube(m.flat, [-12.5, 0, 2.6], [-11.2, 5.6, 0.6], 0.1, '#4a2e22'); // leaning pole
  for (const [fx, fz, sd] of [
    [-8.0, -2.9, 1],
    [-13.5, 2.9, -1],
  ] as [number, number, number][]) {
    for (const [dx, h, lean] of [
      [0, 2.2, 0.15],
      [1.2, 1.4, -0.3],
      [2.3, 2.6, 0.08],
      [0.6, 0.9, 0.5],
    ] as [number, number, number][])
      b.box(
        m.flat,
        [fx + dx, h / 2, fz],
        [0.16, h, 0.16],
        [lean * sd, 0, lean],
        ch
      );
    b.box(
      m.flat,
      [fx + 1.1, 1.5, fz + sd * 0.2],
      [3.0, 0.16, 0.18],
      [0, 0, 0.35 * sd],
      cw
    ); // fallen beam
    for (let k = 0; k < 9; k++)
      b.box(
        m.flat,
        [
          fx + (k % 3) * 0.8 - 0.2,
          0.05,
          fz - sd * (0.4 + Math.floor(k / 3) * 0.4),
        ],
        [0.32, 0.06, 0.24],
        [0, k * 0.7, 0.1],
        k % 2 ? '#4a3a40' : '#3a2e34'
      );
  }
  b.pop();
  return b.build({ ink: false });
}
const FireDress: React.FC<{ t: number }> = ({ t }) => {
  const g = useMemo(() => cached('firedress', buildFireDress), []);
  return (
    <>
      <primitive object={g} />
      <Fire
        at={[JUNC[0] - 6.8, 0.3, JUNC[2] - 2.9]}
        t={t}
        size={1.6}
        seed={7}
        smoke={false}
      />
      <Fire
        at={[JUNC[0] - 12.3, 0.3, JUNC[2] + 2.9]}
        t={t + 0.4}
        size={1.9}
        seed={11}
        smoke={false}
      />
    </>
  );
};
/** v8: office back-half dressing (seen in the walk-in): a coat stand with coats + hats, a bin of rolled drawings, a filing cabinet with a wall chart */
function buildOfficeDress() {
  const b = new Builder(),
    m = cityMats();
  b.cyl(m.flat, [505.6, 0.95, -1.3], 0.03, 1.9, '#4a2e22');
  b.cyl(m.flat, [505.6, 0.03, -1.3], 0.22, 0.05, '#4a2e22');
  b.box(
    m.flat,
    [505.48, 1.45, -1.3],
    [0.12, 0.7, 0.36],
    [0, 0, 0.06],
    '#3a3a46'
  );
  b.box(
    m.flat,
    [505.72, 1.5, -1.24],
    [0.1, 0.6, 0.3],
    [0, 0, -0.08],
    '#6a5a44'
  );
  b.cyl(m.flat, [505.6, 1.93, -1.3], 0.13, 0.08, '#2a2a30');
  b.cyl(m.flat, [505.6, 1.88, -1.3], 0.2, 0.015, '#2a2a30');
  b.cyl(m.flat, [499.6, 0.3, -3.55], 0.2, 0.6, '#6a5236', 'cyl24');
  for (let k = 0; k < 7; k++) {
    const a = k * 0.9,
      r = 0.09;
    b.cyl(
      m.flat,
      [499.6 + Math.cos(a) * r, 0.62 + (k % 3) * 0.06, -3.55 + Math.sin(a) * r],
      0.035,
      0.75,
      k % 2 ? '#eae2cc' : '#cfdcec',
      'cyl8',
      [Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12]
    );
  }
  b.box(m.flat, [506.1, 0.65, -3.3], [0.6, 1.3, 0.55], undefined, '#5a6a5a');
  for (let k = 0; k < 3; k++) {
    b.box(
      m.flat,
      [506.1, 0.25 + k * 0.4, -3.02],
      [0.5, 0.32, 0.02],
      undefined,
      '#6a7a6a'
    );
    b.box(
      m.flat,
      [506.1, 0.32 + k * 0.4, -3.0],
      [0.14, 0.03, 0.03],
      undefined,
      '#c8b878'
    );
  }
  return b.build({ ink: false });
}
const OfficeDress: React.FC = () => {
  const g = useMemo(() => cached('officedress', buildOfficeDress), []);
  return <primitive object={g} />;
};
const NagaView: React.FC = () => {
  const g = useMemo(() => cached('nagaview', buildNagaView), []);
  return <primitive object={g} />;
};
/** v6: calendar pages tear off one by one under "3 days later" (6 -> 7 -> 8 -> 9 over ~0.6 s, each page curls away in 0.17 s) */
const CALA = [34.8, 34.94, 35.08]; // v7: faster tear (0.13 s a page) so the 9 lands big + still on "later" (35.03-35.5)
const DustWall: React.FC<{
  front: number;
  len?: number;
  z0: number;
  z1: number;
  h?: number;
  t: number;
  n?: number;
  stop?: number;
  rs?: number;
  op?: number;
  lead?: string;
}> = ({
  front,
  len = 40,
  z0,
  z1,
  h = 7,
  t,
  n = 140,
  stop = 1e9,
  rs = 1,
  op = 0.78,
  lead,
}) => {
  const g = useMemo(() => {
    const grp = new THREE.Group();
    for (let i = 0; i < n; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: softTex(),
          color: '#ffffff',
          transparent: true,
          depthWrite: false,
          fog: true,
        })
      );
      sp.frustumCulled = false;
      grp.add(sp);
    }
    return grp;
  }, [n]);
  const F = Math.min(front, stop);
  g.children.forEach((sp, i) => {
    const a = hash(i * 1.3 + 0.1),
      b = hash(i * 2.7 + 0.5),
      e = hash(i * 4.1 + 0.9),
      back = a * len;
    const x = F - back - 0.6 * Math.sin(t * 3 + i),
      y0 = (0.15 + 0.85 * b) * h * (0.35 + 0.65 * Math.min(1, back / 12)),
      z = z0 + (z1 - z0) * e;
    const r =
      (0.9 + 1.6 * hash(i * 5.3)) *
      (0.5 + 0.5 * Math.min(1, back / 6)) *
      (back < 1.5 ? 0.7 : 1) *
      rs *
      2.6;
    sp.position.set(
      x,
      Math.max(r * 0.25, y0 + 0.4 * Math.sin(t * 2.2 + i * 0.7)),
      z
    );
    sp.scale.set(r, r, 1);
    const m = (sp as THREE.Sprite).material;
    m.color.set(
      lead && back < 2.2
        ? lead
        : back < 6
          ? '#9a7e64'
          : b > 0.6
            ? '#5e4a3c'
            : '#74604c'
    );
    m.opacity = op;
    /* v12: optional bright sunlit leading edge + opacity (clearing dust) */ m.rotation =
      i + t * 0.3;
  });
  return <primitive object={g} />;
};

/** v12: the blast wave as a CARTOON rolling wall - inked toon billows (dark browns, a bright sunlit leading edge), churning as they roll.
 *  front = x of the leading edge (moves +x, toward the lens), len = depth of the wall behind it; k scales every billow (k->0 = the dust settles). */
const BillowWall: React.FC<{
  front: number;
  len?: number;
  z0: number;
  z1: number;
  h?: number;
  t: number;
  n?: number;
  k?: number;
  rs?: number;
}> = ({ front, len = 30, z0, z1, h = 6, t, n = 150, k = 1, rs = 1 }) => {
  const im = useMemo(() => {
    const g = withColor(new THREE.IcosahedronGeometry(0.5, 3));
    const m = new THREE.InstancedMesh(
      g,
      toon('j45billow', { color: '#ffffff', ink: '#2a1a14' }),
      n
    );
    m.frustumCulled = false;
    m.castShadow = false;
    return m;
  }, [n]);
  const o = new THREE.Object3D(),
    c = new THREE.Color();
  for (let i = 0; i < n; i++) {
    const a = hash(i * 1.3 + 0.2),
      b = hash(i * 2.9 + 0.7),
      e = hash(i * 4.3 + 0.1),
      back = a * a * len;
    const grow = Math.min(1, back / 6),
      r = rs * (0.55 + 1.1 * hash(i * 5.7)) * (0.45 + 0.75 * grow) * k * 1.6;
    const y =
      r * 0.45 +
      b * h * (0.25 + 0.75 * grow) +
      0.25 * Math.sin(t * 5 + i * 1.7);
    o.position.set(
      front - back - 0.3 * Math.sin(t * 4 + i),
      y,
      z0 + (z1 - z0) * e
    );
    o.rotation.set(t * 2 + i, t * 1.5 + i * 2, 0);
    o.scale.setScalar(Math.max(1e-4, r));
    o.updateMatrix();
    im.setMatrixAt(i, o.matrix);
    im.setColorAt(
      i,
      c.set(
        back < 1.6
          ? '#f0d8a8'
          : back < 4
            ? '#b08a64'
            : ['#5a4434', '#6e5440', '#83664a'][i % 3]
      )
    );
  }
  im.instanceMatrix.needsUpdate = true;
  if (im.instanceColor) im.instanceColor.needsUpdate = true;
  return <primitive object={im} />;
};

/** v13: SOFT dust billows (replaces the inked BillowWall "ball pit"): lumpy cauliflower clumps on the FX layer (no ink pass), soft two-tone
 *  shading from the sun side, darker at the base, mottled, with TORN edges (the silhouette is eaten by object-space noise, so no closed outline).
 *  front = x of the leading edge (moves +x), len = depth behind it; k scales every clump; lit = brightness (the light dies after the hit). */
const DUST_VS = `varying vec3 vN; varying vec3 vV; varying vec3 vL; varying float vY; varying vec3 vC;
void main() { vec4 wp = vec4(position, 1.0); vec3 n = normal;
#ifdef USE_INSTANCING
  wp = instanceMatrix * wp; n = mat3(instanceMatrix) * n;
#endif
#ifdef USE_INSTANCING_COLOR
  vC = instanceColor;
#else
  vC = vec3(1.0);
#endif
  wp = modelMatrix * wp; vN = normalize(mat3(modelMatrix) * n); vV = normalize(cameraPosition - wp.xyz); vL = position; vY = wp.y;
  gl_Position = projectionMatrix * viewMatrix * wp; }`;
const DUST_FS = `uniform float uPass; uniform vec3 uSun; uniform float uH; uniform float uLit; uniform vec3 uShade; uniform vec3 uBack; uniform float uRim; varying vec3 vN; varying vec3 vV; varying vec3 vL; varying float vY; varying vec3 vC;
float h3(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
float vn(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
void main() { vec3 N = normalize(vN), V = normalize(vV); float fr = 1.0 - abs(dot(N, V));
  float nz = 0.55 * vn(vL * 5.0) + 0.3 * vn(vL * 13.0) + 0.15 * vn(vL * 31.0);
  /* v14: wispy edge - the silhouette thins out through a fine object-space grain (stable, no shimmer) instead of a hard cut */
  float edge = smoothstep(0.24 + 0.12 * vn(vL * 2.5), 0.92, fr), grain = vn(vL * 20.0);   /* v15: low-frequency threshold only - smooth feathered silhouettes, no torn-paper edges */
  /* v15: feathered alpha edge in two passes - opaque core (writes depth), then a soft transparent rim on top (no cutout speckle) */
  float alpha = 1.0 - edge;
  if (uPass < 0.5) { if (alpha < 0.62) discard; } else { if (alpha >= 0.62) discard; alpha = smoothstep(0.0, 0.62, alpha); }   /* core opaque to 62 %, only the thin outer rim is see-through (no rim-vs-rim sorting cuts) */
  float l = smoothstep(-0.45, 0.9, dot(N, normalize(uSun)));
  vec3 col = mix(vC * uShade, vC * 1.04, l);
  col *= mix(0.52, 1.0, smoothstep(0.0, uH, vY)) * (0.8 + 0.36 * nz) * mix(1.0, 0.9, edge);
  col *= 0.96 + 0.08 * (grain - 0.5);
  /* backlit rim: the flash is behind the wall, so the thin edges facing away from the lens glow warm */
  float back = clamp(dot(-V, normalize(uBack)) * 0.5 + 0.5, 0.0, 1.0);
  col += vec3(1.0, 0.8, 0.52) * uRim * pow(fr, 1.5) * back * (0.6 + 0.6 * nz);
  gl_FragColor = vec4(col * uLit, uPass < 0.5 ? 1.0 : alpha); }`;
const lumpGeo = (seed: number) => {
  const g0 = new THREE.IcosahedronGeometry(0.5, 4);
  g0.deleteAttribute('normal');
  g0.deleteAttribute('uv');
  const g = mergeVertices(g0),
    pos = g.attributes.position as THREE.BufferAttribute,
    v = new THREE.Vector3();
  const bumps = Array.from({ length: 11 }, (_, k) =>
    new THREE.Vector3(
      hash(seed * 7.1 + k * 1.3) - 0.5,
      hash(seed * 3.3 + k * 2.9) - 0.35,
      hash(seed * 5.7 + k * 4.1) - 0.5
    ).normalize()
  );
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    let r = 0.36;
    bumps.forEach((d, k) => {
      const c = Math.max(0, v.dot(d) - 0.55) / 0.45;
      r += (0.1 + 0.08 * hash(seed + k)) * c * c * (3 - 2 * c);
    });
    r *= v.y < -0.2 ? 1 - 0.5 * (-0.2 - v.y) : 1;
    pos.setXYZ(i, v.x * r, v.y * r, v.z * r);
  }
  g.computeVertexNormals();
  return g;
};
const dustMat = (shade: string, pass = 0) =>
  new THREE.ShaderMaterial({
    transparent: pass > 0,
    depthWrite: pass === 0,
    vertexShader: DUST_VS,
    fragmentShader: DUST_FS,
    uniforms: {
      uPass: { value: pass },
      uSun: { value: new THREE.Vector3(0.6, 0.8, 0.35) },
      uH: { value: 5 },
      uLit: { value: 1 },
      uShade: { value: new THREE.Color(shade) },
      uBack: { value: new THREE.Vector3(-1, 0.25, 0) },
      uRim: { value: 1.3 },
    },
  });
/** v15: an opaque-core instanced mesh + a transparent soft-rim twin that shares its instance buffers (child 0) */
const softTwin = (m: THREE.InstancedMesh, shade: string) => {
  m.frustumCulled = false;
  m.layers.set(LAYER_FX);
  const e = new THREE.InstancedMesh(m.geometry, dustMat(shade, 1), m.count);
  e.instanceMatrix = m.instanceMatrix;
  e.frustumCulled = false;
  e.layers.set(LAYER_FX);
  e.renderOrder = 30;
  e.raycast = () => {};
  (m as any).twin = e;
  m.add(e);
  m.onBeforeRender = () => {
    e.count = m.count;
    if (m.instanceColor) e.instanceColor = m.instanceColor;
    const a = (m.material as THREE.ShaderMaterial).uniforms,
      b = (e.material as THREE.ShaderMaterial).uniforms;
    for (const k of ['uLit', 'uH', 'uRim', 'uSun', 'uBack'])
      if (a[k]) b[k].value = a[k].value;
  };
  return m;
};
const HILL_G = new THREE.SphereGeometry(
  0.5,
  48,
  28
); /* v15: smooth-shaded hills (no facets) */
const DUST_COLS = [
  '#b89878',
  '#c8a684',
  '#a88a6e',
  '#d0b08c',
  '#9e9084',
  '#8c7866',
  '#bca48a',
]; /* v14: tan + grey + brown */
const DustBillows: React.FC<{
  front: number;
  len?: number;
  z0: number;
  z1: number;
  h?: number;
  t: number;
  n?: number;
  k?: number;
  rs?: number;
  lit?: number;
  lead?: number;
  keep?: [number, number, number];
}> = ({
  front,
  len = 30,
  z0,
  z1,
  h = 6,
  t,
  n = 150,
  k = 1,
  rs = 1,
  lit = 1,
  lead = 1,
  keep,
}) => {
  const set = useMemo(
    () =>
      [0, 1, 2].map((v) =>
        softTwin(
          new THREE.InstancedMesh(
            lumpGeo(v + 1),
            dustMat('#7a5a58'),
            Math.ceil(n / 3)
          ),
          '#7a5a58'
        )
      ),
    [n]
  );
  const o = new THREE.Object3D(),
    c = new THREE.Color();
  set.forEach((im, v) => {
    (im.material as THREE.ShaderMaterial).uniforms.uLit.value = lit;
    (im.material as THREE.ShaderMaterial).uniforms.uH.value = h * 0.7;
    for (let j = 0; j < im.count; j++) {
      const i = j * 3 + v,
        a = hash(i * 1.3 + 0.2),
        b = hash(i * 2.9 + 0.7),
        e = hash(i * 4.3 + 0.1),
        back = a * a * len;
      const big = hash(i * 7.7) < 0.3 || back < 3,
        grow = Math.min(1, back / 6),
        r =
          rs *
          (big ? 1.1 + 1.3 * hash(i * 5.7) : 0.18 + 0.4 * hash(i * 5.7) ** 2) *
          (0.35 + 0.85 * grow) *
          k *
          2.2 *
          (back < 2
            ? lead
            : 1); /* v17: two families - big soft masses + small wisps (no even cushion wall) */
      const zz = z0 + (z1 - z0) * e,
        top =
          h *
          (0.45 + 0.55 * hash(Math.floor(zz * 0.8) * 3.1 + 0.5)) *
          (0.2 +
            0.8 *
              grow); /* v17: ragged top - each strip along the street rises to its own height */
      const y =
        back < 3
          ? r * 0.3 + b * top * 0.3
          : big
            ? r * 0.35 + b * top * 0.7
            : /* v18: the leading edge is one low continuous rolling sheet (no cotton balls in the air) */ r *
                0.3 +
              b * top * 1.15 +
              0.35 * Math.sin(t * 3 + i * 1.7);
      let x = front - back - 0.25 * Math.sin(t * 3 + i);
      const z = z0 + (z1 - z0) * e;
      if (keep && Math.abs(z - keep[1]) < keep[2] && x > keep[0] - 1.4)
        x =
          keep[0] -
          1.4 -
          0.6 *
            hash(
              i * 1.9
            ); /* keep his column clear: nothing in front of / on top of him */
      o.position.set(x, y, z);
      o.rotation.set(
        0.3 * Math.sin(i),
        t * (0.6 + hash(i)) * (i % 2 ? 1 : -1) + i,
        0.3 * Math.cos(i * 1.7)
      );
      if (big)
        o.scale.set(
          r * (0.9 + 0.8 * hash(i * 9.1)),
          r * (0.7 + 0.5 * hash(i * 6.2)),
          r * (0.9 + 0.6 * hash(i * 8.3))
        );
      else
        o.scale.set(
          r * (1.4 + 2.2 * hash(i * 9.1)),
          r * (0.35 + 0.4 * hash(i * 6.2)),
          r * (0.8 + 1.0 * hash(i * 8.3))
        );
      /* wisps: long + thin */ /* v16: varied sizes AND shapes (stretched, flattened, tall) - no identical cushions */ o.updateMatrix();
      im.setMatrixAt(j, o.matrix);
      im.setColorAt(
        j,
        c.set(
          back < 1.2
            ? '#fff0d4'
            : back < 2.6
              ? '#f2d6aa'
              : back < 5
                ? '#dcbc94'
                : DUST_COLS[i % 7]
        ) /* v16: a bright lit front edge */
      );
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
  });
  return (
    <>
      {set.map((im, v) => (
        <primitive key={v} object={im} />
      ))}
    </>
  );
};
/** v13: grit - thin dark streaks + chips whipping past in the dust (FX layer, motion along +x) */
const Grit: React.FC<{
  x0: number;
  z0: number;
  z1: number;
  t: number;
  n?: number;
  speed?: number;
  op?: number;
}> = ({ x0, z0, z1, t, n = 60, speed = 26, op = 1 }) => {
  const im = useMemo(() => {
    const m = new THREE.InstancedMesh(
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true }),
      n
    );
    m.frustumCulled = false;
    const cc = new THREE.Color();
    for (let i = 0; i < n; i++)
      m.setColorAt(
        i,
        cc.set(i % 3 === 0 ? '#8a6a48' : i % 3 === 1 ? '#b8956a' : '#a07c54')
      );
    /* v17: brown/tan grit, not black scratches */ m.layers.set(LAYER_FX);
    return m;
  }, [n]);
  const o = new THREE.Object3D();
  (im.material as THREE.MeshBasicMaterial).opacity = op;
  for (let i = 0; i < n; i++) {
    const ph = ((((t * speed) / 14 + hash(i * 2.1)) % 1) + 1) % 1,
      chip = i % 4 === 0;
    o.position.set(
      x0 - 10 + 16 * ph,
      0.15 + 3.2 * hash(i * 3.7) + 0.4 * Math.sin(t * 7 + i),
      z0 + (z1 - z0) * hash(i * 5.3)
    );
    o.rotation.set(
      chip ? t * 9 + i : 0,
      chip ? t * 7 : 0,
      chip ? i : 0.15 * (hash(i) - 0.5)
    );
    if (chip) o.scale.set(0.07, 0.05, 0.06);
    else o.scale.set(0.25 + 0.5 * hash(i * 6.1), 0.035, 0.03);
    o.updateMatrix();
    im.setMatrixAt(i, o.matrix);
  }
  im.instanceMatrix.needsUpdate = true;
  return <primitive object={im} />;
};
/** v13: the dark shadow the wall throws ahead of itself on the street */
const shadowTex = (() => {
  let tx: THREE.CanvasTexture | null = null;
  return () => {
    if (tx) return tx;
    const cv = document.createElement('canvas');
    cv.width = 128;
    cv.height = 4;
    const g = cv.getContext('2d')!;
    const gr = g.createLinearGradient(0, 0, 128, 0);
    gr.addColorStop(0, 'rgba(30,18,14,0.65)');
    gr.addColorStop(1, 'rgba(30,18,14,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 4);
    tx = new THREE.CanvasTexture(cv);
    return tx;
  };
})();
const WallShadow: React.FC<{
  front: number;
  z: number;
  w: number;
  len?: number;
  op?: number;
}> = ({ front, z, w, len = 4, op = 1 }) => {
  const m = useMemo(() => {
    const me = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: shadowTex(),
        transparent: true,
        depthWrite: false,
      })
    );
    me.rotation.x = -Math.PI / 2;
    me.layers.set(LAYER_FX);
    me.frustumCulled = false;
    return me;
  }, []);
  m.position.set(front + len / 2 - 0.6, 0.02, z);
  m.scale.set(len, w, 1);
  (m.material as THREE.MeshBasicMaterial).opacity = op;
  return <primitive object={m} />;
};
/** v13: the dust swallowing the lens - soft tan veil sprites between the camera and him, ramping in over ~5 frames (no giant discs) */
const DustVeil: React.FC<{ t: number; k: number; col?: string }> = ({
  t,
  k,
  col = '#b8946c',
}) => {
  const g = useMemo(() => {
    const grp = new THREE.Group();
    for (let i = 0; i < 18; i++) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: i === 0 ? null : softTex(),
          color: col,
          transparent: true,
          depthWrite: false,
          depthTest: false,
          fog: false,
        })
      );
      sp.layers.set(LAYER_FX);
      sp.frustumCulled = false;
      sp.renderOrder = 50;
      grp.add(sp);
    }
    return grp;
  }, [col]);
  const c = camAt(t),
    d = c.l.clone().sub(c.p).normalize(),
    r = new THREE.Vector3()
      .crossVectors(d, new THREE.Vector3(0, 1, 0))
      .normalize(),
    u = new THREE.Vector3().crossVectors(r, d);
  const card = g.children[0] as THREE.Sprite;
  card.position.copy(c.p).addScaledVector(d, 0.6);
  card.scale.set(3, 3, 1);
  card.material.opacity = 0.8 * k * k;
  card.visible = k > 0.003;
  g.children.forEach((sp, i) => {
    if (i === 0) return;
    const dist = 0.7 + 0.5 * hash(i * 2.3),
      ox = (hash(i * 3.1) - 0.5) * 1.1 + 0.25 * Math.sin(t * 2 + i),
      oy = (hash(i * 4.7) - 0.5) * 1.6 + 0.1 * t;
    sp.position
      .copy(c.p)
      .addScaledVector(d, dist)
      .addScaledVector(r, ox * dist)
      .addScaledVector(u, oy * dist);
    const sc = dist * (1.1 + 0.6 * hash(i * 5.9));
    sp.scale.set(sc, sc, 1);
    (sp as THREE.Sprite).material.opacity = Math.min(1, k * 1.3);
    (sp as THREE.Sprite).material.rotation = i + t * 0.4;
    sp.visible = k > 0.003;
  });
  return <primitive object={g} />;
};
/** v15: a painted sky dome that follows the lens: deep blue zenith -> soft blue -> pale warm horizon (drawn first, everything covers it) */
/** v16: the aerial clouds glow - a warm inner light in the cap underside + a hot stem top + a pale rim halo (additive, drawn over the cap) */
const CloudGlow: React.FC<{ at: V3; t: number; S: number; hot?: number }> = ({
  at,
  t,
  S,
  hot = 0,
}) => {
  /* v17 hot: a yellow-orange core INSIDE the cap underside */
  const g = useMemo(() => {
    const grp = new THREE.Group();
    const mk2 = (c: string) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: softTex(),
          color: c,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          depthTest: false,
          fog: false,
          toneMapped: false,
        })
      );
      sp.layers.set(LAYER_FX);
      sp.renderOrder = 40;
      grp.add(sp);
      return sp;
    };
    return {
      grp,
      rim: mk2('#fff0c8'),
      core: mk2('#ff9a48'),
      stem: mk2('#ffc070'),
      hc: mk2('#ffd060'),
    };
  }, []);
  const K = 1 - Math.exp(-Math.max(0, t - 0.25) / 2.0),
    capY = at[1] + S * (0.45 + 2.3 * K),
    capR = S * (0.45 + 0.6 * K),
    pulse = 1 + 0.05 * Math.sin(t * 2.3);
  g.rim.position.set(at[0], capY + capR * 0.1, at[2]);
  g.rim.scale.setScalar(capR * 3.2);
  (g.rim.material as THREE.SpriteMaterial).opacity = 0.3;
  g.core.position.set(at[0], capY - capR * 0.1, at[2]);
  g.core.scale.setScalar(capR * 2.4 * pulse);
  (g.core.material as THREE.SpriteMaterial).opacity = 0.7;
  g.stem.position.set(at[0], capY - capR * 0.95, at[2]);
  g.stem.scale.setScalar(capR * 1.0 * pulse);
  (g.stem.material as THREE.SpriteMaterial).opacity = 0.5 * (1 - 0.6 * hot);
  g.hc.position.set(at[0], capY - capR * 0.18, at[2]);
  g.hc.scale.setScalar(capR * 1.3 * pulse);
  (g.hc.material as THREE.SpriteMaterial).opacity = 0.95 * hot;
  (g.rim.material as THREE.SpriteMaterial).opacity = 0.3 * (1 - 0.5 * hot);
  return <primitive object={g.grp} />;
};
/* v18: the office seen from the aerial = a real building roof (it read as a blank white tile): eaves slab + dark tiled gable roof */
const OfficeRoof: React.FC = () => {
  const g = useMemo(
    () =>
      cached('offroof', () => {
        const b = new Builder(),
          m = cityMats();
        b.box(m.flat, [500, 3.72, 0], [14.6, 0.24, 10.6], undefined, '#8a7a68');
        b.add(
          G.prism,
          m.tile,
          [500, 3.84, 0],
          [11.2, 2.8, 15.2],
          [0, Math.PI / 2, 0],
          '#4e5466'
        );
        return b.build({ ink: false });
      }),
    []
  );
  return <primitive object={g} />;
};
/* v17: the boss's banker's lamp throws a visible warm pool on his desk and the back wall; the plaster darkens toward the ceiling */
const vGradTex = (() => {
  let tx: THREE.CanvasTexture | null = null;
  return () => {
    if (tx) return tx;
    const cv = document.createElement('canvas');
    cv.width = 4;
    cv.height = 128;
    const g = cv.getContext('2d')!;
    const gr = g.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0, 'rgba(26,18,14,0.75)');
    gr.addColorStop(1, 'rgba(26,18,14,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 4, 128);
    tx = new THREE.CanvasTexture(cv);
    return tx;
  };
})();
const LampPool: React.FC<{ k?: number }> = ({ k = 1 }) => {
  const g = useMemo(() => {
    const grp = new THREE.Group();
    const add = (
      mat: THREE.Material,
      p: V3,
      s: [number, number],
      rx: number
    ) => {
      const me = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat);
      me.position.set(...p);
      me.scale.set(s[0], s[1], 1);
      me.rotation.x = rx;
      me.renderOrder = 6;
      grp.add(me);
      return me;
    };
    const warm = (c: string, op: number) =>
      new THREE.MeshBasicMaterial({
        map: softTex(),
        color: c,
        transparent: true,
        opacity: op,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      });
    add(
      warm('#ffb860', 0.95),
      [502.0, 0.665, -3.45],
      [1.7, 1.25],
      -Math.PI / 2
    ); /* pool on the desk top */
    add(
      warm('#ffa850', 0.5),
      [502.0, 0.45, -4.85],
      [3.0, 0.9],
      0
    ); /* pool on the green wall behind the lamp (below the windows) */
    add(
      warm('#ff9c48', 0.55),
      [499.4, 0.47, -4.85],
      [5.6, 0.95],
      0
    ); /* its spill along the wall toward his desk */
    add(
      new THREE.MeshBasicMaterial({
        map: vGradTex(),
        transparent: true,
        depthWrite: false,
        fog: false,
      }),
      [500, 3.22, -4.85],
      [14, 0.75],
      0
    ); /* top of the wall falls off into shadow */
    return grp;
  }, []);
  g.visible = k > 0.01;
  return <primitive object={g} />;
};
/* v17: the cloud's shadow over the city - a soft dark disc just above the roofs (darker city under the cap) */
const CloudShadow: React.FC<{ at: V3; r: number; op: number; y?: number }> = ({
  at,
  r,
  op,
  y = 6,
}) => {
  const m = useMemo(() => {
    const me = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: softTex(),
        color: '#120a10',
        transparent: true,
        depthWrite: false,
        fog: false,
      })
    );
    me.rotation.x = -Math.PI / 2;
    me.renderOrder = 5;
    return me;
  }, []);
  m.position.set(at[0], y, at[2]);
  m.scale.set(r * 2, r * 1.6, 1);
  (m.material as THREE.MeshBasicMaterial).opacity = op;
  return <primitive object={m} />;
};
/* v16: R 447 (slow aerials only) sits past 0.985 x far -> post treats it as SKY (no fog veil); 420 for moving shots (camera-blur jitter) */
const SkyGrad: React.FC<{
  t: number;
  top?: string;
  mid?: string;
  hor?: string;
  R?: number;
}> = ({ t, top = '#163fb8', mid = '#5f97ea', hor = '#f6d8b4', R = 420 }) => {
  const m = useMemo(() => {
    const g = new THREE.SphereGeometry(R, 96, 48),
      pos = g.attributes.position as THREE.BufferAttribute,
      cols: number[] = [],
      a = new THREE.Color(top),
      b = new THREE.Color(mid),
      c = new THREE.Color(hor),
      k = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i) / R;
      if (R > 430) {
        const lt = new THREE.Color(b).lerp(new THREE.Color('#ffffff'), 0.18);
        if (y > 0.3) k.copy(b).lerp(a, Math.min(1, (y - 0.3) / 0.45));
        else if (y > 0.05) k.copy(lt).lerp(b, (y - 0.05) / 0.25);
        else k.copy(c).lerp(lt, Math.max(0, Math.min(1, (y + 0.02) / 0.07)));
      } else {
        /* street/bomber: a long visible gradient - deep blue overhead -> pale -> warm low sky */ const lt =
          new THREE.Color(b).lerp(new THREE.Color('#ffffff'), 0.35);
        if (y > 0.75) k.copy(b).lerp(a, Math.min(1, (y - 0.75) / 0.22));
        else if (y > 0.2) k.copy(lt).lerp(b, (y - 0.2) / 0.55);
        else k.copy(c).lerp(lt, Math.max(0, (y + 0.02) / 0.22));
      }
      /* v16: deep blue reaches low, only a thin warm band at the horizon (the wide pale band read as haze) */ /* v15: blue stays blue down to a thin warm horizon band (no grey-pink RGB mix) */ cols.push(
        k.r,
        k.g,
        k.b
      );
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const me = new THREE.Mesh(
      g,
      new THREE.MeshBasicMaterial({
        vertexColors: true,
        side: THREE.BackSide,
        fog: false,
      })
    );
    me.renderOrder = -1000;
    me.frustumCulled = false;
    return me;
  }, [top, mid, hor, R]);
  m.position.copy(camAt(t).p);
  return <primitive object={m} />;
};
/** v15: aerial dressing for the 3 KM shot - street trees + park groves, stone bridges over both rivers, pale concrete blocks, and
 *  thin smoke from kitchen fires (a lived-in city seen from above) */
function buildAerialDress() {
  const b = new Builder(),
    m = cityMats(),
    r = RNG(29);
  for (let i = 0; i < 520; i++) {
    const x = -330 + r() * 400,
      z = -320 + r() * 330;
    if (Math.abs(x) < 8 && z > -104) continue;
    if (Math.abs(z - HIRO.crossZ) < 6 && x < 0 && x > -190) continue;
    const s = 2.2 + r() * 2.6;
    b.cyl(m.flat, [x, s * 0.45, z], 0.25, s * 0.9, '#5a4232', 'cyl8');
    b.sph(
      m.flat,
      [x, s * 1.05, z],
      [s * 1.3, s * 1.0, s * 1.3],
      r() < 0.5 ? '#4f7a3c' : r() < 0.5 ? '#628c46' : '#3f6a3a'
    );
  }
  for (const [x0, a] of [
    [-120, 0.2],
    [-230, -0.1],
  ] as number[][])
    for (const z of [-260, -170, -90, -40, 20]) {
      const x = x0 + Math.tan(a) * (z + 150) * -1;
      b.box(m.flat, [x, 0.9, z], [30, 0.6, 5], [0, a, 0], '#b8aa96');
      for (const s of [-1, 1])
        b.box(
          m.flat,
          [x, 1.5, z + s * 2.4],
          [30, 0.6, 0.3],
          [0, a, 0],
          '#8a7e6e'
        );
    }
  for (let i = 0; i < 26; i++) {
    const x = -320 + r() * 260,
      z = -260 + r() * 260;
    if (Math.hypot(x - HIRO.hypo[0], z - HIRO.hypo[2]) < 30) continue;
    const h = 6 + r() * 8,
      sx = 10 + r() * 10,
      sz = 8 + r() * 8,
      q = r();
    if (i % 2)
      continue; /* v18: half as many concrete blocks, lower, in warm weathered tones (no white sugar cubes) */
    b.box(
      m.plas,
      [x, h / 2, z],
      [sx, h, sz],
      undefined,
      q < 0.35 ? '#c4b49a' : q < 0.7 ? '#b0a08a' : '#a8988a'
    );
  }
  /* v18: hide the map edge on the left horizon - low green hills on an arc just inside the aerial sky dome, outside the city */
  for (let k = 0; k < 6; k++) {
    const th = ((122 + k * 9) * Math.PI) / 180,
      R2 = 418;
    b.sph(
      m.flat,
      [80 + R2 * Math.cos(th), -16, -28 + R2 * Math.sin(th)],
      [120, 64 + 12 * (k % 2), 90],
      k % 2 ? '#5e8a4a' : '#6e9454'
    );
  }
  /* v16: farmland + paddies + low green hills beyond the city edge (the far half was a bare beige plane) */
  for (let i = 0; i < 260; i++) {
    const x = -560 + r() * 760,
      z = -600 + r() * 700;
    const inCity = x > -345 && x < 80 && z > -330 && z < 20;
    if (inCity) continue;
    b.box(
      m.flat,
      [x, 0.06, z],
      [18 + r() * 30, 0.1, 14 + r() * 26],
      [0, r() * 0.4, 0],
      ['#7a9a4e', '#8aa858', '#6a8a48', '#a8a060', '#5e7e44'][
        Math.floor(r() * 5)
      ]
    );
  }
  for (let i = 0; i < 160; i++) {
    const x = -470 + r() * 580,
      z = -335 - r() * 85;
    b.box(
      m.flat,
      [x, 0.06, z],
      [16 + r() * 26, 0.1, 10 + r() * 16],
      [0, r() * 0.3, 0],
      ['#7a9a4e', '#8aa858', '#6a8a48', '#a8a060', '#5e7e44'][
        Math.floor(r() * 5)
      ]
    );
  }
  for (let i = 0; i < 9; i++)
    b.sph(
      m.flat,
      [-420 + i * 62 + r() * 20, -18, -415 - r() * 10],
      [90 + r() * 50, 60 + r() * 30, 50],
      r() < 0.5 ? '#5e8a4a' : '#6e9454'
    ); /* low hills on the far edge (inside the far plane) */
  return b.build({ ink: false });
}
/** v15: ground behind the office for the Nagasaki aerial (the old set ended in void at the bottom of frame): streets of houses + trees */
function buildNagaFore() {
  /* v17: the town behind the office uses the SAME machiya houses as the hillside (no toy boxes), plus the valley floor at the hypocentre */
  const b = new Builder(),
    m = cityMats(),
    r = RNG(41);
  b.box(m.flat, [500, -0.35, 72], [520, 0.6, 150], undefined, '#7a6c54');
  b.box(m.flat, [500, -0.6, -11], [520, 1.0, 18], [-0.03, 0, 0], '#7a6c54');
  for (let row = 0; row < 20; row++) {
    const z = 12 + row * 6.8;
    if (row % 5 === 4) continue;
    for (let x = 250; x < 750; x += 6.8 + r() * 0.6) {
      if (Math.abs(x - 500) < 12 && z < 28) continue;
      if (r() < 0.1) {
        const s2 = 1.6 + r() * 1.4;
        b.sph(
          m.flat,
          [x, s2 * 0.8, z],
          [s2 * 1.3, s2, s2 * 1.3],
          r() < 0.5 ? '#4f7a3c' : '#628c46'
        );
        continue;
      }
      {
        const hw = 4.8 + r() * 0.6;
        b.push([x + hw / 2, 0, z], Math.PI / 2);
        house(b, m, r, 4.6 + r() * 0.8, hw, 0, { two: r() < 0.3 });
        b.pop();
      }
    }
  } /* gable ends face the aerial camera: two roof slopes read as houses, not boxes */
  /* Urakami valley floor under the Nagasaki cloud (it stood on open water; the base surge read as a floating rock) */
  b.add(
    HILL_G,
    cityMats().hill,
    [528, -14, -350],
    [240, 20, 170],
    undefined,
    '#7e9a5a'
  );
  for (let i = 0; i < 90; i++) {
    const a = r() * 6.283,
      rr = 30 + r() * 80,
      x = 528 + Math.cos(a) * rr,
      z = -350 + Math.sin(a) * rr * 0.7;
    const dx = (x - 528) / 120,
      dz = (z + 350) / 85,
      k = 1 - dx * dx - dz * dz;
    if (k < 0.15) continue;
    b.push(
      [x, -14 + 10 * Math.sqrt(k) - 0.4, z],
      (Math.floor(r() * 4) * Math.PI) / 2
    );
    house(b, m, r, 4 + r() * 2, 4 + r() * 2, 0, { two: false });
    b.pop();
  }
  return b.build({ ink: false });
}
const NagaFore: React.FC = () => {
  const g = useMemo(() => cached('nagaFore', buildNagaFore), []);
  return <primitive object={g} />;
};
const AerialDress: React.FC = () => {
  const g = useMemo(() => cached('aerialDress', buildAerialDress), []);
  return <primitive object={g} />;
};
/** v14: the 3 KM beats in the 3D world - a glowing ring drawn on the ground around the hypocentre (through him), a glowing line
 *  from the blast to him, a pin over him and screen-size tags (no flat paper map). k = ring draw-on 0..1, a0 = arc centre angle */
const tagTex = (() => {
  const memo = new Map<string, THREE.CanvasTexture>();
  return (text: string, bg: string) => {
    const key = text + bg;
    let tx = memo.get(key);
    if (tx) return tx;
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = 160;
    const g = cv.getContext('2d')!;
    g.font = '900 92px "Arial Rounded MT Bold", "Helvetica Neue", sans-serif';
    let fs = 92;
    while (fs > 40 && g.measureText(text).width > 420) {
      fs -= 4;
      g.font = `900 ${fs}px "Arial Rounded MT Bold", "Helvetica Neue", sans-serif`;
    }
    const w = Math.min(500, g.measureText(text).width + 70),
      x0 = (512 - w) / 2;
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.beginPath();
    g.roundRect(x0 + 4, 22, w, 120, 60);
    g.fill();
    g.fillStyle = bg;
    g.beginPath();
    g.roundRect(x0, 16, w, 120, 60);
    g.fill();
    g.lineWidth = 8;
    g.strokeStyle = '#ffffff';
    g.stroke();
    g.fillStyle = '#ffffff';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, 256, 80);
    tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace;
    memo.set(key, tx);
    return tx;
  };
})();
const Tag: React.FC<{
  p: V3;
  text: string;
  bg?: string;
  k: number;
  h?: number;
}> = ({ p, text, bg = '#d8342c', k, h = 0.07 }) => {
  const sp = useMemo(() => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: tagTex(text, bg),
        transparent: true,
        alphaTest: 0.5,
        depthTest: false,
        depthWrite: true,
        sizeAttenuation: false,
        toneMapped: false,
        fog: false,
      })
    );
    s.layers.set(LAYER_FX);
    s.renderOrder = 60;
    s.frustumCulled = false;
    return s;
  }, [text, bg]);
  const e =
    k <= 0 ? 0 : 1 + 0.25 * Math.sin(Math.PI * Math.min(1, k)) * (1 - k);
  sp.position.set(...p);
  sp.scale.set(h * 3.2 * e, h * e, 1);
  sp.material.opacity = Math.min(1, k * 1.4);
  sp.visible = k > 0.003;
  return <primitive object={sp} />;
};
const GroundRing: React.FC<{
  c: V3;
  r: number;
  k: number;
  a0: number;
  span?: number;
  w?: number;
  col?: string;
}> = ({ c, r, k, a0, span = Math.PI * 1.25, w = 3.2, col = '#ff5a3a' }) => {
  const m = useMemo(() => {
    const me = new THREE.Mesh(
      new THREE.BufferGeometry(),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(col).multiplyScalar(2.4),
        toneMapped: false,
        transparent: true,
        depthWrite: false,
        fog: false,
        side: THREE.DoubleSide,
      })
    );
    me.layers.set(LAYER_FX);
    me.frustumCulled = false;
    me.renderOrder = 40;
    return me;
  }, [col]);
  const len = Math.max(0.001, span * k);
  m.geometry.dispose();
  m.geometry = new THREE.RingGeometry(
    r - w / 2,
    r + w / 2,
    200,
    1,
    a0 - len / 2,
    len
  ).rotateX(-Math.PI / 2);
  m.position.set(c[0], c[1] + 0.6, c[2]);
  (m.material as THREE.MeshBasicMaterial).opacity = Math.min(1, k * 3);
  m.visible = k > 0.002;
  return <primitive object={m} />;
};
const GroundLine: React.FC<{
  a: V3;
  b: V3;
  k: number;
  w?: number;
  col?: string;
}> = ({ a, b, k, w = 2.2, col = '#ffd04a' }) => {
  const m = useMemo(() => {
    const me = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(col).multiplyScalar(2.2),
        toneMapped: false,
        transparent: true,
        depthWrite: false,
        fog: false,
      })
    );
    me.layers.set(LAYER_FX);
    me.frustumCulled = false;
    me.renderOrder = 41;
    return me;
  }, [col]);
  const dx = b[0] - a[0],
    dz = b[2] - a[2],
    L = Math.hypot(dx, dz) * k;
  m.position.set(a[0] + (dx * k) / 2, a[1] + 0.7, a[2] + (dz * k) / 2);
  m.rotation.set(0, -Math.atan2(dz, dx), 0);
  m.scale.set(Math.max(0.01, L), 1, w);
  (m.material as THREE.MeshBasicMaterial).opacity = Math.min(1, k * 4);
  m.visible = k > 0.002;
  return <primitive object={m} />;
};
const Pin: React.FC<{ p: V3; k: number; s?: number; col?: string }> = ({
  p,
  k,
  s = 6,
  col = '#3a8cff',
}) => {
  const g = useMemo(() => {
    const grp = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(col).multiplyScalar(2),
      toneMapped: false,
      fog: false,
    });
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 12), mat);
    head.position.y = 2.2;
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(0.32, 1.6, 12).rotateX(Math.PI),
      mat
    );
    tip.position.y = 1.0;
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(0.5, 0.75, 40).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(col).multiplyScalar(2),
        toneMapped: false,
        transparent: true,
        depthWrite: false,
        fog: false,
      })
    );
    halo.position.y = 0.4;
    grp.add(head, tip, halo);
    grp.traverse((o) => o.layers.set(LAYER_FX));
    return grp;
  }, [col]);
  g.position.set(...p);
  g.scale.setScalar(s * Math.max(0.001, k));
  g.visible = k > 0.002;
  return <primitive object={g} />;
};
/** v12: cartoon steam - small white-grey inked puffs pop out of the stack, rise, drift back ABOVE the train, grow, then shrink away */
const SteamPuffs: React.FC<{
  at: V3;
  t: number;
  n?: number;
  life?: number;
  back?: number;
  rise?: number;
}> = ({ at, t, n = 14, life = 1.9, back = 3.2, rise = 1.3 }) => {
  /* v13: real steam - soft lumpy clumps (no ink), born at irregular moments, of very different sizes, that swell, merge and thin out */
  const set = useMemo(
    () =>
      [0, 1, 2].map((v) =>
        softTwin(
          new THREE.InstancedMesh(lumpGeo(v + 7), dustMat('#c4cad8'), n),
          '#c4cad8'
        )
      ),
    [n]
  );
  const o = new THREE.Object3D(),
    c = new THREE.Color(),
    grey = new THREE.Color('#e4e6ec');
  set.forEach((im, v) => {
    (im.material as THREE.ShaderMaterial).uniforms.uH.value = at[1] + 3;
    (im.material as THREE.ShaderMaterial).uniforms.uSun.value.set(
      0.4,
      0.9,
      0.5
    );
    for (let j = 0; j < n; j++) {
      const i = j * 3 + v,
        L = life * (0.75 + 0.5 * hash(i * 1.7)),
        off = hash(i * 2.3) * L + Math.floor(hash(i * 9.7) * 3) * 0.13;
      const age = (((t + off) % L) + L) % L,
        k = age / L,
        big = 0.55 + 1.1 * hash(i * 3.1) * hash(i * 4.9 + 1);
      const sz =
        big *
        (0.22 + 0.8 * Math.sqrt(k)) *
        (k > 0.7
          ? Math.max(0, 1 - ((k - 0.7) / 0.3) * 0.65)
          : k < 0.08
            ? 0.35 + (0.65 * k) / 0.08
            : 1);
      o.position.set(
        at[0] -
          back * age * (0.8 + 0.4 * hash(i * 5.3)) +
          0.35 * (hash(i * 6.1) - 0.5),
        at[1] + rise * age * (1 - 0.3 * k) + 0.4 * (hash(i * 7.3) - 0.3) * k,
        at[2] + (hash(i * 8.1) - 0.5) * 0.7 * (0.3 + k)
      );
      o.rotation.set(i, t * 0.4 + i * 2, 0);
      o.scale.set(sz * (1.1 + 0.3 * hash(i)), sz * 0.85, sz);
      o.updateMatrix();
      im.setMatrixAt(j, o.matrix);
      im.setColorAt(j, c.set('#fbfbf8').lerp(grey, Math.min(1, k * 1.2)));
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
  });
  return (
    <>
      {set.map((im, v) => (
        <primitive key={v} object={im} />
      ))}
    </>
  );
};
/** v4: glowing embers drifting up and across past the camera (FX layer, never inked); deterministic, loops every 6 s */
const Embers: React.FC<{
  c: V3;
  t: number;
  n?: number;
  r?: number;
  sc?: number;
}> = ({ c, t, n = 70, r = 4, sc = 1 }) => {
  const g = useMemo(() => {
    const im = new THREE.InstancedMesh(
      new THREE.SphereGeometry(1, 6, 4),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#ffb25a').multiplyScalar(2.2),
        toneMapped: false,
        fog: false,
      }),
      n
    );
    im.frustumCulled = false;
    im.layers.set(LAYER_FX);
    return im;
  }, [n]);
  const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const ph = (((t / 6 + hash(i * 3.1)) % 1) + 1) % 1,
      a = hash(i * 1.7) * 6.28,
      rr = r * (0.3 + 0.7 * hash(i * 5.9));
    o.position.set(
      c[0] + Math.cos(a) * rr - 1.5 + 3 * ph + 0.15 * Math.sin(t * 2 + i),
      c[1] - 0.6 + 3.4 * ph + 0.1 * Math.sin(t * 3 + i * 2),
      c[2] + Math.sin(a) * rr
    );
    o.scale.setScalar(sc * (0.012 + 0.018 * hash(i * 7.3) * (1 - ph * 0.6)));
    o.updateMatrix();
    g.setMatrixAt(i, o.matrix);
  }
  g.instanceMatrix.needsUpdate = true;
  return <primitive object={g} />;
};
/** v8: the blast front sweeping down the street just before it lifts him: a bright ground line + a faint shimmering air wall
 *  (an arc of a ring centred on the hypocentre, so it reads as a straight front at street scale). r = its radius now */
const ShockFront: React.FC<{ c: V3; r: number; k: number }> = ({ c, r, k }) => {
  const m = useMemo(() => {
    const g = new THREE.Group();
    const line = new THREE.Mesh(
      new THREE.RingGeometry(0.9965, 1.0, 512, 1),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#fff2d8').multiplyScalar(1.6),
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
        fog: false,
      })
    );
    line.rotation.x = -Math.PI / 2;
    line.name = 'line';
    g.add(line);
    const cv = document.createElement('canvas');
    cv.width = 4;
    cv.height = 64;
    const x = cv.getContext('2d')!;
    const gr = x.createLinearGradient(0, 0, 0, 64);
    gr.addColorStop(0, 'rgba(255,240,220,0)');
    gr.addColorStop(0.55, 'rgba(255,236,210,0.35)');
    gr.addColorStop(1, 'rgba(255,230,200,0.9)');
    x.fillStyle = gr;
    x.fillRect(0, 0, 4, 64);
    const tx = new THREE.CanvasTexture(cv);
    tx.colorSpace = THREE.SRGBColorSpace;
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 1, 1, 512, 1, true),
      new THREE.MeshBasicMaterial({
        map: tx,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
        side: THREE.DoubleSide,
        fog: false,
      })
    );
    wall.name = 'wall';
    g.add(wall);
    g.traverse((o) => {
      o.frustumCulled = false;
      o.layers.set(LAYER_FX);
    });
    return g;
  }, []);
  m.position.set(c[0], 0.04, c[2]);
  m.visible = k > 0.01;
  const line = m.getObjectByName('line') as THREE.Mesh,
    wall = m.getObjectByName('wall') as THREE.Mesh;
  line.scale.set(r, r, 1);
  (line.material as THREE.MeshBasicMaterial).opacity = 0.9 * k;
  wall.scale.set(r, 2.4, r);
  wall.position.y = 1.2;
  (wall.material as THREE.MeshBasicMaterial).opacity = 0.22 * k;
  return <primitive object={m} />;
};
/** v4: loose sheets blown up off the desks / sill by the second blast, fluttering toward the camera (tt = s since the wave) */
const Papers: React.FC<{ tt: number; n?: number }> = ({ tt, n = 26 }) => {
  const g = useMemo(() => {
    const im = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.21, 0.28),
      new THREE.MeshToonMaterial({ map: paperTex(), side: THREE.DoubleSide }),
      n
    );
    im.frustumCulled = false;
    return im;
  }, [n]);
  const o = new THREE.Object3D(),
    k = Math.max(0, tt);
  for (let i = 0; i < n; i++) {
    const d = Math.max(0, k - 0.25 * hash(i * 2.3)),
      up = 1.6 * (1 - Math.exp(-d * 2.2)) - 0.25 * d * d * 0.3;
    o.position.set(
      499.0 + 4.6 * hash(i * 1.1) + 0.25 * Math.sin(d * 3 + i),
      0.95 + 0.3 * hash(i * 4.4) + up,
      -4.6 + 0.6 * hash(i * 9.1) + 1.7 * (1 - Math.exp(-d * 1.6))
    );
    o.rotation.set(
      d * (2 + 3 * hash(i * 3.3)) - 1.2,
      d * (1.5 + 2 * hash(i * 6.6)),
      0.6 * Math.sin(d * 4 + i)
    );
    o.scale.setScalar(d > 0 ? 1 : 0.001);
    o.updateMatrix();
    g.setMatrixAt(i, o.matrix);
  }
  g.instanceMatrix.needsUpdate = true;
  return <primitive object={g} />;
};
/** smoke columns over the burning city */
const CitySmoke: React.FC<{ t: number; n?: number }> = ({ t, n = 6 }) => (
  <>
    {Array.from({ length: n }, (_, i) => {
      const x = -40 - hash(i, 3) * 200,
        z = -40 + (hash(i, 5) - 0.5) * 70;
      return (
        <Smoke
          key={i}
          at={[x, 4, z]}
          t={t + i * 1.3}
          scale={5 + 4 * hash(i, 7)}
          dark={0.7}
          rise={3.2}
          drift={[1.4, 0, 0.2]}
          n={26}
          seed={i + 2}
        />
      );
    })}
  </>
);
/** fires in the houses along the cross street (left / right rows) + far city */
const FIRE_AT: [V3, number][] = [
  [[-34, 2.2, -45.2], 3.2],
  [[-52, 2.4, -34.6], 4.2],
  [[-78, 3, -45.5], 5],
  [[-104, 3, -34], 6],
  [[-150, 4, -52], 9],
  [[-200, 5, -28], 11],
  [[-120, 4, -80], 10],
  [[-60, 4, -90], 8],
];
const CityFire: React.FC<{
  t: number;
  k?: number;
  near?: boolean;
  smoke?: boolean;
}> = ({ t, k = 1, near = true, smoke = true }) => (
  <>
    {FIRE_AT.filter((_, i) => near || i > 1).map(([p, s], i) => (
      <Fire
        key={i}
        at={p}
        t={t + i * 0.7}
        size={s * k}
        seed={i + 2}
        smoke={smoke && i >= 4 && i % 2 === 0}
      />
    ))}
  </>
); /* v7: smoke off in the hook/echo - its puff column read as a 2nd stacked-ball stem beside the cloud */
/** rubble + litter on the street after the wave (tiles, boards, paper) */
const Rubble: React.FC<{ c: V3; seed?: number }> = ({ c, seed = 1 }) => {
  const g = useMemo(
    () =>
      cached('rubble' + seed, () => {
        const grp = new THREE.Group(),
          m = cityMats(),
          geo = new THREE.BoxGeometry(1, 1, 1),
          n = 260,
          o = new THREE.Object3D();
        const cols = ['#4a5060', '#8a6040', '#f2ecdc', '#6a4a30', '#a89a88'];
        for (let k = 0; k < cols.length; k++) {
          const im = new THREE.InstancedMesh(
            geo,
            new THREE.MeshToonMaterial({ color: cols[k] }),
            n / cols.length
          );
          let j = 0;
          for (let i = k; i < n; i += cols.length) {
            const x = c[0] + (hash(i, seed) - 0.5) * 24,
              z = c[2] + (hash(i, seed + 1) - 0.5) * 6;
            o.position.set(x, 0.03, z);
            o.rotation.set(
              0,
              hash(i, seed + 2) * 6,
              (hash(i, seed + 3) - 0.5) * 0.4
            );
            const s =
              k === 0
                ? [0.32, 0.05, 0.26]
                : k === 1 || k === 3
                  ? [0.9 + hash(i, 9), 0.07, 0.14]
                  : k === 2
                    ? [0.22, 0.01, 0.3]
                    : [0.35, 0.18, 0.3];
            o.scale.set(s[0], s[1], s[2]);
            o.updateMatrix();
            im.setMatrixAt(j++, o.matrix);
          }
          im.castShadow = true;
          im.receiveShadow = true;
          im.frustumCulled = false;
          grp.add(im);
        }
        void m;
        return grp;
      }),
    [seed]
  );
  return <primitive object={g} />;
};
/** world-locked full-screen white (in front of the camera, drawn last) */
const WhiteOut: React.FC<{ cam: THREE.Vector3; k: number; col?: string }> = ({
  cam,
  k,
  col = '#fffaf2',
}) => {
  const m = useMemo(() => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.4, 16, 12),
      new THREE.MeshBasicMaterial({
        color: col,
        side: THREE.BackSide,
        transparent: true,
        depthTest: false,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      })
    );
    mesh.renderOrder = 9999;
    mesh.frustumCulled = false;
    mesh.layers.set(LAYER_FX);
    return mesh;
  }, [col]);
  m.position.copy(cam);
  (m.material as THREE.MeshBasicMaterial).opacity = cl(k);
  m.visible = k > 0.003;
  return <primitive object={m} />;
};
/** ringing-ear squiggles beside the head (3 wavy arcs pulsing outward) */
const Ringing: React.FC<{
  p: V3;
  t: number;
  cam: THREE.Vector3;
  side?: number;
}> = ({ p, t, cam, side = -1 }) => {
  const g = useMemo(() => {
    const grp = new THREE.Group(),
      m = new THREE.MeshBasicMaterial({
        color: '#fff6c8',
        transparent: true,
        depthTest: false,
        fog: false,
        toneMapped: false,
      });
    const ink = new THREE.MeshBasicMaterial({
      color: '#241726',
      transparent: true,
      depthTest: false,
      fog: false,
    });
    for (let i = 0; i < 3; i++) {
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= 24; k++) {
        const a = -0.8 + (k / 24) * 1.6;
        const r = 0.1 + i * 0.07 + 0.012 * Math.sin(k * 1.6);
        pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0));
      }
      const c = new THREE.CatmullRomCurve3(pts);
      const a = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.009, 5), ink),
        b = new THREE.Mesh(new THREE.TubeGeometry(c, 40, 0.0055, 5), m);
      a.renderOrder = 900;
      b.renderOrder = 901;
      grp.add(a, b);
    }
    grp.traverse((o) => {
      o.frustumCulled = false;
      o.layers.set(LAYER_FX);
    });
    return grp;
  }, []);
  const toCam = new THREE.Vector3(cam.x - p[0], 0, cam.z - p[2]).normalize(),
    right = new THREE.Vector3(toCam.z, 0, -toCam.x);
  g.position.set(
    p[0] + right.x * side * 0.44,
    p[1] + 0.02,
    p[2] + right.z * side * 0.44
  );
  g.lookAt(cam.x, p[1], cam.z);
  if (side > 0) g.rotateY(Math.PI);
  g.children.forEach((c, i) => {
    const ph = (t * 2.2 + i / 3) % 1;
    c.scale.setScalar(0.85 + 0.35 * ph);
    ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = Math.sin(
      Math.PI * ph
    );
  });
  return <primitive object={g} />;
};
/** dust haze puffs drifting across the street after the blast */
const Dust: React.FC<{ c: V3; t: number; n?: number; s?: number }> = ({
  c,
  t,
  n = 10,
  s = 1.3,
}) => (
  <Smoke
    at={c}
    t={t}
    scale={s}
    dark={0.15}
    rise={0.25}
    drift={[0.35, 0, 0.05]}
    n={n}
    seed={9}
  />
);

// ------------------------------------------------------------------------------------ per take
export const SetBefore: React.FC<Props> = ({ f, st, cam, vel }) => {
  paintInjuries();
  const n = beatAt(f),
    t = f / 30;
  const hiro = (o: { clock?: boolean; yard?: boolean } = {}) => (
    <>
      <Hiro />
      {o.yard !== false && <Yard p={[0, 0, -122]} ry={0} />}
      {o.clock !== false && <StreetClock p={CLOCK_P} h={8} m={15} />}
    </>
  );
  const cloud = (tt: number, S = 58) => (
    <MushroomCloud at={HYPO} t={tt} S={S} wave={69} />
  );
  switch (n) {
    case 'hook':
    case 'echo':
    case 'echo2':
      return (
        <>
          {hiro({ clock: false })}
          {cloud(40)}
          <CityFire t={t} k={0.8} smoke={false} />
          <Rubble c={[-14, 0, JUNC[2]]} />
          <WreckDress t={t} />
          <Embers
            c={[JUNC[0] + 0.4, 1.2, JUNC[2] + 0.3]}
            t={n === 'echo2' ? t - 61.0 + 0 : t}
            r={2.0}
            sc={0.65}
          />{' '}
          {/* v8: behind him (was between him and the lens), smaller */}
        </>
      );
    case 'train': {
      const dx =
        -TRAIN.v *
        (t - 1.7) *
        1.8; /* v9: the hills + rails scroll by visibly */
      return (
        <>
          <Coast dx={dx} />
          <TrainScenery dx={dx} t={t} />
          <Train p={TRAIN.p} n={2} />
          <group position={TRAIN.p}>
            {PASSENGERS.map(([i, k]) => (
              <WindowFrame key={i * 10 + k} i={i} k={k} />
            ))}
          </group>
          <Smoke
            at={[TRAIN.p[0] - 1.5, TRAIN.p[1] + 4.4, TRAIN.p[2]]}
            t={t}
            scale={0.9}
            dark={0.35}
            rise={2.0}
            drift={[-TRAIN.v * 0.55, 0, 0.2]}
            n={30}
            seed={4}
          />
        </>
      );
    }
    case 'km': {
      /* v15: art-directed aerial - clear warm morning light, varied roofs, trees, bridges; the WHOLE cloud + his pin framed inside the margins */
      const ring = sm(21.71, 22.31, t),
        line = sm(21.95, 22.5, t),
        walk = sm(23.75, 24.0, t),
        a0 = 0;
      return (
        <>
          <SkyGrad t={t} top="#0a36a8" mid="#3f7fe0" hor="#d2def0" R={447} />
          {hiro({ clock: false })}
          <AerialDress />
          <MushroomCloud
            at={HYPO}
            t={t - T0 + 1.6}
            S={46}
            wave={0}
            burn={1.2}
            smoky={1}
          />
          <CloudGlow at={HYPO} t={t - T0 + 1.6} S={46} hot={1} />
          <CloudShadow at={[HYPO[0] + 70, 0, HYPO[2] + 4]} r={95} op={0.6} />
          <GroundRing c={HYPO} r={JUNC[0] - HYPO[0]} k={ring} a0={a0} />
          <GroundLine a={HYPO} b={JUNC} k={line} />
          <Pin p={JUNC} k={sm(22.35, 22.55, t)} s={7} />
          <Tag
            p={[JUNC[0] + 3, 14, JUNC[2] - 18]}
            text="HIM"
            bg="#2f6fd8"
            k={sm(22.4, 22.62, t)}
          />
          <Tag
            p={[JUNC[0] - 75, 8, JUNC[2] + 28]}
            text="3 KM"
            k={line}
            h={0.075}
          />
          <Tag
            p={[JUNC[0] - 90, 6, JUNC[2] - 32]}
            text="30 MIN WALK"
            bg="#2f6fd8"
            k={walk}
            h={0.055}
          />
        </>
      );
    }
    case 'km2': {
      /* v15: clear aerial over Nagasaki from behind the office: the whole cloud over the valley, the harbour + ships, the ring + line to the OFFICE pin */
      const OFF: V3 = [500, 0, 0],
        ring = sm(48.92, 49.42, t),
        line = sm(49.0, 49.4, t),
        a0 = Math.atan2(-(OFF[2] - NAGA_HYPO[2]), OFF[0] - NAGA_HYPO[0]);
      return (
        <>
          <SkyGrad t={t} top="#0a36a8" mid="#3f7fe0" hor="#d2def0" R={447} />
          <Office day={9} clock={[11, 2]} hideClock />
          <Harbour o={[500, 0, -5]} bluff />
          <NagaView />
          <NagaFore />
          <MushroomCloud
            at={NAGA_HYPO}
            t={t - T1 + 1.5}
            S={50}
            wave={0}
            burn={1.2}
            smoky={1}
            skirtK={0}
          />
          <CloudGlow at={NAGA_HYPO} t={t - T1 + 1.5} S={50} hot={1} />
          <GroundRing
            c={[NAGA_HYPO[0], 0, NAGA_HYPO[2]]}
            r={Math.hypot(OFF[0] - NAGA_HYPO[0], OFF[2] - NAGA_HYPO[2])}
            k={ring}
            a0={a0}
          />
          <GroundLine a={[NAGA_HYPO[0], 0, NAGA_HYPO[2]]} b={OFF} k={line} />
          <OfficeRoof />
          <Pin p={[OFF[0], 7.0, OFF[2]]} k={1} s={5.2} />
          <Tag
            p={[OFF[0] + 14, 2, OFF[2] - 6]}
            text="OFFICE"
            bg="#2f6fd8"
            k={sm(48.9, 49.1, t)}
            h={0.06}
          />
          <Tag
            p={[
              (OFF[0] + NAGA_HYPO[0]) / 2 + 40,
              10,
              (OFF[2] + NAGA_HYPO[2]) / 2,
            ]}
            text="3 KM"
            k={line}
            h={0.075}
          />
        </>
      );
    }
    case 'map1':
    case 'sent':
    case 'home':
      return (
        <>
          <MapTable p={MAPT} s={mapState(n, t)} />
          {n === 'sent' && (
            <DotIris
              t={t}
              u={0.505}
              v={-0.71}
              cut={9.717}
              a="#d83a30"
              b="#efe3c6"
            />
          )}
          {n === 'home' && (
            <DotIris
              t={t}
              u={-0.728}
              v={0.36}
              cut={34.745}
              a="#d83a30"
              b="#efe3c6"
            />
          )}
          {/* v5: a big desk-wood floor under the map table, so a wider map framing never shows black void */}
          <mesh
            position={[MAPT[0], MAPT[1] + 0.002, MAPT[2]]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[40, 40]} />
            <meshBasicMaterial color="#c3c8ef" toneMapped={false} />
          </mesh>
        </>
      );
    case 'name':
    case 'ships':
    case 'office':
    case 'walkin':
    case 'boss':
    case 'says':
    case 'laughs':
    case 'window': {
      const day =
        n === 'name' || n === 'ships'
          ? 1
          : n === 'office'
            ? t < CALA[0]
              ? 6
              : t < CALA[1]
                ? 7
                : t < CALA[2]
                  ? 8
                  : 9
            : 9;
      const flipK =
        n === 'office'
          ? (CALA.map((a) => cl((t - a) / 0.13)).find((k) => k > 0 && k < 1) ??
            0)
          : 0;
      const glow =
        n === 'window'
          ? Math.max(0.4 * sm(46.5, 47.2, t), sm(T1 - 0.03, T1 + 0.03, t)) *
              (1 - sm(T1 + 0.2, T1 + 0.3, t)) +
            0.3 * sm(T1 + 0.2, T1 + 0.45, t)
          : 0; /* v10: a hot afterglow stays in the window after the flash */ /* v9: the window glow BUILDS 46.5-47.2 before the flash */
      return (
        <>
          <Office
            day={n === 'name' || n === 'ships' ? 0 : day}
            flip={flipK}
            glow={glow}
            clock={n === 'name' || n === 'ships' ? [9, 40] : [11, 2]}
          />
          <Harbour o={[500, 0, -5]} />
          {n === 'walkin' && <OfficeDress />}
          {(n === 'boss' ||
            n === 'says' ||
            n === 'laughs' ||
            (n === 'window' && t < T1)) && <LampPool />}
          {n === 'window' && t > T1 && (
            <MushroomCloud at={NAGA_HYPO} t={t - T1} S={50} wave={0} />
          )}
          {n === 'window' && <Papers tt={t - T1 - 0.1} />}
          {n === 'window' && (
            <WhiteOut2
              t={t}
              k={sm(T1 - 0.03, T1 + 0.02, t) * (1 - sm(T1 + 0.2, T1 + 0.3, t))}
            />
          )}
          {n === 'window' && t > T1 && (
            <MushroomCloud at={[478, -2, -80]} t={t - T1 + 3} S={14} wave={0} />
          )}
        </>
      ); /* v5: HARD white for 0.2 s, gone in 3 frames - no milky fog */
    }
    // the SAME cloud design as Hiroshima (S 58), shown already risen (t + 3.5 s) so it reads at once; seen through the office window
    case 'flash2':
      return (
        <>
          <Office day={9} clock={[11, 2]} hideClock />
          <Harbour o={[500, 0, -5]} bluff />
          <NagaView />
          <MushroomCloud at={NAGA_HYPO} t={t - T1 + 8} S={58} wave={0} />
          {/* v6: no papers in the exterior (read as falling slats) */}
          <FlashSprite
            at={[NAGA_HYPO[0], 60, NAGA_HYPO[2]]}
            k={0.3 * (1 - sm(T1 + 0.9, T1 + 1.6, t))}
            size={260}
          />
        </>
      );
    case 'up':
      return (
        <>
          <Office day={9} wrecked clock={[11, 2]} />
          <Harbour o={[500, 0, -5]} />
          {/* v9: the aftermath through the blown-out window - the cloud rising over the harbour, smoke columns, fires on the far shore */}
          <MushroomCloud at={[506, -6, -900]} t={t - T1 + 8} S={58} wave={0} />
          <Smoke
            at={[488, 0, -70]}
            t={t}
            scale={5}
            dark={0.75}
            rise={2.6}
            seed={3}
          />
          <Smoke
            at={[515, 0, -95]}
            t={t + 2}
            scale={6}
            dark={0.7}
            rise={2.4}
            seed={5}
          />
          <Smoke at={[500, 0, -140]} t={t + 4} scale={8} dark={0.65} seed={8} />
          <Fire at={[492, 1, -60]} t={t} size={5} seed={4} smoke={false} />
          <Fire
            at={[512, 1, -80]}
            t={t + 0.5}
            size={6}
            seed={9}
            smoke={false}
          />
        </>
      );
    case 'calendar':
      return <Lodge lid={1} day={6} />;
    case 'clock':
    case 'hears':
    case 'white': {
      const pl = planePt(t);
      return (
        <>
          {n !== 'white' && <SkyGrad t={t} />}
          {hiro()}
          <SkyClouds
            c={[-120, 0, -120]}
            n={16}
            spread={460}
            y={300}
            size={1.6}
          />
          {n !== 'clock' && <B29 p={pl} ry={0} />}
          {n === 'white' && (
            <FlashSprite
              at={[HYPO[0], 400, HYPO[2]]}
              k={sm(T0 - 0.06, T0, t)}
              size={900}
            />
          )}
          {n === 'white' && (
            <>
              {/* v8: the sky behind him blooms + a warm glow off the street onto him, 4-5 frames before the white-out */}
              <FlashSprite
                at={[HEARS[0] - 1, 26, HEARS[2] + 40]}
                k={sm(T0 - 0.32, T0 - 0.02, t)}
                size={300}
              />
              <FlashSprite
                at={[HEARS[0] + 0.5, 7, HEARS[2] + 14]}
                k={0.8 * sm(T0 - 0.29, T0 - 0.02, t)}
                size={22}
              />
              <pointLight
                position={[HEARS[0] + 0.2, 2.3, HEARS[2] + 1.3]}
                color={'#fff4dc'}
                intensity={160 * sm(T0 - 0.32, T0 - 0.02, t)}
                distance={6}
                decay={2}
              />
              <CamBloom t={t} />
              <Glare t={t} />
              <WhiteOut2 t={t} />
            </>
          )}
        </>
      );
    }
    case 'bomber': {
      const pl = planePt(t),
        gl =
          Math.max(0, 1 - Math.abs(t - 18.15) / 0.25) +
          Math.max(0, 1 - Math.abs(t - 19.79) / 0.2) * 0.6;
      return (
        <>
          <SkyGrad t={t} />
          {hiro()}
          <SkyClouds
            c={[-120, 0, -120]}
            n={16}
            spread={460}
            y={300}
            size={1.6}
          />
          <B29 p={pl} glint={gl} />{' '}
          {/* v14: merged into the street take - same set (clock stays) */}
          {t > CHUTE_T &&
            [0, 1].map((k) => (
              <Parachute
                key={k}
                p={chutePt(t, k)}
                open={chuteOpen(t, k)}
                swing={0.12 * Math.sin(t * 2.4 + k)}
                s={1.3}
              />
            ))}
        </>
      );
    }
    case 'blast': {
      /* v12: the shock wave is a VISIBLE rolling wall: dark-brown billows with a bright sunlit leading edge, roof tiles + planks
                         flying in it, sweeping up the street from the cloud side; it reaches him at 25.88 and swallows the lens by 25.95 (cut at 26.07 inside the dust) */
      const uF = cl((t - 25.3) / 0.62),
        front =
          JUNC[0] +
          0.35 -
          45.35 * (1 - uF) ** 2.2 +
          0.9 *
            Math.max(
              0,
              t - 25.92
            ); /* v14: the edge decelerates into him (no 2-frame jump at the clamp) */ /* v13: the edge stops just past him; the lens is swallowed by the soft veil, never by giant clumps */
      return (
        <>
          {hiro({ clock: false })}
          <MushroomCloud at={HYPO} t={t - T0} S={58} wave={69} waveMax={305} />
          {t > 25.3 && (
            <>
              <DustBillows
                front={front}
                len={34}
                z0={JUNC[2] - 5}
                z1={JUNC[2] + 3.2}
                h={9.5}
                t={t}
                n={420}
                rs={0.6}
                lead={1}
                keep={t < 25.84 ? [JUNC[0], JUNC[2], 0.9] : undefined}
              />
              <WallShadow
                front={front}
                z={JUNC[2] - 0.9}
                w={8.5}
                len={4}
                op={sm(25.3, 25.5, t)}
              />
              <Grit
                x0={front}
                z0={JUNC[2] - 3}
                z1={JUNC[2] + 1.2}
                t={t}
                n={150}
                op={sm(25.45, 25.65, t)}
              />
              <DustVeil t={t} k={0.92 * sm(25.84, 25.94, t)} />
            </>
          )}{' '}
          /* v18: the dust closes OVER him in 3 frames - covered, not a slow
          see-through fade */
          {t > 25.3 && (
            <Debris
              at={[JUNC[0] - 22, 0.2, JUNC[2] + 0.3]}
              dir={[1, 0.1, 0]}
              t={(t - 25.3) * 2.7}
              n={70}
              spread={3.5}
            />
          )}
        </>
      );
    }
    case 'thrown': {
      const hit =
        t -
        26.14; /* v12: the shot STARTS inside the dust wall (same colour as the blast's last frames); the rubble is already lying in the street under it and is revealed as the dust clears (26.1-26.7) - nothing pops */
      const clear = 1 - sm(26.2, 26.95, t),
        go = 1 - clear,
        lit = 1 - 0.5 * sm(26.2, 26.85, t);
      return (
        <>
          {hiro({ clock: false })}
          <MushroomCloud at={HYPO} t={t - T0} S={58} wave={0} />
          {hit > -0.3 && (
            <Debris
              at={[JUNC[0], 0, JUNC[2]]}
              dir={[1, 0, 0]}
              t={hit + 0.3}
              n={90}
              spread={5}
            />
          )}
          {
            clear > 0.002 && (
              <>
                <DustBillows
                  front={JUNC[0] + 3.4 - 6 * go}
                  len={16}
                  z0={JUNC[2] - 7 - 5 * go}
                  z1={JUNC[2] - 2.6 - 5 * go}
                  h={5}
                  t={t}
                  n={200}
                  rs={0.6}
                  k={0.6 + 0.4 * clear}
                  lit={lit}
                />
                <DustBillows
                  front={JUNC[0] + 3.4 - 6 * go}
                  len={16}
                  z0={JUNC[2] + 0.9 + 5 * go}
                  z1={JUNC[2] + 4 + 5 * go}
                  h={5}
                  t={t + 3}
                  n={160}
                  rs={0.6}
                  k={0.6 + 0.4 * clear}
                  lit={lit}
                />
                <DustBillows
                  front={JUNC[0] - 1.5 - 14 * go}
                  len={18}
                  z0={JUNC[2] - 2.6}
                  z1={JUNC[2] + 0.9}
                  h={5}
                  t={t + 5}
                  n={140}
                  rs={0.6}
                  k={0.6 + 0.4 * clear}
                  lit={lit}
                />
                <Grit
                  x0={JUNC[0] + 2}
                  z0={JUNC[2] - 3}
                  z1={JUNC[2] + 1}
                  t={t}
                  n={60}
                  op={clear}
                />
                <DustVeil t={t} k={0.92 * (1 - sm(26.08, 26.42, t))} /> /* v12:
                the dust ROLLS ON (out to the sides + down the street), it never
                shrinks into balls */
              </>
            ) /* flanks + the wall behind him; the lane between lens and him stays clear */
          }
          <DustWall
            front={JUNC[0] - 0.5 + 9 * (t - 26.077)}
            len={30}
            z0={JUNC[2] - 12}
            z1={JUNC[2] - 4}
            h={4.5}
            t={t}
            n={170}
            rs={0.42}
          />
          <DustWall
            front={JUNC[0] - 0.8 + 7 * (t - 26.077)}
            len={14}
            z0={JUNC[2] - 2.4}
            z1={JUNC[2] - 1.5}
            h={0.3}
            t={t}
            n={40}
            rs={0.22}
          />
          <Rubble c={[JUNC[0] + 6, 0, JUNC[2]]} seed={2} />
          <WreckDress t={t} smoke={hit > 0.6} />
        </>
      );
    }
    case 'ears': {
      const h = pt(st, 'tsutomuBurn', f, cam, vel, 'head');
      return (
        <>
          {hiro({ clock: false })}
          {cloud(t - T0)}
          <CityFire t={t} k={0.7} />
          <Rubble c={[JUNC[0] - 4, 0, JUNC[2]]} seed={2} />
          <WreckDress t={t} />
          {h && t > 27.83 && t < 28.57 && (
            <Ringing p={h} t={t} cam={cam} side={-1} />
          )}
        </>
      );
    }
    case 'fire':
      return (
        <>
          {hiro({ clock: false })}
          {cloud(t - T0)}
          <CityFire t={t} k={1.1} />
          <FireDress t={t} />
          <CitySmoke t={t} />
          <Rubble c={[JUNC[0] - 4, 0, JUNC[2]]} seed={2} />
          <WreckDress t={t} />
        </>
      );
    case 'station':
      return (
        <>
          <Station />
          <Train p={STATION_TRAIN} n={2} />
          <Smoke
            at={[
              STATION_TRAIN[0] - 1.5,
              STATION_TRAIN[1] + 4.4,
              STATION_TRAIN[2],
            ]}
            t={t}
            scale={0.9}
            dark={0.3}
            rise={1.4}
            drift={[0.4, 0, -0.4]}
            n={30}
            seed={6}
          />
        </>
      );
    case 'old':
    case 'cert':
      return <OldRoom candles={1} />;
  }
  return null;
};
export const SetAfter: React.FC<Props> = ({ f, cam }) => {
  const n = beatAt(f),
    t = f / 30;
  // the sky turns white: ramps up from 20.98, full white from 21.30 to the cut (21.745 -> flash cut): 0.45 s full white
  /* v9: the 'white' white-out is WhiteOut2 (depth-writing, so the ink pass draws no ghost figure through it) */
  if (n === 'window')
    return (
      <WhiteOut
        cam={cam}
        k={0.3 * sm(T1 - 0.02, T1 + 0.08, t) * (1 - sm(T1 + 0.25, T1 + 0.7, t))}
      />
    );
  return null;
};
void OFFICE;
void B29;

/* v9 flash 1: the sky right BEHIND him (whatever the lens sees) blooms white-yellow over ~5 frames, with a warm rim light on him;
   then a true full-frame white-out (no ghost figure) held until the cut to the map. */
const glowTex = (() => {
  let tx: THREE.Texture | null = null;
  return () => {
    if (tx) return tx;
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d')!;
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.35, 'rgba(255,255,255,0.75)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    tx = new THREE.CanvasTexture(c);
    return tx;
  };
})();
const CamBloom: React.FC<{ t: number }> = ({ t }) => {
  const sp = useMemo(() => {
    const s = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex(),
        color: '#ffe070',
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      })
    );
    s.frustumCulled = false;
    return s;
  }, []);
  const c = camAt(t),
    d = c.l.clone().sub(c.p).normalize(),
    k = sm(T0 - 0.3, T0 - 0.02, t);
  const at = c.p.clone().add(d.clone().multiplyScalar(5.5));
  at.y += 1.3;
  sp.position.copy(at);
  sp.scale.setScalar(11 * (0.25 + 1.1 * k));
  sp.renderOrder = 50;
  (sp.material as THREE.SpriteMaterial).opacity = Math.min(1, 1.6 * k);
  sp.visible = k > 0.003;
  const rim = c.p.clone().add(d.clone().multiplyScalar(3.2));
  rim.y += 1.2;
  return (
    <>
      <primitive object={sp} />
      <pointLight
        position={[rim.x, rim.y, rim.z]}
        color={'#ffe6a0'}
        intensity={60 * k}
        distance={5}
        decay={2}
      />
    </>
  );
};
/* the glare: a lens-front veil that is clear around his head + body and strong toward the frame edges / sky (the sky is
   painted in post where nothing is drawn, so an in-world sprite cannot brighten it) */
const glareTex = (() => {
  let tx: THREE.Texture | null = null;
  return () => {
    if (tx) return tx;
    const W = 128,
      H = 228,
      c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d')!,
      im = g.createImageData(W, H);
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const dx = (x / W - 0.5) / 0.36,
          dyH = (y / H - 0.45) / 0.2,
          dyB = y / H > 0.45 ? (y / H - 0.45) / 0.9 : 99;
        const dHead = Math.sqrt(dx * dx + dyH * dyH),
          dBody = Math.max(Math.abs((x / W - 0.5) / 0.3), dyB < 99 ? 0 : 99),
          d = Math.min(dHead, dBody);
        const a =
          Math.min(1, Math.max(0, (d - 1.0) / 0.9)) *
          (0.55 + 0.45 * (1 - y / H));
        const i = (y * W + x) * 4;
        im.data[i] = 255;
        im.data[i + 1] = 246;
        im.data[i + 2] = 205;
        im.data[i + 3] = Math.round(255 * a);
      }
    g.putImageData(im, 0, 0);
    tx = new THREE.CanvasTexture(c);
    return tx;
  };
})();
const Glare: React.FC<{ t: number }> = ({ t }) => {
  const m = useMemo(() => {
    const me = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: glareTex(),
        transparent: true,
        depthTest: false,
        depthWrite: false,
        fog: false,
        toneMapped: false,
      })
    );
    me.renderOrder = 9990;
    me.frustumCulled = false;
    return me;
  }, []);
  const c = camAt(t),
    d = c.l.clone().sub(c.p).normalize(),
    k = sm(T0 - 0.3, T0 - 0.02, t),
    dist = 0.3,
    h = 2 * dist * Math.tan(((c.fov ?? 50) * Math.PI) / 360);
  m.position.copy(c.p.clone().add(d.multiplyScalar(dist)));
  m.lookAt(c.p);
  m.scale.set((h * 1.05 * 540) / 960, h * 1.05, 1);
  (m.material as THREE.MeshBasicMaterial).opacity = 0.92 * k;
  m.visible = k > 0.003;
  return <primitive object={m} />;
};
const WhiteOut2: React.FC<{ t: number; k?: number }> = ({ t, k: kk }) => {
  const m = useMemo(() => {
    const me = new THREE.Mesh(
      new THREE.PlaneGeometry(4, 4),
      new THREE.MeshBasicMaterial({
        color: '#fffdf6',
        transparent: true,
        depthTest: false,
        depthWrite: true,
        fog: false,
        toneMapped: false,
      })
    );
    me.renderOrder = 9999;
    me.frustumCulled = false;
    return me;
  }, []);
  const c = camAt(t),
    d = c.l.clone().sub(c.p).normalize(),
    k = kk ?? sm(T0 - 0.035, T0 + 0.03, t);
  m.position.copy(c.p.clone().add(d.multiplyScalar(0.3)));
  m.lookAt(c.p);
  (m.material as THREE.MeshBasicMaterial).opacity = k;
  m.visible = k > 0.003;
  return <primitive object={m} />;
};

/* v10: scenery that visibly races past the train - telegraph poles + wires just behind the line (fast parallax above the roofs)
   and a near row of low green hills; plus a small grey steam wisp streaming back over the carriage roof */
const TrainScenery: React.FC<{ dx: number; t: number }> = ({ dx, t }) => {
  const g = useMemo(() => {
    const b = new Builder(),
      r = RNG(203),
      wood = '#6a4a32',
      X0 = TRAIN.p[0];
    for (let x = X0 - 200; x <= X0 + 120; x += 11) {
      // poles 4 m behind the track
      b.add(
        G.cyl,
        cityMats().flat,
        [x, 2.2, -4.2],
        [0.09, 6.4, 0.09],
        undefined,
        wood
      );
      b.box(
        cityMats().flat,
        [x, 5.0, -4.2],
        [0.05, 0.07, 1.3],
        undefined,
        wood
      );
    }
    for (const dy of [4.95, 4.6])
      b.box(
        cityMats().flat,
        [X0 - 40, dy, -4.2 - 0.45],
        [330, 0.025, 0.025],
        undefined,
        '#2a2422'
      ); // wires
    for (let i = 0; i < 40; i++) {
      const x = X0 - 220 + i * 9 + r() * 4;
      b.add(
        HILL_G,
        cityMats().hill,
        [x, 3, -26 - r() * 6],
        [15 + r() * 8, 15 + r() * 6, 10],
        undefined,
        i % 3 ? '#86b26c' : '#74a25e'
      );
    }
    return b.build({ ink: true });
  }, []);
  return (
    <>
      <primitive object={g} position={[dx, 0, 0]} />
      <SteamPuffs
        at={[PASS[0] + 5.2, 2.75, TRAIN.p[2] - 0.6]}
        t={t}
        n={10}
        life={2.4}
      />
    </>
  );
};

/** v10: a soft grey steam wisp (fuzzy sprites, no ink outline): puffs leave the emitter, stream back, grow and fade */
const Wisp: React.FC<{ at: V3; t: number; drift: number; col?: string }> = ({
  at,
  t,
  drift,
  col = '#cfcfd2',
}) => {
  const N = 16,
    life = 1.6;
  const sps = useMemo(
    () =>
      Array.from({ length: N }, () => {
        const sp = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTex(),
            color: col,
            transparent: true,
            depthWrite: false,
            fog: false,
          })
        );
        sp.layers.set(LAYER_FX);
        sp.frustumCulled = false;
        return sp;
      }),
    []
  );
  sps.forEach((sp, i) => {
    const ph = hash(i, 5),
      age = (t + ph * life) % life,
      k = age / life;
    sp.position.set(
      at[0] + drift * age,
      at[1] + 0.55 * age + 0.15 * Math.sin(i * 1.7 + age * 2),
      at[2] - 0.2 * age + (hash(i, 9) - 0.5) * 0.3
    );
    sp.scale.setScalar(0.35 + 1.4 * k);
    (sp.material as THREE.SpriteMaterial).opacity =
      0.55 * Math.min(1, k / 0.15) * (1 - k);
  });
  return (
    <>
      {sps.map((sp, i) => (
        <primitive key={i} object={sp} />
      ))}
    </>
  );
};

/** v10: push-INTO-the-dot - on km2 the OFFICE dot swells under the descending camera until it fills the frame, turning from
   map blue to the wrecked office's wall green, then a hard cut lands on the (green-walled) office: no whip, no dissolve */
const DotIris: React.FC<{
  t: number;
  u: number;
  v: number;
  cut: number;
  a: string;
  b: string;
}> = ({ t, u, v, cut, a, b }) => {
  const c = mapAt(u, v),
    k = sm(cut - 0.28, cut - 0.01, t),
    r = 0.014 + 0.24 * k * k;
  const col = new THREE.Color(a).lerp(
    new THREE.Color(b),
    sm(cut - 0.2, cut - 0.03, t)
  );
  return k <= 0 ? null : (
    <mesh
      position={[c[0], c[1] + 0.01, c[2]]}
      rotation={[-Math.PI / 2, 0, 0]}
      renderOrder={60}
    >
      <circleGeometry args={[r, 64]} />
      <meshBasicMaterial
        color={col}
        toneMapped={false}
        depthTest={false}
        fog={false}
      />
    </mesh>
  );
};

/** v11: Rick-density wreckage down the street (on the far / -x side of him, both kerbs): splintered beams propped at angles,
   roof-tile heaps, a bicycle on its side, a tipped handcart, a fallen pole + smoking timber ends */
function buildWreckDress(): THREE.Group {
  const b = new Builder(),
    r = RNG(77),
    m = cityMats().flat,
    X = JUNC[0],
    Z = JUNC[2];
  const wood = ['#5a3a24', '#4a3020', '#6a4630'],
    char = '#2a2220';
  for (let i = 0; i < 9; i++) {
    // splintered beams leaning on heaps / lying across
    const x = X - 1.5 - r() * 10,
      z = Z + (r() > 0.5 ? 1 : -1) * (1.3 + r() * 1.5),
      L = 1.6 + r() * 2.2,
      tilt = 0.15 + r() * 0.5;
    b.box(
      m,
      [x, 0.12 + Math.sin(tilt) * L * 0.4, z],
      [L, 0.16, 0.16],
      [0, r() * 3.1, tilt],
      i % 3 === 0 ? char : wood[i % 3]
    );
    b.add(
      G.prism,
      m,
      [x + Math.cos(tilt) * L * 0.5, 0.12 + Math.sin(tilt) * L * 0.9, z],
      [0.16, 0.22, 0.16],
      [0, 0, -1.2],
      wood[(i + 1) % 3]
    ); // splinter
  }
  for (let h = 0; h < 4; h++) {
    const cx = X - 2 - h * 2.6 - r(),
      cz = Z + (h % 2 ? 1.9 : -2.0); // roof-tile heaps
    for (let k = 0; k < 14; k++)
      b.box(
        m,
        [cx + (r() - 0.5) * 1.1, 0.04 + 0.05 * (k % 4), cz + (r() - 0.5) * 0.8],
        [0.32, 0.035, 0.26],
        [(r() - 0.5) * 0.6, r() * 3, (r() - 0.5) * 0.6],
        k % 3 ? '#3e4452' : '#555c6a'
      );
    b.box(m, [cx, 0.12, cz], [0.9, 0.24, 0.7], [0, r(), 0.1], '#7a6a5a');
  }
  {
    const bx = X - 3.2,
      bz = Z + 2.3,
      y = 0.06; // bicycle on its side
    for (const dx of [-0.48, 0.48])
      b.add(
        G.torus,
        m,
        [bx + dx, y, bz],
        [0.66, 0.66, 0.9],
        [Math.PI / 2, 0, 0],
        '#1e1e22'
      );
    b.tube(
      m,
      [bx - 0.48, y + 0.03, bz],
      [bx, y + 0.03, bz - 0.12],
      0.025,
      '#8a2a24'
    );
    b.tube(
      m,
      [bx, y + 0.03, bz - 0.12],
      [bx + 0.48, y + 0.03, bz],
      0.025,
      '#8a2a24'
    );
    b.tube(
      m,
      [bx - 0.05, y + 0.03, bz - 0.12],
      [bx + 0.3, y + 0.03, bz + 0.25],
      0.025,
      '#8a2a24'
    );
    b.tube(
      m,
      [bx + 0.42, y + 0.04, bz - 0.25],
      [bx + 0.42, y + 0.04, bz + 0.25],
      0.02,
      '#2a2a2a'
    );
  }
  {
    const cx = X - 6.2,
      cz = Z - 2.3; // tipped handcart: bed on its edge, one wheel up, shafts in the air
    b.box(m, [cx, 0.42, cz], [1.3, 0.08, 0.8], [0, 0.3, 1.1], '#8a6a44');
    b.box(m, [cx + 0.18, 0.4, cz], [1.3, 0.3, 0.05], [0, 0.3, 1.1], '#7a5a38');
    b.add(
      G.cyl,
      m,
      [cx - 0.15, 0.36, cz + 0.5],
      [0.72, 0.06, 0.72],
      [Math.PI / 2, 0, 0],
      '#4a3424'
    );
    b.add(
      G.cyl,
      m,
      [cx + 0.5, 0.9, cz - 0.35],
      [0.72, 0.06, 0.72],
      [Math.PI / 2, 0.3, 0],
      '#4a3424'
    );
    b.tube(
      m,
      [cx + 0.3, 0.7, cz + 0.2],
      [cx + 1.3, 1.4, cz + 0.4],
      0.035,
      '#6a4a30'
    );
    b.tube(
      m,
      [cx + 0.3, 0.7, cz - 0.3],
      [cx + 1.3, 1.4, cz - 0.1],
      0.035,
      '#6a4a30'
    );
  }
  b.tube(m, [X - 9, 0.05, Z - 2.8], [X - 4.5, 1.6, Z - 0.9], 0.1, '#4a3626'); // fallen telegraph pole leaning on the heap
  b.tube(
    m,
    [X - 4.6, 1.55, Z - 0.95],
    [X - 4.6, 1.85, Z - 1.6],
    0.04,
    '#3a2a1e'
  );
  return b.build({ ink: true });
}
const WreckDress: React.FC<{ t: number; smoke?: boolean }> = ({
  t,
  smoke = true,
}) => {
  const g = useMemo(() => cached('wreckdress', buildWreckDress), []);
  return (
    <>
      <primitive object={g} />
      {smoke && (
        <>
          <Wisp
            at={[JUNC[0] - 2.4, 0.4, JUNC[2] - 1.8]}
            t={t}
            drift={0.12}
            col="#6e6668"
          />
          <Wisp
            at={[JUNC[0] - 5.2, 0.35, JUNC[2] + 1.6]}
            t={t + 0.7}
            drift={0.1}
            col="#6e6668"
          />
          <Wisp
            at={[JUNC[0] - 8.5, 0.5, JUNC[2] - 2.0]}
            t={t + 0.3}
            drift={0.1}
            col="#6e6668"
          />
        </>
      )}
    </>
  );
};
