// KIT kampung (OKSIGEN): a roadside warung kopi in an Indonesian kampung - zinc roof on wooden posts, plank walls, counter
// with jars and sachet strips, wall clock, Dieng poster, bench, gerobak gorengan with a gas stove + LPG tube, the road with
// motorbikes, utility poles with sagging cables, houses with clay-tile roofs, banana trees and a coconut palm.
// Every moving part is a pure function of the props (seconds / 0..1 amounts), so any frame renders on its own.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Ink, rcToon, Glow } from '../royalcourt';
import { M, G, Tb } from '../royalcourt/mats';
import { LAYER_FX } from '../../look/post';
import {
  WARUNG,
  COUNTER,
  BENCH,
  CART,
  STOVE,
  KNOB,
  TUBE,
  CLOCK,
  CLOCK_R,
  POSTER,
  JAR,
  LEGEND,
  KERIPIK,
  CANDLE,
  ROAD,
  type V3,
} from './layout';
import {
  signTex,
  zincTex,
  plankTex,
  wallTex,
  tileTex,
  roadTex,
  yardTex,
  clockTex,
  posterTex,
  o2Tex,
  sachetTex,
  keripikTex,
  jarLabelTex,
  legendTex,
  gorenganTex,
  shopTex,
  leafTex,
  puffTex,
  wispTex,
} from './tex';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const rng = (s: number) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const fxRef = (o: THREE.Object3D | null) => {
  if (o) {
    o.layers.set(LAYER_FX);
    o.traverse((c) => c.layers.set(LAYER_FX));
  }
};
const basic = (o: THREE.MeshBasicMaterialParameters) => {
  const m = new THREE.MeshBasicMaterial(o);
  m.userData.noInk = true;
  return m;
};

let _m: ReturnType<typeof mk> | null = null;
const mk = () => {
  const T = (
    color: string,
    ink: string,
    map?: THREE.Texture,
    o: THREE.MeshToonMaterialParameters = {}
  ) => rcToon({ color, ink, ...(map ? { map } : {}), ...o });
  return {
    yard: T('#ffffff', '#6a5a40', yardTex()),
    road: T('#ffffff', '#202028', roadTex()),
    curb: T('#d8d4cc', '#5a5650'),
    plank: T('#ffffff', '#4a2a14', plankTex()),
    plankD: T('#ffffff', '#3a2010', plankTex('#a87848', 'd')),
    post: T('#8a5a32', '#2a160a'),
    zinc: T('#ffffff', '#3a4450', zincTex(), { side: THREE.DoubleSide }),
    fascia: T('#ffffff', '#6a2a1a', signTex()),
    counterWood: T('#6e4426', '#2a1406'),
    counterTop: T('#e8dcc4', '#5a4a30'),
    glass: (() => {
      const m = new THREE.MeshToonMaterial({
        color: '#cfe8f0',
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
      });
      m.userData.noInk = true;
      return m;
    })(),
    jarLid: T('#c8302c', '#4a0e0a'),
    kerupuk: T('#f4e2b0', '#8a6a30'),
    shelf: T('#9a6a3a', '#3a1e0a'),
    box1: T('#e8b830', '#5a3a08'),
    box2: T('#3f7ab8', '#10284a'),
    box3: T('#d0532f', '#4a1408'),
    box4: T('#f4f0e6', '#5a5040'),
    clockFace: T('#ffffff', '#2a2026', clockTex()),
    clockRim: T('#c8302c', '#4a0e0a'),
    hand: T('#2a2026', '#000000'),
    handS: T('#e2302c', '#4a0e0a'),
    poster: T('#ffffff', '#2a2026', posterTex()),
    bench: T('#a8703a', '#3a1e0a'),
    cartBody: T('#2f7f9a', '#0e2a3a'),
    cartTrim: T('#f2d040', '#5a4a08'),
    goreng: T('#ffffff', '#5a3a14', gorenganTex()),
    tire: T('#2a2a30', '#000000'),
    rim: T('#c8ccd4', '#3a3e46'),
    stoveBody: T('#3a3a44', '#0a0a10'),
    burner: T('#5a5a64', '#101016'),
    wok: T('#2e2e34', '#000000'),
    knob: T('#1a1a20', '#000000'),
    tubeG: T('#4aa84a', '#103a10'),
    hose: T('#e8502a', '#4a1408'),
    wallMint: T('#ffffff', '#2a5a4a', wallTex('#9ad8c0', 'mint')),
    wallPink: T('#ffffff', '#6a2a3a', wallTex('#f0b4c0', 'pink')),
    wallYel: T('#ffffff', '#6a5a1a', wallTex('#f2dc8a', 'yel')),
    wallBlue: T('#ffffff', '#1a3a5a', wallTex('#a8c8ec', 'blue')),
    tile: T('#ffffff', '#5a1a08', tileTex()),
    door: T('#7a4a2a', '#2a160a'),
    win: T('#3a4a6a', '#101828'),
    frame: T('#f6f0e0', '#5a5040'),
    fence: T('#f4f0e6', '#5a5040'),
    pole: T('#b8b4ac', '#3a3830'),
    cable: basic({ color: '#1a1a20' }),
    trunk: T('#8a7050', '#2a1e10'),
    palm: T('#6a8a3a', '#1e3010'),
    leaf: (() => {
      const m = rcToon({
        color: '#ffffff',
        map: leafTex(),
        transparent: true,
        alphaTest: 0.5,
        side: THREE.DoubleSide,
        ink: '#1e4a1a',
      });
      return m;
    })(),
    hill: T('#6aa04a', '#24401a'),
    hillFar: T('#8ab8a0', '#3a5a50'),
    sky: basic({ color: '#9fd0f2' }),
    skyH: basic({ color: '#f4ecd0' }),
    wax: T('#f6efe0', '#6a5a40'),
    saucer: T('#d8d0c0', '#5a5040'),
  };
};
export const KM = () => (_m ??= mk());

// ---------------------------------------------------------------- warung
export type WarungP = { clockSec: number };
export const Warung: React.FC<WarungP> = ({ clockSec }) => {
  const m = KM(),
    W = WARUNG,
    C = COUNTER,
    w = W.x1 - W.x0,
    cx = (W.x0 + W.x1) / 2;
  const roofLen = Math.hypot(W.front + 0.35 - W.back, W.roofBack - W.roofFront),
    roofA = Math.atan2(W.roofBack - W.roofFront, W.front + 0.35 - W.back);
  const sachets = useMemo(
    () =>
      Array.from({ length: 9 }, (_, i) => {
        const mm = new THREE.MeshToonMaterial({
          map: sachetTex(i),
          side: THREE.DoubleSide,
        });
        mm.userData.ink = '#2a2026';
        return mm;
      }),
    []
  );
  const secA = (-clockSec / 60) * Math.PI * 2;
  return (
    <Ink>
      <group>
        {/* floor slab under the warung */}
        <M
          m={m.counterTop}
          p={[cx, 0.04, (W.back + W.front) / 2]}
          s={[w + 0.2, 0.08, W.front - W.back + 0.1]}
        />
        {/* back + side walls (planks) */}
        <M m={m.plank} p={[cx, 1.55, W.back - 0.1]} s={[w, 3.1, 0.18]} />
        <M
          m={m.plankD}
          p={[W.x0 - 0.06, 1.45, (W.back - 0.2) / 2]}
          s={[0.12, 2.9, -W.back - 0.2]}
        />
        <M
          m={m.plankD}
          p={[W.x1 + 0.06, 1.45, (W.back - 0.2) / 2]}
          s={[0.12, 2.9, -W.back - 0.2]}
        />
        {/* posts + beam */}
        {[W.x0 + 0.22, W.x1 - 0.22].map((x, i) => (
          <M key={'p' + i} m={m.post} p={[x, 1.3, 1.8]} s={[0.14, 2.6, 0.14]} />
        ))}
        <M m={m.post} p={[cx, 2.6, 1.8]} s={[w, 0.14, 0.14]} />
        {/* zinc roof sloping to the road + fascia sign */}
        <group
          position={[
            cx,
            (W.roofBack + W.roofFront) / 2 + 0.06,
            (W.back + W.front + 0.35) / 2,
          ]}
          rotation={[roofA, 0, 0]}
        >
          <M m={m.zinc} s={[w + 0.5, 0.05, roofLen]} />
        </group>
        <M m={m.fascia} p={[cx, 2.42, W.front + 0.36]} s={[3.6, 0.62, 0.06]} />
        {/* counter (etalase) with a glass case of kerupuk jars */}
        <M
          m={m.counterWood}
          p={[(C.x0 + C.x1) / 2, C.h / 2, (C.z0 + C.z1) / 2]}
          s={[C.x1 - C.x0, C.h, C.z1 - C.z0]}
        />
        <M
          m={m.counterTop}
          p={[(C.x0 + C.x1) / 2, C.h + 0.02, (C.z0 + C.z1) / 2]}
          s={[C.x1 - C.x0 + 0.08, 0.04, C.z1 - C.z0 + 0.08]}
        />
        {[-2.05, -1.75].map((x, i) => (
          <group key={'kj' + i} position={[x, C.h + 0.04, C.z0 + 0.18]}>
            <M
              g={G.cyl}
              m={m.glass}
              p={[0, 0.17, 0]}
              s={[0.11, 0.34, 0.11]}
              sh={false}
            />
            <M
              g={G.cyl}
              m={m.kerupuk}
              p={[0, 0.13, 0]}
              s={[0.1, 0.25, 0.1]}
              sh={false}
            />
            <M
              g={G.cyl}
              m={m.jarLid}
              p={[0, 0.355, 0]}
              s={[0.115, 0.04, 0.115]}
            />
          </group>
        ))}
        {/* back shelves with boxes */}
        {[1.15, 1.6].map((y, j) => (
          <group key={'sh' + j}>
            <M m={m.shelf} p={[-1.3, y, W.back + 0.12]} s={[2.4, 0.04, 0.3]} />
            {Array.from({ length: 8 }, (_, i) => (
              <M
                key={i}
                m={[m.box1, m.box2, m.box3, m.box4][(i + j) % 4]}
                p={[-2.35 + i * 0.3, y + 0.12, W.back + 0.12]}
                s={[0.22, 0.2 + ((i * 7 + j) % 3) * 0.04, 0.2]}
              />
            ))}
          </group>
        ))}
        {/* sachet strips (renteng) hanging from a rod */}
        <Tb
          a={[-3.3, 2.3, W.back + 0.45]}
          b={[-0.4, 2.3, W.back + 0.45]}
          r={0.015}
          m={m.post}
        />
        {Array.from({ length: 9 }, (_, i) => (
          <mesh
            key={'sa' + i}
            geometry={G.plane}
            material={sachets[i]}
            position={[-3.1 + i * 0.32, 1.95, W.back + 0.45 + (i % 2) * 0.02]}
            scale={[0.11, 0.66, 1]}
            rotation={[0, 0.15 * ((i % 3) - 1), 0]}
          />
        ))}
        {/* wall clock */}
        <group position={CLOCK}>
          <M
            g={G.cyl32}
            m={m.clockRim}
            p={[0, 0, 0.0]}
            s={[CLOCK_R + 0.02, 0.06, CLOCK_R + 0.02]}
            r={[Math.PI / 2, 0, 0]}
          />
          <mesh
            geometry={G.circ}
            material={m.clockFace}
            position={[0, 0, 0.035]}
            scale={[CLOCK_R, CLOCK_R, 1]}
          />
          <group position={[0, 0, 0.05]} rotation={[0, 0, -0.95]}>
            <M
              m={m.hand}
              p={[0, CLOCK_R * 0.28, 0]}
              s={[0.03, CLOCK_R * 0.6, 0.01]}
              sh={false}
            />
          </group>
          <group position={[0, 0, 0.055]} rotation={[0, 0, 0.62]}>
            <M
              m={m.hand}
              p={[0, CLOCK_R * 0.36, 0]}
              s={[0.022, CLOCK_R * 0.8, 0.01]}
              sh={false}
            />
          </group>
          <group position={[0, 0, 0.065]} rotation={[0, 0, secA]}>
            <M
              m={m.handS}
              p={[0, CLOCK_R * 0.38, 0]}
              s={[0.012, CLOCK_R * 0.95, 0.01]}
              sh={false}
            />
            <M g={G.sph} m={m.handS} p={[0, 0, 0]} s={0.028} sh={false} />
          </group>
        </group>
        {/* Dieng poster */}
        <mesh
          geometry={G.plane}
          material={m.poster}
          position={POSTER}
          scale={[0.8, 1.12, 1]}
        />
      </group>
    </Ink>
  );
};

// ---------------------------------------------------------------- bench, cart, stove
export type CartP = { flame: number; gas: number; knob: number; t: number };
export const Bench: React.FC = () => {
  const m = KM(),
    B = BENCH,
    cx = (B.x0 + B.x1) / 2,
    L = B.x1 - B.x0;
  return (
    <Ink>
      <group>
        <M m={m.bench} p={[cx, B.h - 0.03, B.z]} s={[L, 0.06, B.d]} />
        {[B.x0 + 0.12, B.x1 - 0.12].map((x, i) => (
          <group key={i}>
            <M
              m={m.bench}
              p={[x, (B.h - 0.06) / 2, B.z - 0.12]}
              s={[0.06, B.h - 0.06, 0.06]}
            />
            <M
              m={m.bench}
              p={[x, (B.h - 0.06) / 2, B.z + 0.12]}
              s={[0.06, B.h - 0.06, 0.06]}
            />
          </group>
        ))}
      </group>
    </Ink>
  );
};
export const Gerobak: React.FC<CartP> = ({ flame, gas, knob, t }) => {
  const m = KM(),
    K = CART,
    top = K.h;
  const wisps = useMemo(() => {
    const mm = new THREE.MeshBasicMaterial({
      map: wispTex(),
      transparent: true,
      depthWrite: false,
      color: '#c8e8b0',
      side: THREE.DoubleSide,
    });
    mm.userData.noInk = true;
    return mm;
  }, []);
  const fl = flame * (1 + 0.08 * Math.sin(t * 19) + 0.05 * Math.sin(t * 31));
  return (
    <group>
      <Ink>
        <group>
          {/* cart box + glass display + roof */}
          <M
            m={m.cartBody}
            p={[K.x, top / 2 + 0.12, K.z]}
            s={[K.w, top - 0.24, K.d]}
          />
          <M
            m={m.cartTrim}
            p={[K.x, top, K.z]}
            s={[K.w + 0.04, 0.04, K.d + 0.04]}
          />
          <M
            m={m.goreng}
            p={[K.x, top + 0.16, K.z]}
            s={[K.w - 0.08, 0.3, K.d - 0.08]}
          />
          <M
            m={m.glass}
            p={[K.x, top + 0.18, K.z]}
            s={[K.w, 0.36, K.d]}
            sh={false}
          />
          <M
            m={m.cartTrim}
            p={[K.x, top + 0.37, K.z]}
            s={[K.w + 0.04, 0.03, K.d + 0.04]}
          />
          {/* bicycle wheels on the road side */}
          {[K.x - 0.35, K.x + 0.35].map((x, i) => (
            <group key={i} position={[x, 0.24, K.z + K.d / 2 + 0.05]}>
              <mesh
                geometry={G.torus}
                material={m.tire}
                scale={[0.22, 0.22, 0.6]}
              />
              <M
                g={G.cyl}
                m={m.rim}
                s={[0.04, 0.06, 0.04]}
                r={[Math.PI / 2, 0, 0]}
                sh={false}
              />
            </group>
          ))}
          {/* side shelf + stove */}
          <M
            m={m.cartBody}
            p={[STOVE.x, STOVE.y - 0.1, STOVE.z + 0.02]}
            s={[0.5, 0.05, 0.52]}
          />
          <Tb
            a={[STOVE.x - 0.22, 0, STOVE.z + 0.22]}
            b={[STOVE.x - 0.22, STOVE.y - 0.12, STOVE.z + 0.22]}
            r={0.02}
            m={m.post}
            sq
          />
          <M
            m={m.stoveBody}
            p={[STOVE.x, STOVE.y - 0.04, STOVE.z]}
            s={[0.42, 0.08, 0.44]}
          />
          <M
            g={G.cyl}
            m={m.burner}
            p={[STOVE.x, STOVE.y + 0.01, STOVE.z]}
            s={[0.07, 0.03, 0.07]}
          />
          {[0, 1, 2].map((i) => (
            <M
              key={i}
              m={m.burner}
              p={[STOVE.x, STOVE.y + 0.05, STOVE.z]}
              s={[0.3, 0.02, 0.03]}
              r={[0, (i * Math.PI) / 3, 0]}
            />
          ))}
          {/* wok on the pan support */}
          {/* knob (front, +z): rotates a quarter turn to OFF */}
          <group position={KNOB} rotation={[0, 0, (-knob * Math.PI) / 2]}>
            <M
              g={G.cyl}
              m={m.knob}
              s={[0.035, 0.04, 0.035]}
              r={[Math.PI / 2, 0, 0]}
            />
            <M
              m={m.rim}
              p={[0, 0.02, 0.022]}
              s={[0.012, 0.035, 0.01]}
              sh={false}
            />
          </group>
          {/* LPG 3 kg 'melon' tube + hose */}
          <group position={TUBE}>
            <M g={G.sph} m={m.tubeG} p={[0, 0.2, 0]} s={[0.15, 0.2, 0.15]} />
            <M g={G.cyl} m={m.rim} p={[0, 0.42, 0]} s={[0.04, 0.06, 0.04]} />
            <M g={G.cyl} m={m.tubeG} p={[0, 0.03, 0]} s={[0.13, 0.06, 0.13]} />
          </group>
          <Tb
            a={[TUBE[0], 0.46, TUBE[2]]}
            b={[STOVE.x - 0.15, STOVE.y - 0.06, STOVE.z + 0.15]}
            r={0.012}
            m={m.hose}
          />
        </group>
      </Ink>
      {/* flame ring (blue gas flame with orange tips) */}
      {fl > 0.01 && (
        <group position={[STOVE.x, STOVE.y + 0.05, STOVE.z]}>
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2;
            return (
              <mesh
                key={i}
                geometry={G.cone}
                material={flameMat()}
                position={[Math.cos(a) * 0.075, 0.05 * fl, Math.sin(a) * 0.075]}
                scale={[
                  0.022,
                  0.12 * fl * (0.85 + (0.3 * ((i * 7) % 3)) / 2),
                  0.016,
                ]}
                ref={fxRef}
              />
            );
          })}
          <Glow p={[0, 0.07, 0]} s={0.7 * fl} c="#9ac8ff" op={0.9} />
        </group>
      )}
      {/* escaping gas (flame out, knob open): pale wavy wisps rising */}
      {gas > 0.01 && (
        <group position={[STOVE.x, STOVE.y + 0.04, STOVE.z]}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const ph = (t * 0.7 + i / 6) % 1;
            return (
              <mesh
                key={i}
                geometry={G.plane}
                material={wisps}
                position={[
                  Math.cos(i * 1.7) * 0.08,
                  0.04 + ph * 0.3,
                  Math.sin(i * 1.7) * 0.06 + 0.05,
                ]}
                scale={[0.07 + 0.05 * ph, 0.22, 1]}
                renderOrder={6}
                ref={fxRef}
                onBeforeRender={() => {
                  wisps.opacity = 0.75 * gas;
                }}
              />
            );
          })}
        </group>
      )}
    </group>
  );
};
let _flame: THREE.MeshBasicMaterial | null = null;
const flameMat = () =>
  (_flame ??= basic({
    color: new THREE.Color('#6ab0ff').multiplyScalar(1.6),
    toneMapped: false,
  }));

// ---------------------------------------------------------------- explainer props on the counter
/** toples UDARA: 100 sweets (78 blue nitrogen, 21 red oxygen, 1 yellow). red = 1 shows the red ones, 0 = popped out;
 *  settle 0..1 drops the remaining pile to its lower level (less air). glow highlights the red ones. */
export const AirJar: React.FC<{
  red: number;
  settle: number;
  glow: number;
}> = ({ red, settle, glow }) => {
  const m = KM();
  const data = useMemo(() => {
    const kinds: number[] = [];
    for (let i = 0; i < 100; i++)
      kinds.push(
        i >= 79 ? 1 : i === 52 ? 2 : 0
      ); /* the 21 red ones are the top of the pile: when they go, the pile is visibly lower (no sliding through each other) */
    const slot = (k: number): V3 => {
      const per = 26,
        lay = Math.floor(k / per),
        q = k % per,
        ring = q < 8 ? 0 : 1,
        n = ring ? 18 : 8,
        a = ((ring ? q - 8 : q) / n) * Math.PI * 2 + lay * 0.4;
      const rr = ring ? 0.085 : 0.04;
      return [Math.cos(a) * rr, 0.028 + lay * 0.036, Math.sin(a) * rr];
    };
    const full = kinds.map((_, i) => slot(i));
    let k = 0;
    const low = kinds.map((c) => (c === 1 ? null : slot(k++)));
    return { kinds, full, low };
  }, []);
  const mats = useMemo(
    () =>
      ['#4a7ad8', '#e2302c', '#f2c63a'].map((c, i) =>
        rcToon({
          color: c,
          ink: ['#10204a', '#4a0a08', '#5a4008'][i],
          emissive: i === 1 ? '#ff4030' : '#000000',
        })
      ),
    []
  );
  mats[1].emissiveIntensity = 0.6 * glow;
  const label = useMemo(
    () => basic({ map: jarLabelTex(), transparent: true }),
    []
  );
  return (
    <group position={JAR}>
      <Ink>
        <group>
          {data.kinds.map((c, i) => {
            if (c === 1 && red <= 0.001) return null;
            const q = data.full[i],
              p: V3 = [q[0], 0.02 + (q[1] - 0.02) * (1 - 0.18 * settle), q[2]];
            const s =
              c === 1
                ? 0.019 * cl(red * 1.4 - (0.2 * ((i * 13) % 7)) / 7, 0, 1)
                : 0.019;
            return s > 0.001 ? (
              <M key={i} g={G.sphL} m={mats[c]} p={p} s={s} sh={false} />
            ) : null;
          })}
          <M
            g={G.cyl}
            m={KM().jarLid}
            p={[0, 0.25, 0]}
            s={[0.125, 0.03, 0.125]}
          />
        </group>
      </Ink>
      <M
        g={G.cyl}
        m={m.glass}
        p={[0, 0.12, 0]}
        s={[0.125, 0.24, 0.125]}
        sh={false}
        noInk
      />
      <mesh
        geometry={G.plane}
        material={label}
        position={[0, 0.2, 0.128]}
        scale={[0.17, 0.053, 1]}
      />
      {glow > 0.02 && (
        <Glow p={[0, 0.1, 0.05]} s={0.35 * glow} c="#ff6a50" op={0.55} />
      )}
    </group>
  );
};
export const Legend: React.FC = () => {
  const mm = useMemo(() => basic({ map: legendTex() }), []);
  return (
    <group
      position={[LEGEND[0], LEGEND[1] + 0.04, LEGEND[2] + 0.06]}
      rotation={[-0.05, 0.2, 0]}
    >
      <Ink>
        <M m={KM().frame} p={[0, 0.09, -0.012]} s={[0.29, 0.19, 0.01]} />
      </Ink>
      <mesh
        geometry={G.plane}
        material={mm}
        position={[0, 0.09, 0]}
        scale={[0.27, 0.17, 1]}
      />
    </group>
  );
};
/** keripik bag on the counter; puff 0..1 inflates it (pressure outside drops) */
export const Keripik: React.FC<{ puff: number }> = ({ puff }) => {
  const mm = useMemo(() => {
      const tx = keripikTex();
      tx.wrapS = THREE.RepeatWrapping;
      tx.repeat.set(2, 1);
      tx.needsUpdate = true;
      return rcToon({ color: '#ffffff', map: tx, ink: '#5a2a08' });
    }, []),
    m = KM(),
    th = 0.03 + 0.07 * puff,
    wb = 1 + 0.1 * puff;
  return (
    <group
      position={[KERIPIK[0], KERIPIK[1] + 0.13, KERIPIK[2]]}
      rotation={[0, 0.3, 0]}
    >
      <Ink>
        <group>
          <M g={G.sph} m={mm} s={[0.12 * wb, 0.14 * wb, th]} />
          <M m={m.cartTrim} p={[0, 0.125, 0]} s={[0.2, 0.025, 0.012]} />
          <M m={m.cartTrim} p={[0, -0.125, 0]} s={[0.2, 0.025, 0.012]} />
        </group>
      </Ink>
    </group>
  );
};
/** candle on a saucer; flame 0..1 */
export const Lilin: React.FC<{ flame: number; t: number }> = ({ flame, t }) => {
  const m = KM(),
    fl = flame * (1 + 0.06 * Math.sin(t * 15));
  const fm = useMemo(
      () =>
        basic({
          color: new THREE.Color('#ffb040').multiplyScalar(1.4),
          toneMapped: false,
        }),
      []
    ),
    core = useMemo(
      () =>
        basic({
          color: new THREE.Color('#fff4c0').multiplyScalar(1.5),
          toneMapped: false,
        }),
      []
    );
  return (
    <group position={CANDLE}>
      <Ink>
        <group>
          <M g={G.cyl} m={m.saucer} p={[0, 0.01, 0]} s={[0.07, 0.02, 0.07]} />
          <M g={G.cyl} m={m.wax} p={[0, 0.09, 0]} s={[0.025, 0.16, 0.025]} />
        </group>
      </Ink>
      {fl > 0.01 && (
        <group position={[0, 0.2, 0]}>
          <M
            g={G.sph}
            m={fm}
            p={[0, 0.025 * fl, 0]}
            s={[0.016, 0.04 * fl, 0.016]}
            sh={false}
            noInk
          />
          <M
            g={G.sph}
            m={core}
            p={[0, 0.015 * fl, 0]}
            s={[0.008, 0.018 * fl, 0.008]}
            sh={false}
            noInk
          />
          <Glow p={[0, 0.03, 0]} s={0.3 * fl} op={0.9} />
        </group>
      )}
    </group>
  );
};

// ---------------------------------------------------------------- O2 dots in the air
export type DotField = { centre: V3; size: V3; n: number; seed: number };
/** k = 1 all visible, 0 = all popped (each dot pops / returns at its own offset inside the transition); t = seconds (bob) */
export const O2Dots: React.FC<{
  fields: DotField[];
  k: number;
  t: number;
  scale?: number;
  toward?: { p: V3; amt: number };
  cam?: THREE.Vector3;
  avoid?: { p: V3; r: number }[];
}> = ({ fields, k, t, scale = 1, toward, cam, avoid }) => {
  const mat = useMemo(() => {
    const mm = new THREE.SpriteMaterial({
      map: o2Tex(),
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    });
    return mm;
  }, []);
  const dots = useMemo(
    () =>
      fields.flatMap((F, fi) => {
        const r = rng(F.seed + 11);
        return Array.from({ length: F.n }, () => ({
          p: [
            F.centre[0] + (r() - 0.5) * F.size[0],
            F.centre[1] + (r() - 0.5) * F.size[1],
            F.centre[2] + (r() - 0.5) * F.size[2],
          ] as V3,
          ph: r() * 6.28,
          off: r(),
          fi,
        }));
      }),
    [fields]
  );
  if (k <= 0.001) return null;
  return (
    <group ref={fxRef}>
      {dots.map((d, i) => {
        const kk = cl(k * 1.6 - d.off * 0.6),
          s =
            0.105 *
            scale *
            (kk < 1
              ? Math.sin((kk * Math.PI) / 2) *
                (1 + 0.25 * Math.sin(kk * Math.PI))
              : 1);
        if (s < 0.004) return null;
        let p: V3 = [
          d.p[0] + 0.05 * Math.sin(t * 0.9 + d.ph),
          d.p[1] + 0.06 * Math.sin(t * 1.3 + d.ph * 2),
          d.p[2] + 0.04 * Math.cos(t * 0.8 + d.ph),
        ];
        if (toward && toward.amt > 0) {
          const u = ((t * 0.35 + d.off) % 1) * toward.amt;
          p = [
            p[0] + (toward.p[0] - p[0]) * u,
            p[1] + (toward.p[1] - p[1]) * u,
            p[2] + (toward.p[2] - p[2]) * u,
          ];
        }
        let near = cam
          ? cl(
              (Math.hypot(p[0] - cam.x, p[1] - cam.y, p[2] - cam.z) - 0.55) /
                0.6
            )
          : 1;
        if (cam && avoid)
          for (const A of avoid) {
            /* a dot never sits on a face or a key text: fade it where it lines up with one (seen from the camera) */
            const ax = A.p[0] - cam.x,
              ay = A.p[1] - cam.y,
              az = A.p[2] - cam.z,
              bx = p[0] - cam.x,
              by = p[1] - cam.y,
              bz = p[2] - cam.z,
              la = Math.hypot(ax, ay, az),
              lb = Math.hypot(bx, by, bz);
            if (lb > la + A.r) continue;
            const ang = Math.acos(
                cl((ax * bx + ay * by + az * bz) / (la * lb), -1, 1)
              ),
              rad = Math.atan(A.r / la);
            near *= cl((ang - rad) / (rad * 0.6));
          }
        const ss = s * near;
        if (ss < 0.004) return null;
        return (
          <sprite
            key={i}
            position={p}
            scale={[ss, ss, ss]}
            material={mat}
            renderOrder={8}
            ref={fxRef}
          />
        );
      })}
    </group>
  );
};

// ---------------------------------------------------------------- road + surroundings
export const Surroundings: React.FC<{ t: number }> = ({ t }) => {
  const m = KM(),
    R = ROAD;
  const shops = useMemo(
    () =>
      [
        shopTex('TAMBAL BAN', '#f2d040', '#2a2026'),
        shopTex('PULSA', '#2a5fa8', '#f4f0e8'),
        shopTex('JUAL ES', '#e2302c', '#fff6e0'),
      ].map((tx) => basic({ map: tx })),
    []
  );
  const houses: {
    x: number;
    w: number;
    wall: THREE.Material;
    sign?: number;
  }[] = [
    { x: -7.4, w: 4.2, wall: m.wallYel },
    { x: -2.9, w: 4.4, wall: m.wallMint, sign: 0 },
    { x: 1.8, w: 4.6, wall: m.wallPink, sign: 1 },
    { x: 6.6, w: 4.4, wall: m.wallBlue, sign: 2 },
  ];
  const hz = 12.6;
  /* the road shot looks down the road (-x): houses, poles and trees line both sides into the distance */
  const walls = [m.wallYel, m.wallMint, m.wallPink, m.wallBlue];
  const far = Array.from({ length: 7 }, (_, i) => ({
    x: -12.5 - i * 5.2,
    w: 4.2 + (i % 3) * 0.3,
    wall: walls[(i + 1) % 4],
    z: hz + (i % 2) * 0.4,
    ry: 0,
  })).concat(
    Array.from({ length: 6 }, (_, i) => ({
      x: -12.0 - i * 5.6,
      w: 4.0 + (i % 2) * 0.5,
      wall: walls[(i + 3) % 4],
      z: R.z0 - 1.3 - (i % 2) * 0.3,
      ry: Math.PI,
    }))
  );
  return (
    <group>
      {/* sky + far hills (behind the houses and behind the warung) */}
      <M
        g={G.plane}
        m={m.sky}
        p={[0, 18, 60]}
        s={[260, 70, 1]}
        r={[0, Math.PI, 0]}
        sh={false}
        rc={false}
      />
      <M
        g={G.plane}
        m={m.skyH}
        p={[0, 2.5, 59.5]}
        s={[260, 10, 1]}
        r={[0, Math.PI, 0]}
        sh={false}
        rc={false}
      />
      <M
        g={G.plane}
        m={m.sky}
        p={[0, 18, -60]}
        s={[260, 70, 1]}
        sh={false}
        rc={false}
      />
      <M
        g={G.plane}
        m={m.sky}
        p={[60, 18, 0]}
        s={[260, 70, 1]}
        r={[0, -Math.PI / 2, 0]}
        sh={false}
        rc={false}
      />
      <M
        g={G.plane}
        m={m.sky}
        p={[-60, 18, 0]}
        s={[260, 70, 1]}
        r={[0, Math.PI / 2, 0]}
        sh={false}
        rc={false}
      />
      <Ink>
        <group>
          {[-30, -12, 8, 26].map((x, i) => (
            <M
              key={'hf' + i}
              g={G.sph}
              m={m.hillFar}
              p={[x, -3, 48]}
              s={[20, 9 + (i % 2) * 3, 6]}
              sh={false}
            />
          ))}
          {[-40, -20, 0, 22, 40].map((x, i) => (
            <M
              key={'hb' + i}
              g={G.sph}
              m={m.hill}
              p={[x, -4, -38]}
              s={[18, 9 + (i % 3) * 2, 6]}
              sh={false}
            />
          ))}
          {/* ground: yard, road, curbs, far verge */}
          <M
            g={G.plane}
            m={m.yard}
            p={[0, 0, 0]}
            s={[140, 140, 1]}
            r={[-Math.PI / 2, 0, 0]}
            sh={false}
          />
          <mesh
            geometry={G.plane}
            material={m.road}
            position={[0, 0.012, R.mid]}
            scale={[140, R.z1 - R.z0, 1]}
            rotation={[-Math.PI / 2, 0, 0]}
            receiveShadow
          />
          <M
            m={m.curb}
            p={[0, 0.05, R.z0 - 0.08]}
            s={[140, 0.1, 0.16]}
            sh={false}
          />
          <M
            m={m.curb}
            p={[0, 0.05, R.z1 + 0.08]}
            s={[140, 0.1, 0.16]}
            sh={false}
          />
          {/* houses across the road: plaster walls, clay-tile roofs, doors, windows with frames, low fences, shop signs */}
          {houses.map((h, i) => (
            <group key={'h' + i} position={[h.x, 0, hz]}>
              <M m={h.wall} p={[0, 1.5, 1.6]} s={[h.w, 3, 3.2]} />
              <group position={[0, 3.0, 1.6]}>
                <M
                  m={m.tile}
                  p={[0, 0.55, -0.95]}
                  s={[h.w + 0.5, 0.08, 2.3]}
                  r={[-0.5, 0, 0]}
                />
                <M
                  m={m.tile}
                  p={[0, 0.55, 0.95]}
                  s={[h.w + 0.5, 0.08, 2.3]}
                  r={[0.5, 0, 0]}
                />
              </group>
              <M
                m={m.door}
                p={[-h.w * 0.22, 1.0, -0.02]}
                s={[0.9, 2.0, 0.06]}
              />
              <M
                m={m.frame}
                p={[h.w * 0.2, 1.55, -0.03]}
                s={[1.3, 1.0, 0.05]}
              />
              <M
                m={m.win}
                p={[h.w * 0.2, 1.55, -0.06]}
                s={[1.15, 0.85, 0.05]}
              />
              {h.sign !== undefined && (
                <mesh
                  geometry={G.plane}
                  material={shops[h.sign]}
                  position={[0, 2.65, -0.07]}
                  rotation={[0, Math.PI, 0]}
                  scale={[2.4, 0.6, 1]}
                />
              )}
              {Array.from({ length: Math.floor(h.w / 0.3) }, (_, j) => (
                <M
                  key={j}
                  m={m.fence}
                  p={[-h.w / 2 + 0.15 + j * 0.3, 0.4, -0.9]}
                  s={[0.06, 0.8, 0.04]}
                  sh={false}
                />
              ))}
              <M
                m={m.fence}
                p={[0, 0.7, -0.9]}
                s={[h.w, 0.05, 0.05]}
                sh={false}
              />
            </group>
          ))}
          {far.map((h, i) => (
            <group
              key={'hr' + i}
              position={[h.x, 0, h.z]}
              rotation={[0, h.ry, 0]}
            >
              <M m={h.wall} p={[0, 1.4, 1.6]} s={[h.w, 2.8, 3.2]} />
              <group position={[0, 2.8, 1.6]}>
                <M
                  m={m.tile}
                  p={[0, 0.55, -0.95]}
                  s={[h.w + 0.5, 0.08, 2.3]}
                  r={[-0.5, 0, 0]}
                />
                <M
                  m={m.tile}
                  p={[0, 0.55, 0.95]}
                  s={[h.w + 0.5, 0.08, 2.3]}
                  r={[0.5, 0, 0]}
                />
              </group>
              <M
                m={m.door}
                p={[-h.w * 0.22, 1.0, -0.02]}
                s={[0.9, 2.0, 0.06]}
              />
              <M m={m.frame} p={[h.w * 0.2, 1.5, -0.03]} s={[1.3, 1.0, 0.05]} />
              <M m={m.win} p={[h.w * 0.2, 1.5, -0.06]} s={[1.15, 0.85, 0.05]} />
            </group>
          ))}
          {[-14, -21, -28, -35].flatMap((x, i) =>
            [2.7, 10.7].map((z, j) => (
              <group key={'pr' + i + j}>
                <M
                  g={G.cyl8}
                  m={m.pole}
                  p={[x - j * 2.5, 3.6, z]}
                  s={[0.09, 7.2, 0.09]}
                />
                <M m={m.pole} p={[x - j * 2.5, 6.8, z]} s={[0.08, 0.08, 1.2]} />
              </group>
            ))
          )}
          {(
            [
              [-16.5, 1.9],
              [-24.5, 11.2],
              [-31, 2.0],
              [-19, 11.0],
            ] as [number, number][]
          ).map(([x, z], i) => (
            <group key={'bt' + i} position={[x, 0, z]}>
              <M g={G.cyl} m={m.trunk} p={[0, 1.1, 0]} s={[0.13, 2.2, 0.13]} />
              {Array.from({ length: 6 }, (_, j) => (
                <mesh
                  key={j}
                  geometry={G.plane}
                  material={m.leaf}
                  position={[0, 2.1, 0]}
                  rotation={[0.9, (j / 6) * Math.PI * 2 + i, 0]}
                  scale={[0.55, 1.6, 1]}
                />
              ))}
            </group>
          ))}
          {/* utility poles + sagging cables along the warung side of the road */}
          {[-9, -4.5, 6].map((x, i) => (
            <group key={'pl' + i}>
              <M
                g={G.cyl8}
                m={m.pole}
                p={[x, 3.6, 2.7]}
                s={[0.09, 7.2, 0.09]}
              />
              <M m={m.pole} p={[x, 6.8, 2.7]} s={[1.2, 0.08, 0.08]} />
            </group>
          ))}
          {/* banana trees + coconut palm */}
          {(
            [
              [-5.0, 1.2],
              [5.0, 0.4],
              [-11, 11.5],
              [10.5, 11.8],
            ] as [number, number][]
          ).map(([x, z], i) => (
            <group key={'b' + i} position={[x, 0, z]}>
              <M g={G.cyl} m={m.trunk} p={[0, 1.1, 0]} s={[0.13, 2.2, 0.13]} />
              {Array.from({ length: 6 }, (_, j) => (
                <mesh
                  key={j}
                  geometry={G.plane}
                  material={m.leaf}
                  position={[0, 2.1, 0]}
                  rotation={[
                    0.9 + 0.05 * Math.sin(t * 1.1 + j),
                    (j / 6) * Math.PI * 2 + i,
                    0,
                  ]}
                  scale={[0.55, 1.6, 1]}
                  castShadow
                />
              ))}
            </group>
          ))}
          <group position={[-8.2, 0, -3.5]}>
            <Tb a={[0, 0, 0]} b={[0.6, 7.5, 0.2]} r={0.16} m={m.trunk} />
            {Array.from({ length: 7 }, (_, j) => (
              <mesh
                key={j}
                geometry={G.plane}
                material={m.leaf}
                position={[0.6, 7.5, 0.2]}
                rotation={[1.1, (j / 7) * Math.PI * 2, 0]}
                scale={[0.6, 2.4, 1]}
              />
            ))}
          </group>
        </group>
      </Ink>
      {/* cables (no ink) */}
      {[
        [-9, -1.5],
        [-1.5, 6],
        [6, 14],
      ].map(([a, b], i) => (
        <Cable
          key={i}
          a={[a, 6.75, 2.6]}
          b={[b, 6.75, 2.6]}
          sag={0.45}
          m={m.cable}
        />
      ))}
      {[
        [-9, -1.5],
        [-1.5, 6],
        [6, 14],
      ].map(([a, b], i) => (
        <Cable
          key={'c2' + i}
          a={[a, 6.85, 2.8]}
          b={[b, 6.85, 2.8]}
          sag={0.38}
          m={m.cable}
        />
      ))}
    </group>
  );
};
const Cable: React.FC<{ a: V3; b: V3; sag: number; m: THREE.Material }> = ({
  a,
  b,
  sag,
  m,
}) => {
  const g = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 16; i++) {
      const u = i / 16;
      pts.push(
        new THREE.Vector3(
          a[0] + (b[0] - a[0]) * u,
          a[1] + (b[1] - a[1]) * u - sag * 4 * u * (1 - u),
          a[2] + (b[2] - a[2]) * u
        )
      );
    }
    return new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3(pts),
      24,
      0.012,
      4,
      false
    );
  }, [a[0], b[0], sag]);
  return <mesh geometry={g} material={m} />;
};

// ---------------------------------------------------------------- motorbike
/** a scooter / 'motor bebek' facing +x (rotate with ry). p = ground point under the middle. run 0..1 = engine running (exhaust puffs);
 *  spin = wheel rotation (rad). The rider is a rig character placed by the story on SEAT_OF(). */
export type MotorP = {
  p: V3;
  ry: number;
  col: string;
  run: number;
  spin: number;
  t: number;
  id: number;
};
export const Motor: React.FC<MotorP> = ({ p, ry, col, run, spin, t, id }) => {
  const m = KM();
  const body = useMemo(() => rcToon({ color: col, ink: '#1a1420' }), [col]);
  const puff = useMemo(() => {
    const mm = new THREE.SpriteMaterial({
      map: puffTex(),
      color: '#d8d8e0',
      transparent: true,
      depthWrite: false,
      opacity: 0.6,
    });
    return mm;
  }, []);
  return (
    <group position={p} rotation={[0, ry, 0]}>
      <Ink>
        <group>
          {[-0.6, 0.6].map((x, i) => (
            <group key={i} position={[x, 0.3, 0]} rotation={[0, 0, -spin]}>
              <mesh
                geometry={G.torus}
                material={m.tire}
                scale={[0.27, 0.27, 0.9]}
                castShadow
              />
              <M
                g={G.cyl}
                m={m.rim}
                s={[0.16, 0.05, 0.16]}
                r={[Math.PI / 2, 0, 0]}
                sh={false}
              />
              <M m={m.tire} s={[0.3, 0.025, 0.03]} sh={false} />
            </group>
          ))}
          {/* body: footboard, rear cowl, front shield, seat, headlight, handlebar, mirrors */}
          <M m={body} p={[0, 0.42, 0]} s={[0.7, 0.1, 0.32]} />
          <M g={G.sph} m={body} p={[-0.42, 0.58, 0]} s={[0.38, 0.22, 0.17]} />
          <M m={m.tire} p={[-0.32, 0.79, 0]} s={[0.62, 0.08, 0.26]} />
          <Tb a={[0.5, 0.35, 0]} b={[0.34, 1.0, 0]} r={0.12} m={body} sq />
          <M g={G.sph} m={m.frame} p={[0.47, 0.9, 0]} s={[0.06, 0.07, 0.09]} />
          <Tb
            a={[0.36, 1.06, -0.32]}
            b={[0.36, 1.06, 0.32]}
            r={0.018}
            m={m.tire}
          />
          <Tb
            a={[0.38, 1.07, 0.24]}
            b={[0.34, 1.28, 0.27]}
            r={0.008}
            m={m.rim}
          />
          <M
            g={G.sph}
            m={m.rim}
            p={[0.34, 1.3, 0.27]}
            s={[0.05, 0.04, 0.02]}
            sh={false}
          />
          <Tb
            a={[-0.25, 0.25, -0.17]}
            b={[-0.8, 0.3, -0.17]}
            r={0.035}
            m={m.rim}
          />
          <M
            m={m.box3}
            p={[-0.74, 0.62, 0]}
            s={[0.06, 0.06, 0.18]}
            sh={false}
          />
        </group>
      </Ink>
      {run > 0.02 &&
        [0, 1, 2].map((i) => {
          const ph = (t * 1.6 + i / 3 + id * 0.17) % 1;
          return (
            <sprite
              key={i}
              position={[-0.85 - ph * 0.5, 0.3 + ph * 0.25, -0.17]}
              scale={[0.12 + ph * 0.25, 0.12 + ph * 0.25, 1]}
              material={puff}
              onBeforeRender={() => {
                puff.opacity = 0.5 * run * (1 - ph);
              }}
              renderOrder={7}
            />
          );
        })}
    </group>
  );
};
