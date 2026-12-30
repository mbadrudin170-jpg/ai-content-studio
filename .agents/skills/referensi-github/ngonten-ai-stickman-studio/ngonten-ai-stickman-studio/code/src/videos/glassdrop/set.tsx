// GLASSDROP set (builder): the royalcourt kit per take + every time-driven story prop (drop states, hands, hammers, anvil,
// pistol, bullet, cutaway, balloon). All props are pure functions of the frame. Slow motion is authored here (prop clocks).
import React from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import { shotAt, SHOT_REAL } from '../../engine/core/clock';
import { charPts } from '../../engine/camera/camera';
import { handPoint } from '../../engine/chars/rig';
import {
  Court,
  GlassDrop,
  Glassworks,
  UnderwaterStage,
  DiagramStage,
  Hammer,
  Sparks,
  Pistol,
  MuzzleFlash,
  Bullet,
  BulletShot,
  Grape,
  WigHair,
  Fan,
  DustPuff,
  SmokeWisp,
  FoolsBladder,
  Hatpin,
  Mitten,
  Cushion,
  springBack,
  PalaceExterior,
  JesterHat,
  Ink,
  Glow,
  RC_ANCHORS as A,
  dropPt,
  DROP_R,
  anvilTop,
} from '../../engine/kits/royalcourt';
import { P, type Stage } from './stage';
import { D, HS, HR, SEC, REST } from './props';
import { Palace } from './palace';
import { HM } from '../../engine/kits/royalcourt/hands';
import { G, Tb, M } from '../../engine/kits/royalcourt/mats';
import { rcToon } from '../../engine/kits/royalcourt';
export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: 'glassdrop/voice.wav',
  bed: null,
};
export const useSetData = () => null;
type Props = {
  d: any;
  f: number;
  st: Stage;
  cam: THREE.Vector3;
  vel: (THREE.Vector3 | null)[];
  tod: Tod;
};
type V3 = [number, number, number];
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a: number, b: number, x: number) => {
  const t = cl((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const L3 = (a: V3, b: V3, u: number): V3 => [
  a[0] + (b[0] - a[0]) * u,
  a[1] + (b[1] - a[1]) * u,
  a[2] + (b[2] - a[2]) * u,
];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
/** the pinch tip (or hand) of a character this frame, exactly as the rig draws it */
function tip(
  st: Stage,
  who: string,
  f: number,
  cam: THREE.Vector3,
  vel: (THREE.Vector3 | null)[],
  at: 'pinch' | 'hand' = 'pinch'
): V3 | null {
  const i = st.people.findIndex((p) => p.who === who);
  return i < 0 ? null : handPoint(st.people[i], f, cam, 'R', at, vel[i]);
}
/** world point of a character's hand / head this frame (2D rig billboard as seen from `cam`) */
function pt(
  st: Stage,
  who: string,
  f: number,
  cam: THREE.Vector3,
  vel: (THREE.Vector3 | null)[],
  k: 'handR' | 'handL' | 'head' | 'top'
): V3 | null {
  const i = st.people.findIndex((p) => p.who === who);
  if (i < 0) return null;
  const q = (charPts(st.people[i], f, cam, vel[i]) as any)[k] as THREE.Vector3;
  return [q.x, q.y, q.z];
}

// rupert wears black leather gloves (SHOTLIST cast): swap the kit mitten's skin material inside this group
let _glove: THREE.Material | null = null;
const glove = () =>
  (_glove ??= rcToon({
    color: '#3a3040',
    emissive: '#120c18',
    ink: '#08060a',
  }));
const Gloved: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <group
    ref={(g) => {
      if (!g) return;
      const h = HM();
      g.traverse((o) => {
        const m = o as THREE.Mesh;
        if (m.isMesh && (m.material === h.skin || m.material === h.buff))
          m.material = glove();
      });
    }}
  >
    {children}
  </group>
);

/** hanging by the tail: drop centre + roll so the tail tip points straight up at `hand` */
const TIPL = Math.hypot(...(dropPt('tip', HS).slice(0, 2) as [number, number])),
  HANG = Math.PI / 2 - Math.atan2(dropPt('tip')[1], dropPt('tip')[0]);
const hang = (h: V3): V3 => [h[0], h[1] - TIPL, h[2]];
/** a point `d` metres from p toward the camera (props held by a 2D hand must sit in front of the hand billboard) */
const tow = (p: V3, cam: THREE.Vector3, d: number): V3 => {
  const v = new THREE.Vector3(
    cam.x - p[0],
    cam.y - p[1],
    cam.z - p[2]
  ).normalize();
  return [p[0] + v.x * d, p[1] + v.y * d, p[2] + v.z * d];
};
/** a screen-size twinkle on the drop for the widest frames (the drop itself is hero-scale, this is only the glint) */
/** a 2-frame glint ping every ~1.3 s (subtle) for the drop in wide frames */
const ping = (t: number) => {
  const u = (t * 0.77) % 1;
  return u < 0.06 ? 1 - u / 0.06 : 0;
};
const Ping: React.FC<{ p: V3; t: number; s?: number }> = ({
  p,
  t,
  s = 0.035,
}) => {
  const k = ping(t);
  return k > 0 ? (
    <Glow p={[p[0], p[1] + 0.01, p[2] + 0.03]} s={s * k} kind="star" rot={t} />
  ) : null;
};
const Twinkle: React.FC<{ p: V3; t: number; s?: number }> = ({
  p,
  t,
  s = 0.05,
}) => (
  <Glow
    p={[p[0], p[1] + 0.01, p[2] + 0.02]}
    s={s * (0.85 + 0.15 * Math.sin(t * 6))}
    kind="star"
    rot={t * 0.3}
  />
);

// scale props drawn here (v17): a juicy green grape with highlight + stem, and one pale-lilac hair from the duke's own periwig
let _sp: any = null;
const SP = () =>
  (_sp ??= {
    grape: rcToon({ color: '#8ed04a', emissive: '#1c3a08', ink: '#24400e' }),
    hi: new THREE.MeshBasicMaterial({ color: '#f4ffe0' }),
    stem: rcToon({ color: '#6a4a24', ink: '#2a1a08' }),
    hair: rcToon({ color: '#241814', emissive: '#000000', ink: '#000000' }),
  });
const BigGrape: React.FC<{ p: V3; r: number }> = ({ p, r }) => {
  const m = SP();
  return (
    <group position={p}>
      <mesh
        geometry={G.sph}
        material={m.grape}
        position={[0, r * 0.95, 0]}
        scale={[r, r * 1.08, r]}
        castShadow
      />
      <mesh
        geometry={G.sph}
        material={m.hi}
        position={[-r * 0.38, r * 1.45, r * 0.62]}
        scale={[r * 0.22, r * 0.16, r * 0.1]}
        userData={{ noInk: true }}
      />
      <Tb
        a={[0, r * 1.95, 0]}
        b={[r * 0.25, r * 2.7, 0]}
        r={r * 0.1}
        m={m.stem}
        sh={false}
      />
    </group>
  );
};
const Hair: React.FC<{ p: V3; len: number }> = ({ p, len }) => {
  const m = SP(),
    out: React.ReactNode[] = [];
  let a: V3 = p;
  for (let i = 1; i <= 24; i++) {
    const u = i / 24,
      b: V3 = [
        p[0] + u * len,
        p[1] + 0.0025 + Math.sin(u * 11) * 0.003 * (0.4 + u),
        p[2] + Math.cos(u * 7) * 0.004,
      ];
    out.push(
      <Tb
        key={i}
        a={a}
        b={b}
        r={0.0011 * (1 - 0.4 * u)}
        m={m.hair}
        sh={false}
      />
    );
    a = b;
  }
  return <group>{out}</group>;
};

// v19 take 2: a clear glass jar of pond water seen side-on, one big cartoon tadpole swimming in it (head-left, tail-right),
// and the drop held beside the jar in rupert's gloved pinch at the same size and pose -> the shapes visibly match
let _jm: any = null;
const JM = () =>
  (_jm ??= {
    glass: (() => {
      const m = new THREE.MeshBasicMaterial({
        color: '#dff6ff',
        transparent: true,
        opacity: 0.07,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      m.userData.noInk = true;
      return m;
    })(),
    water: (() => {
      const m = new THREE.MeshBasicMaterial({
        color: '#7cc8d8',
        transparent: true,
        opacity: 0.14,
        depthWrite: false,
      });
      m.userData.noInk = true;
      return m;
    })(),
    rim: rcToon({ color: '#e8fbff', emissive: '#4a6a70', ink: '#2a4a58' }),
    tad: rcToon({ color: '#1a1820', emissive: '#08060c', ink: '#000000' }),
    tadT: rcToon({ color: '#3a3448', emissive: '#100c18', ink: '#08060a' }),
    hi: new THREE.MeshBasicMaterial({ color: '#ffffff' }),
    weed: rcToon({ color: '#24502a', emissive: '#08180a', ink: '#0a1a08' }),
    ball: rcToon({ color: '#c4c8d4', emissive: '#3a3c44', ink: '#2a2c34' }),
    cloth: rcToon({ color: '#efe8dc', emissive: '#2a2620', ink: '#7a6a58' }),
    gold: rcToon({ color: '#e8b830', ink: '#5a3a08' }),
  });
export const JAR = { p: [-0.08, 0.62, -6.2] as V3, r: 0.085, h: 0.2 };
const Jar: React.FC<{ t: number }> = ({ t }) => {
  const m = JM(),
    { p, r, h } = JAR,
    hy = p[1] + 0.1,
    w = Math.sin(t * 9),
    hx = p[0] - 0.01 + 0.006 * Math.sin(t * 2.3),
    segs: React.ReactNode[] = [];
  let a: V3 = [hx + 0.018, hy, p[2]];
  for (let i = 1; i <= 14; i++) {
    const u = i / 14,
      b: V3 = [
        hx + 0.018 + u * 0.085,
        hy + Math.sin(t * 12 - u * 5) * 0.012 * u + 0.004 * w * u,
        p[2],
      ];
    segs.push(
      <Tb
        key={i}
        a={a}
        b={b}
        r={0.009 * (1 - 0.85 * u)}
        m={m.tadT}
        sh={false}
      />
    );
    a = b;
  }
  return (
    <group>
      <mesh
        geometry={G.cyl32}
        material={m.water}
        position={[p[0], p[1] + h * 0.42, p[2]]}
        scale={[r * 0.96, h * 0.84, r * 0.96]}
      />
      <mesh
        geometry={G.cyl32}
        material={m.glass}
        position={[p[0], p[1] + h / 2, p[2]]}
        scale={[r, h, r]}
      />
      <Ink>
        <mesh
          geometry={G.torus}
          material={m.rim}
          position={[p[0], p[1] + h, p[2]]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[r, r, 0.12]}
        />
        <M
          g={G.cyl32}
          m={m.rim}
          p={[p[0], p[1] + 0.004, p[2]]}
          s={[r, 0.008, r]}
        />
        {[
          [-0.068, -0.02, 0.075],
          [-0.055, -0.04, 0.06],
          [0.062, -0.03, 0.07],
          [0.072, -0.01, 0.05],
        ].flatMap(([dx, dz, hh], i) =>
          Array.from({ length: 8 }, (_, k) => {
            const u0 = k / 8,
              u1 = (k + 1) / 8,
              sw = (u: number) => Math.sin(u * 7 + t * 2 + i * 1.3) * 0.008 * u;
            return (
              <Tb
                key={i + ':' + k}
                a={[
                  p[0] + dx + sw(u0),
                  p[1] + 0.008 + u0 * hh,
                  p[2] + dz - 0.04,
                ]}
                b={[
                  p[0] + dx + sw(u1),
                  p[1] + 0.008 + u1 * hh,
                  p[2] + dz - 0.04,
                ]}
                r={0.0012 * (1 - 0.5 * u0)}
                m={m.weed}
                sh={false}
              />
            );
          })
        )}
        <mesh
          geometry={G.sph}
          material={m.tad}
          position={[hx, hy, p[2]]}
          scale={[0.024, 0.02, 0.02]}
        />
        <mesh
          geometry={G.sph}
          material={m.hi}
          position={[hx - 0.008, hy + 0.009, p[2] + 0.014]}
          scale={[0.006, 0.004, 0.003]}
          userData={{ noInk: true }}
        />
        {segs}
      </Ink>
    </group>
  );
};
const Cloth: React.FC<{ p: V3 }> = ({ p }) => {
  const m = JM();
  return (
    <group position={p}>
      <M g={G.cyl32} m={m.cloth} p={[0, 0.012, 0]} s={[0.24, 0.024, 0.24]} />
      <mesh
        geometry={G.torus}
        material={m.gold}
        position={[0, 0.024, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[0.238, 0.238, 0.25]}
      />
    </group>
  );
};

export const SetBefore: React.FC<Props> = ({ f, st, cam, vel }) => {
  const s = shotAt(f),
    n = s.name,
    t = f / 30,
    lt = t - SHOT_REAL[n];
  const court = (o: any = {}) => <Court t={t} {...o} />;
  switch (n) {
    case 'hook': {
      // the drop on rupert's black-gloved palm, the king's face right behind; his other hand brings the hammer in handle-first (lands 3.08)
      // f0: the drop rupert just handed the king, on the king's open palm under his chin (mirrored by the last frame)
      const hh = pt(st, 'king', f, cam, vel, 'handR') ?? D.hook,
        dp: V3 = tow(
          [hh[0] + 0.04, hh[1] - 0.16 + HR + 0.01, hh[2]],
          cam,
          0.12
        );
      const ya = Math.atan2(cam.x - dp[0], cam.z - dp[2]);
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Ink>
            <Mitten
              kind="palm"
              owner="king"
              p={[dp[0], dp[1] - HR - 0.002, dp[2]]}
              r={[0, ya - Math.PI / 2, 0.05]}
              s={1.05}
              cup={0.45}
            />
            {t > 1.6 && <Ping p={dp} t={t} />}
            <GlassDrop
              p={[dp[0], dp[1] + 0.006, dp[2]]}
              r={[0, ya - Math.PI / 2 - 0.5, REST]}
              s={HS * (1.5 + 0.7 * sm(1.0, 1.7, t))}
              t={t}
              halo={1.3 + 0.8 * sm(1.0, 1.7, t)}
            />
          </Ink>
        </>
      );
    }
    case 'palace':
      return <PalaceExterior t={t} time="golden" />;
    case 'tadpole': {
      const dp: V3 = [JAR.p[0] + JAR.r + 0.035, JAR.p[1] + 0.1, JAR.p[2]],
        tp = dropPt('tip', HS);
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Jar t={t} />
          <Ink>
            <GlassDrop p={dp} s={HS} t={t} halo={1.2} />
            <Gloved>
              <Mitten
                kind="pinch"
                owner="rupert"
                p={[dp[0] + tp[0], dp[1] + tp[1], dp[2]]}
                r={[0, 0, 0]}
                s={0.9}
              />
            </Gloved>
          </Ink>
        </>
      );
    }
    case 'anatomy': {
      // grape set beside the head (6.95), a wig hair laid along the tail tip (8.75)
      const c = D.cushionDrop,
        top = c[1] - HR,
        gk = sm(6.45, 6.95, t),
        gOut = sm(7.15, 7.6, t),
        gr = 0.0068 * HS;
      const gp: V3 = [
        c[0] - HR - gr - 0.006,
        top + 0.12 * (1 - gk),
        c[2] + 0.004,
      ];
      const tp = dropPt('tip', HS),
        tip: V3 = [
          c[0] + tp[0] * Math.cos(REST) - tp[1] * Math.sin(REST),
          c[1] + tp[0] * Math.sin(REST) + tp[1] * Math.cos(REST),
          c[2],
        ];
      const hk = sm(8.25, 8.7, t),
        hl = 0.16;
      const hp: V3 = [
        tip[0] - hl + 0.01,
        top + 0.004 + 0.1 * (1 - hk),
        c[2] + 0.03,
      ];
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Ink>
            <Cloth p={[A.pedestal[0], 0.62, A.pedestal[2]]} />
            <GlassDrop p={c} r={[0, 0, REST]} s={HS} t={t} />
            {t > 6.4 && <BigGrape p={gp} r={gr} />}
            {t > 6.4 && gOut < 1 && (
              <Gloved>
                <Mitten
                  kind="pinch"
                  owner="rupert"
                  p={[
                    gp[0] + 0.004,
                    gp[1] + 2 * gr + 0.004 + 0.15 * gOut,
                    gp[2] + 0.004,
                  ]}
                  r={[0, Math.PI, -0.9]}
                  s={1}
                />
              </Gloved>
            )}
            {t > 8.2 && <Hair p={hp} len={hl} />}
          </Ink>
        </>
      );
    }
    case 'drip':
      return <Glassworks t={t} drip={t - 9.13} />;
    case 'plunge': {
      const u = t - 10.7,
        y = 0.54 - 0.28 * sm(0, 0.75, u) - 0.04 * sm(0.75, 1.4, u);
      return (
        <>
          <UnderwaterStage p={D.uw} t={t} />
          <Ink>
            <GlassDrop
              p={[D.uw[0], y, D.uw[2] - 0.04]}
              r={[0, 0, Math.PI / 2 - 0.25 + Math.sin(u * 5) * 0.08]}
              s={3}
              hot={1 - sm(0.1, 1.05, u)}
              glint={sm(0.6, 1.1, u)}
              t={t}
            />
          </Ink>
        </>
      );
    }
    case 'court': {
      // LAUGH STEP 1 props: fans up at the gigglers' mouths (one snaps shut 12.74); rupert holds the drop up by its tail
      const fans: React.ReactNode[] = [];
      for (const [who, v, snap] of [
        ['courtierB', 0, 99],
        ['courtierD', 1, 12.74],
      ] as [string, 0 | 1, number][]) {
        const h = pt(st, who, f, cam, vel, 'head');
        if (!h) continue;
        const d = new THREE.Vector3(cam.x - h[0], 0, cam.z - h[2]).normalize(),
          op = 1 - sm(snap, snap + 0.1, t),
          side = v ? 0.1 : -0.1;
        fans.push(
          <Fan
            key={who}
            p={[
              h[0] + d.x * 0.3 + d.z * side,
              h[1] - 0.17,
              h[2] + d.z * 0.3 - d.x * side,
            ]}
            r={[0, Math.atan2(d.x, d.z), v ? -0.35 : 0.35]}
            open={0.15 + 0.85 * op}
            v={v}
            s={1.7}
          />
        );
      }
      const rh = pt(st, 'rupert', f, cam, vel, 'handR');
      return (
        <>
          {court({})}
          <Ink>
            {fans}
            {rh && (
              <>
                <GlassDrop
                  p={hang(tow([rh[0], rh[1] - 0.02, rh[2]], cam, 0.12))}
                  r={[0, 0, HANG]}
                  s={HS}
                  t={t}
                  halo={1.5}
                />
                <Twinkle p={hang(tow(rh, cam, 0.14))} t={t} />
              </>
            )}
          </Ink>
        </>
      );
    }
    case 'duke':
      return (
        <>
          {court({})}
          <Ink>
            <Gloved>
              <Mitten
                kind="palm"
                owner="rupert"
                p={[D.dukeFg[0] + 0.01, D.dukeFg[1] - HR - 0.002, D.dukeFg[2]]}
                r={[0, Math.PI, 0.05]}
                s={1.05}
                cup={0.45}
              />
            </Gloved>
            <GlassDrop
              p={D.dukeFg}
              r={[0, 0.3, REST]}
              s={HS}
              t={t}
              halo={1.2}
            />
            <Ping p={D.dukeFg} t={t} />
          </Ink>
        </>
      );
    case 'swing':
    case 'swingHit':
    case 'swingKing': {
      // the hammer comes down onto the head (18.43), 0.5x slow bounce, flies out of the king's hand spinning away
      const hit = 18.43,
        u = t - hit,
        tS = u < 0 ? u : u * 0.35,
        top: V3 = D.pedDrop,
        L = 0.32;
      const piv: V3 = [top[0] - L, top[1] + HR + 0.06, top[2]];
      let hammer: React.ReactNode = null;
      if (u < 0) {
        const a = 1.5 * (1 - sm(-0.55, 0, u) ** 2.2);
        if (u > -0.7)
          hammer = (
            <group position={piv} rotation={[0, 0, -a]}>
              <Hammer p={[0, 0, 0]} r={[0, 0, -Math.PI / 2]} />
              <Mitten
                kind="fist"
                owner="king"
                p={[0.05, 0, 0.02]}
                r={[0, 0, 0]}
                s={1.1}
              />
            </group>
          );
      } else
        hammer = (
          <group
            position={[
              piv[0] - 0.6 * tS,
              piv[1] + 1.6 * tS - 2.5 * tS * tS,
              piv[2] + 0.2 * tS,
            ]}
            rotation={[0.4 * tS, 0, 9 * tS]}
          >
            <Hammer p={[0, 0, 0]} r={[0, 0, -Math.PI / 2]} />
          </group>
        );
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Ink>
            <GlassDrop
              p={top}
              r={[0, 0, REST]}
              s={HS}
              wobble={u >= 0 ? tS : -1}
              t={t}
              glint={1 + 1.4 * sm(18.75, 18.9, t)}
            />
            {hammer}
            {u >= 0 && u < 0.25 && (
              <Glow
                p={[top[0], top[1] + HR, top[2] + 0.02]}
                s={0.12 * (1 - u / 0.25)}
                kind="star"
              />
            )}
          </Ink>
        </>
      );
    }
    case 'anvil': {
      const land = 19.66,
        y = 0.45 * (1 - sm(19.45, land, t) ** 2),
        set = t >= 20.3;
      const dukeH = pt(st, 'duke', f, cam, vel, 'handR'),
        footH = pt(st, 'footman', f, cam, vel, 'handR');
      const sk = sm(21.1, 21.45, t),
        sp: V3 | null =
          t < 21.1
            ? footH && [footH[0], footH[1] - 0.05, footH[2]]
            : dukeH && [
                dukeH[0] + 0.05 * (1 - sk),
                dukeH[1] - 0.1 + 0.05 * sk,
                dukeH[2],
              ];
      const dh = pt(st, 'duke', f, cam, vel, 'handR');
      return (
        <>
          {court({ anvil: true, anvilAt: [A.anvil[0], y, A.anvil[2]] })}
          <Ink>
            {set && <Ping p={D.anvilDrop} t={t} s={0.07} />}
            {set ? (
              <GlassDrop
                p={D.anvilDrop}
                r={[0, 0, REST]}
                s={HS}
                t={t}
                halo={1.3}
              />
            ) : (
              dh && (
                <GlassDrop
                  p={hang(tow([dh[0], dh[1] - 0.02, dh[2]], cam, 0.12))}
                  r={[0, 0, HANG]}
                  s={HS}
                  t={t}
                />
              )
            )}
            {sp && (
              <Hammer
                p={sp}
                kind="sledge"
                r={t < 21.1 ? [0, 0, 0.25] : [0, 0, 0.25 + 0.9 * sk]}
                s={0.9}
              />
            )}
          </Ink>
        </>
      );
    }
    case 'cracks': {
      // sledge hits 22.52; anvil splits (0.5x slow 22.52-23.00); the drop pops up, lands intact on the floor, rolls, glints
      const hit = 22.52,
        u = t - hit,
        tS = u < 0 ? u : Math.min(u, 0.48) * 0.5 + Math.max(0, u - 0.48);
      const split = u < 0 ? 0 : sm(0, 0.55, tS),
        a = A.anvil;
      const sl: V3 =
        u < 0
          ? L3(
              [a[0] - 0.3, 1.45, a[2] + 0.05],
              [a[0], anvilTop() + 0.06, a[2]],
              sm(-0.45, 0, u) ** 1.6
            )
          : [a[0] - 0.02 * split, anvilTop() + 0.06 - 0.25 * split, a[2]];
      const t0 = D.anvilDrop;
      let dp: V3 = t0;
      if (u >= 0) {
        const v = tS;
        if (v < 0.42)
          dp = [
            t0[0] + 0.5 * v,
            t0[1] + 1.6 * v - 4.9 * v * v * 1.6,
            t0[2] + 0.35 * v,
          ];
        else {
          const w = v - 0.42;
          dp = [
            t0[0] + 0.21 + 0.25 * (1 - Math.exp(-w * 3)),
            HR,
            t0[2] + 0.147 + 0.1 * (1 - Math.exp(-w * 3)),
          ];
        }
        if (dp[1] < HR) dp[1] = HR;
      }
      const roll = u > 0.5 ? (1 - Math.exp(-(tS - 0.42) * 3)) * 6 : 0;
      return (
        <>
          {court({
            anvil: true,
            anvilCrack: u < 0 ? 0 : sm(0, 0.08, tS),
            anvilSplit: split,
            anvilChips: u < 0 ? -1 : tS,
          })}
          <Ink>
            <group position={sl} rotation={[0, 0, Math.PI - 0.15]}>
              <Hammer p={[0, -0.64, 0]} kind="sledge" />
            </group>
            <GlassDrop
              p={dp}
              r={[0, roll * 0.3, REST]}
              s={HS}
              t={t}
              halo={1.4}
              glint={1.4 + 1.2 * sm(22.95, 23.1, t)}
            />
            {u >= 0 && u < 0.7 && (
              <Sparks p={[a[0], anvilTop(), a[2]]} t={tS} s={0.8} />
            )}
          </Ink>
        </>
      );
    }
    case 'pistol': {
      const fire = t - 25.18,
        mz = pt(st, 'captain', f, cam, vel, 'handR');
      return (
        <>
          {court({ yardRod: true, cushionOnPedestal: false })}
          <Ink>
            <GlassDrop p={D.pedDrop} r={[0, 0, REST]} s={HS} t={t} halo={1.5} />
            <Ping p={D.pedDrop} t={t} s={0.08} />
            {t > 24.3 &&
              mz &&
              (() => {
                const pp = tow([mz[0], mz[1] + 0.01, mz[2]], cam, 0.1),
                  mzz: V3 = [pp[0] - 0.42 * 0.85, pp[1] + 0.055, pp[2]];
                return (
                  <>
                    <Pistol
                      p={pp}
                      r={[0, Math.PI, 0]}
                      s={0.85}
                      fire={fire >= 0 && fire < 0.35 ? fire * 0.5 : -1}
                    />
                    {fire >= 0.3 && (
                      <SmokeWisp p={mzz} t={fire} s={1.2} n={6} />
                    )}
                  </>
                );
              })()}
          </Ink>
        </>
      );
    }
    case 'bullet': {
      // super slow: the ball comes in from the left trailing smoke, hits the head at 27.20, splats flat, glances up-left; grape callback 28.65
      const c = D.pedDrop,
        bt = ((t - 26.72) / (27.2 - 26.72)) * 0.5,
        tt = t < 27.2 ? bt : 0.5 + (t - 27.2) * 0.32,
        gr = 0.0068 * HS;
      const gk = sm(28.2, 28.65, t),
        gOut = sm(28.8, 29.2, t),
        gp: V3 = [
          c[0] - HR - gr - 0.006,
          c[1] - HR + 0.12 * (1 - gk),
          c[2] - 0.004,
        ];
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Ink>
            <group
              ref={(g) => {
                if (g)
                  g.traverse((o) => {
                    const m = (o as THREE.Mesh).material as any;
                    if (m?.userData?.glass)
                      m.userData.u.uDeep.value.set('#a8b8c4');
                  });
              }}
            >
              <GlassDrop
                p={c}
                r={[0, 0, REST]}
                s={HS}
                wobble={t >= 27.2 ? (t - 27.2) * 0.3 : -1}
                t={t}
                glint={1 + 1.2 * sm(28.85, 28.95, t) * (1 - sm(29.1, 29.4, t))}
                halo={1.2}
              />
            </group>
            {t < 27.95 && (
              <BulletShot
                from={[c[0] - 0.7, c[1] + 0.01, c[2] + 0.35]}
                hit={[c[0] - HR * 0.6, c[1] + 0.006, c[2] + HR * 0.7]}
                away={[c[0] - 0.35, c[1] + 0.45, c[2] + 0.1]}
                t={tt}
                tHit={0.5}
                s={HS}
              />
            )}
            {t > 28.1 && <BigGrape p={gp} r={gr} />}
            {t > 28.1 && gOut < 1 && (
              <Gloved>
                <Mitten
                  kind="pinch"
                  owner="rupert"
                  p={[
                    gp[0] + 0.004,
                    gp[1] + 2 * gr + 0.004 + 0.15 * gOut,
                    gp[2] + 0.004,
                  ]}
                  r={[0, Math.PI, -0.9]}
                  s={1}
                />
              </Gloved>
            )}
          </Ink>
        </>
      );
    }
    case 'red': {
      // the plume's smoking stub; the drop on rupert's open palm until the duke's reaching hand closes on its tail (31.95), then it hangs
      // from his pinch as he raises it beside his red face (holdUp)
      const top = pt(st, 'duke', f, cam, vel, 'top'),
        pin = tip(st, 'duke', f, cam, vel),
        rp = tip(st, 'rupert', f, cam, vel, 'hand');
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Ink>
            {top && (
              <SmokeWisp
                p={[top[0] + 0.1, top[1] - 0.08, top[2]]}
                t={t}
                s={0.9}
                n={5}
              />
            )}
            {t < 31.95 && rp && (
              <>
                <Gloved>
                  <Mitten
                    kind="palm"
                    owner="rupert"
                    p={tow([rp[0], rp[1] + 0.02, rp[2]], cam, 0.06)}
                    r={[
                      0,
                      Math.atan2(cam.x - rp[0], cam.z - rp[2]) + Math.PI / 2,
                      0.05,
                    ]}
                    s={0.9}
                    cup={0.45}
                  />
                </Gloved>
                <GlassDrop
                  p={tow([rp[0], rp[1] + 0.022 + HR, rp[2]], cam, 0.06)}
                  r={[0, 0, REST]}
                  s={HS}
                  t={t}
                  halo={1.3}
                />
              </>
            )}
            {t >= 31.95 && pin && (
              <GlassDrop
                p={hang(tow(pin, cam, 0.04))}
                r={[
                  0,
                  0,
                  HANG + 0.12 * Math.sin(t * 5) * Math.exp(-(t - 31.95) * 2),
                ]}
                s={HS * 1.3}
                t={t}
                halo={1.4}
              />
            )}
          </Ink>
        </>
      );
    }
    case 'snap':
    case 'snapPalm':
    case 'snapFace': {
      // locked on the duke's raised hand + face: the tail snaps 34.03, crack races up (0.5x), 35.50 slow white flash + a dense powder and
      // shard burst around his fingers; hard cut (36.37) to his open palm holding a little heap of glitter; hard cut (36.97) to his pale face
      const tp0 = tip(st, 'duke', f, cam, vel),
        hand = tip(st, 'duke', f, cam, vel, 'hand'),
        burst = t - 35.5,
        snap = t - 34.03,
        race = sm(34.08, 35.45, t);
      const pin: V3 = tp0
          ? tow(tp0, cam, 0.04)
          : [D.snapDrop[0], D.snapDrop[1] + TIPL * 1.3, D.snapDrop[2]],
        c: V3 = [pin[0], pin[1] - TIPL * 1.3, pin[2]];
      const lowered = t >= 36.3;
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Ink>
            {burst < 0 && (
              <GlassDrop
                p={[c[0], c[1] - 0.01 * sm(34.03, 35.5, t), c[2]]}
                r={[0, 0, HANG]}
                s={HS * 1.3}
                snap={snap >= 0 ? snap * 0.25 : -1}
                race={race}
                t={t}
                halo={1.1}
              />
            )}
            {burst >= 0 && !lowered && (
              <GlassDrop p={c} s={HS * 1.7} burst={burst * 0.3} t={t} />
            )}
            {burst >= 0 && burst < 0.45 && (
              <>
                <Glow
                  p={[c[0], c[1], c[2] + 0.05]}
                  s={0.9 * (1 - burst / 0.45)}
                  kind="glowW"
                  op={1 - burst / 0.45}
                />
                <Glow
                  p={[c[0], c[1], c[2] + 0.06]}
                  s={0.6 * (1 - burst / 0.45)}
                  kind="star"
                />
              </>
            )}
            {lowered && hand && (
              <>
                <Mitten
                  kind="palm"
                  owner="duke"
                  p={tow([hand[0], hand[1] + 0.01, hand[2]], cam, 0.06)}
                  r={[
                    0,
                    Math.atan2(cam.x - hand[0], cam.z - hand[2]) - Math.PI / 2,
                    0.06,
                  ]}
                  s={1.1}
                  cup={0.7}
                />
                <GlassDrop
                  p={tow([hand[0] + 0.012, hand[1] + 0.03, hand[2]], cam, 0.06)}
                  s={HS * 0.8}
                  burst={2.2 + (t - 36.3) * 0.2}
                  palm={0.012}
                  t={t}
                />
              </>
            )}
          </Ink>
        </>
      );
    }
    case 'shell': {
      // hot drop plunges (38.36-39.15), the front half slices away (cutaway, 8 f @39.85), the outer layer turns blue first (40.36)
      const u = t - 37.45,
        y = 0.455 - 0.045 * sm(0.3, 2.6, u),
        sl = sm(39.75, 40.02, t),
        sh = sm(40.2, 41.4, t);
      return (
        <>
          <UnderwaterStage p={D.uw} t={t} />
          <Ink>
            <GlassDrop
              p={[D.uw[0], y, D.uw[2] + 0.05]}
              r={[0, 0, (Math.PI / 2 - 0.3) * (1 - sm(39.55, 39.95, t))]}
              s={4}
              hot={t < 39.75 ? 1 : 0}
              cut={t >= 39.75}
              slice={sl}
              shell={sh}
              coreHeat={1}
              glint={0}
              halo={0}
              t={t}
            />
            {t >= 39.75 && t < 40.6 && (
              <Glow
                p={[D.uw[0], y, D.uw[2] + 0.08]}
                s={0.12 * (1 - sm(39.75, 40.6, t))}
                kind="glowW"
                op={0.8}
              />
            )}
          </Ink>
        </>
      );
    }
    case 'squeeze': {
      // in the throne room, the half-section on the pedestal: core cools (42.95), shrinks (43.54), strands pull taut + the shell brightens (44.20-45.18)
      const heat = 1 - sm(42.6, 43.3, t),
        str = sm(44.1, 45.2, t);
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Ink>
            <GlassDrop
              p={D.secPed}
              r={[0, 0, REST]}
              s={SEC}
              cut
              shell={1}
              coreHeat={heat}
              strands={str}
              arrows={t > 44.4}
              glint={0}
              halo={0}
              t={t}
            />
          </Ink>
        </>
      );
    }
    case 'hithead': {
      // a hammer comes down on the section head (46.49), the blue shell flares at the contact, the hammer is thrown back up (0.5x)
      const hit = 46.49,
        u = t - hit,
        tS = u < 0 ? u : u * 0.5,
        c = D.secPed,
        R = 0.0065 * SEC,
        L = 0.32;
      const lift =
          u < 0
            ? 0.25 * sm(0, -0.4, u)
            : 0.35 * (1 - Math.exp(-tS * 3)) * Math.min(1, tS * 4),
        hy = c[1] + R + 0.06 + lift;
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Ink>
            <GlassDrop
              p={c}
              r={[0, 0, REST]}
              s={SEC}
              cut
              shell={1}
              coreHeat={0}
              strands={1}
              flare={u >= 0 ? Math.exp(-tS * 2.2) : 0}
              flarePt={[0, 1, 0]}
              glint={0}
              halo={0}
              wobble={u >= 0 ? tS : -1}
              t={t}
            />
            <group position={[c[0] - L, hy, c[2]]}>
              <Hammer p={[0, 0, 0]} r={[0, 0, -Math.PI / 2]} />
            </group>
          </Ink>
        </>
      );
    }
    case 'crack': {
      // on the pedestal in the throne room: the tail tip snaps 49.00; the white crack races tail -> head while a lead ball flies the
      // same way in the lane above - the crack reaches the head with the ball still mid-tail (51.98); flash 52.72; burst 53.64
      // crack front f = share of the tail run (0 tip .. 1 head), slowed while it creeps up on and passes the ball (~50.9 s)
      const pl = (q: [number, number][]) => {
        if (t <= q[0][0]) return q[0][1];
        for (let i = 1; i < q.length; i++)
          if (t <= q[i][0]) {
            const [a0, v0] = q[i - 1],
              [a1, v1] = q[i];
            return v0 + ((v1 - v0) * (t - a0)) / (a1 - a0);
          }
        return q[q.length - 1][1];
      };
      const f0 = pl([
          [49.1, 0],
          [50.75, 0.48],
          [51.2, 0.52],
          [51.98, 1],
        ]),
        tb = pl([
          [49.1, 0],
          [50.75, 1.65],
          [51.2, 1.7],
          [51.98, 2.48],
        ]); // a held beat (50.75-51.2) as the crack passes the ball
      const c = D.secPed,
        snap = t - 49.0,
        crack = t < 51.98 ? 0.5 * f0 : 0.5 + 0.5 * sm(51.98, 52.5, t),
        flash = sm(52.55, 52.85, t),
        burst = t - 53.64;
      const bx = c[0] + 0.14 - 0.012 * tb,
        by = c[1] + 0.065;
      return (
        <>
          {court({ cushionOnPedestal: false })}
          <Ink>
            {burst < 0 ? (
              <GlassDrop
                p={c}
                r={[0, 0, REST]}
                s={SEC}
                cut
                shell={1}
                coreHeat={0}
                strands={1}
                snap={snap >= 0 ? snap * 0.2 : -1}
                crack={crack}
                flash={flash}
                glint={0}
                halo={0}
                t={t}
              />
            ) : (
              <GlassDrop p={c} s={SEC} burst={burst * 0.7} t={t} />
            )}
            {snap >= 0 && snap < 0.3 && (
              <Glow
                p={[c[0] + 0.22, c[1] + 0.06, c[2] + 0.02]}
                s={0.1 * (1 - snap / 0.3)}
                kind="star"
              />
            )}
            {t < 53.9 && (
              <>
                <mesh
                  geometry={G.sph}
                  material={JM().ball}
                  position={[bx, by, c[2] + 0.025]}
                  scale={0.02}
                />
                <mesh
                  geometry={G.sph}
                  material={JM().hi}
                  position={[bx - 0.007, by + 0.009, c[2] + 0.04]}
                  scale={0.0055}
                  userData={{ noInk: true }}
                />
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <Glow
                    key={i}
                    p={[bx + i * 0.02, by, c[2] + 0.025]}
                    s={0.035 * (1 - i / 9)}
                    kind="glowW"
                    op={0.6}
                    c="#e8e4f0"
                  />
                ))}
              </>
            )}
          </Ink>
        </>
      );
    }
    case 'balloon': {
      // the jester's bladder survives three punches (55.90 / 56.45 / 56.95) while the window goes to dusk; one pin (57.40) -> POP (58.10)
      const hits = [55.9, 56.45, 56.95],
        pinAt = 58.1,
        B = D.bladder,
        K = 1.25;
      let dent = 0,
        wob = -1,
        fistX = 0,
        two = false,
        amp = 0.5,
        last = false;
      hits.forEach((h, i) => {
        const u = t - h;
        if (u > -0.18 && u < 0) {
          fistX = sm(-0.18, 0, u);
          dent = 0;
        }
        if (u >= 0 && u < 0.12) {
          fistX = 1;
          dent = sm(0, 0.05, u) * [0.6, 0.8, 1.0][i];
          two = i === 2;
        }
        if (u >= 0.12) {
          wob = u - 0.12;
          amp = i === 2 ? 0.5 : ([0.6, 0.85][i] ?? 0.6);
          last = i === 2;
          fistX = Math.max(fistX, 1 - (u - 0.1) / 0.18);
          two = two || (i === 2 && u < 0.3);
        }
      });
      const pinX = sm(57.0, 57.4, t) + 0.6 * sm(57.8, 58.1, t),
        pop = t >= pinAt ? t - pinAt : -1;
      const R = 0.17,
        by = 0.69,
        fx = -R * (1 - 0.7 * dent) - 0.01 - 0.25 * (1 - fistX),
        px =
          R * 1.02 +
          0.35 * (1 - Math.min(1, pinX)) -
          0.02 * Math.max(0, pinX - 1);
      // local frame (scaled K): punches travel +x (= world +z, duke on the left of a camera looking +x), the pin comes from +x
      return (
        <>
          {court({ dusk: sm(55.5, 57.2, t) })}
          <Ink>
            <group position={B} rotation={[0, -Math.PI / 2, 0]} scale={K}>
              <group
                position={
                  last && wob >= 0
                    ? [
                        -0.36 * sm(0, 0.09, wob) * (1 - sm(0.16, 0.5, wob)),
                        0.3 * sm(0, 0.09, wob) * (1 - sm(0.16, 0.5, wob)),
                        0,
                      ]
                    : [0, 0, 0]
                }
                rotation={[
                  0,
                  0,
                  -0.55 * dent +
                    (wob >= 0
                      ? amp * Math.exp(-wob * 4) * Math.cos(wob * 14)
                      : 0),
                ]}
              >
                <FoolsBladder
                  p={[0, 0, 0]}
                  dent={dent}
                  wob={wob}
                  pop={pop}
                  t={t}
                />
                <Mitten
                  kind="fist"
                  owner="jester"
                  p={[0.03, 0.58, 0.03]}
                  r={[0, 0, Math.PI / 2]}
                  s={0.9}
                />
                {fistX > 0.3 && (
                  <Mitten
                    kind="fist"
                    owner="duke"
                    p={[fx, by + (two ? 0.05 : 0), 0.02]}
                    s={0.9}
                  />
                )}
                {two && fistX > 0.3 && (
                  <Mitten
                    kind="fist"
                    owner="duke"
                    p={[fx, by - 0.06, 0.04]}
                    s={0.9}
                  />
                )}
                {pinX > 0 && pop < 0.4 && (
                  <>
                    <Hatpin
                      p={[px, by + 0.03, 0.02]}
                      r={[0, Math.PI, 0]}
                      s={1.3}
                    />
                    <Mitten
                      kind="pinch"
                      owner="jester"
                      p={[px + 0.3, by + 0.03, 0.02]}
                      s={0.9}
                    />
                  </>
                )}
              </group>
            </group>
          </Ink>
        </>
      );
    }
    case 'dayon':
    case 'handover':
    case 'dayonEnd': {
      // days later: new banners + ROYAL SOCIETY 1661 crate; the king hands over a drop + small hammer (61.20), the last frame mirrors f0
      const k = sm(60.9, 61.2, t),
        kh = pt(st, 'king', f, cam, vel, 'handR'),
        ed: V3 = kh
          ? tow(
              [
                kh[0] + 0.04,
                kh[1] - (t >= 61.967 ? 0.16 : 0.0) + HR + 0.01,
                kh[2],
              ],
              cam,
              0.12
            )
          : D.endDrop,
        ya = Math.atan2(cam.x - ed[0], cam.z - ed[2]);
      return (
        <>
          {court({ variant: 'later', cushionOnPedestal: false })}
          <Ink>
            {k > 0 && kh && (
              <>
                <Mitten
                  kind="palm"
                  owner="king"
                  p={[ed[0], ed[1] - HR - 0.002, ed[2]]}
                  r={[0, n === 'handover' ? ya : ya - Math.PI / 2, 0.05]}
                  s={1.05}
                  cup={0.45}
                />
                {n === 'handover' && (
                  <Hammer
                    p={[ed[0] + 0.05, ed[1] - HR - 0.03, ed[2] + 0.04]}
                    r={[Math.PI / 2, 0, -0.6]}
                    s={0.6}
                  />
                )}
                <Ping p={ed} t={t} />
                <GlassDrop
                  p={[ed[0], ed[1] + 0.006, ed[2]]}
                  r={[0, ya - Math.PI / 2 - 0.5, REST]}
                  s={HS * 1.5}
                  t={t}
                  halo={1.3}
                />
              </>
            )}
          </Ink>
        </>
      );
    }
  }
  return court({});
};
export const SetAfter: React.FC<Props> = () => null;
