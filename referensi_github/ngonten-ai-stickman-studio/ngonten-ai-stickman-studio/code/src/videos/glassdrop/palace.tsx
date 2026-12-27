// GLASSDROP exterior establishing shot (builder): a Banqueting-House-like Palladian palace front at Whitehall, afternoon.
// Lives at x = -80 (away from every other set). Built from the royalcourt kit's toon materials + ink.
import React from 'react';
import * as THREE from 'three';
import { Ink, rcToon, Glow, OrangeTree } from '../../engine/kits/royalcourt';
import { M, G, Tb } from '../../engine/kits/royalcourt/mats';
type V3 = [number, number, number];
export const PALACE = { x: -80, z: -6, w: 26, h: 12, d: 9 };
let _m: ReturnType<typeof mk> | null = null;
const mk = () => {
  const basic = (c: string) => {
    const m = new THREE.MeshBasicMaterial({ color: c });
    m.userData.noInk = true;
    return m;
  };
  return {
    stone: rcToon({ color: '#ead9b8', ink: '#6a5040' }),
    stoneD: rcToon({ color: '#cdb48c', ink: '#5a4030' }),
    rust: rcToon({ color: '#bfa27a', ink: '#4a3020' }),
    win: rcToon({ color: '#2c3c6a', emissive: '#101830', ink: '#0a0c20' }),
    winLit: rcToon({ color: '#f8d890', emissive: '#a87828', ink: '#5a3a10' }),
    frame: rcToon({ color: '#f6efe0', ink: '#6a5040' }),
    roof: rcToon({ color: '#5a5068', ink: '#201a2a' }),
    lawn: rcToon({ color: '#6aa04a', ink: '#24401a' }),
    gravel: rcToon({ color: '#d8c8a8', ink: '#6a5a40' }),
    flag: rcToon({ color: '#c0202a', ink: '#3e0612', side: THREE.DoubleSide }),
    flagB: rcToon({ color: '#2c3c8a', ink: '#0a0c30', side: THREE.DoubleSide }),
    pole: rcToon({ color: '#3a3040', ink: '#100c14' }),
    sky: basic('#9cc4f0'),
    skyH: basic('#f8dcb0'),
    hill: rcToon({ color: '#8aa878', ink: '#3a5030' }),
    coach: rcToon({ color: '#2a2230', ink: '#08060a' }),
    gold: rcToon({ color: '#e8b830', ink: '#5a3a08' }),
  };
};
const PM = () => (_m ??= mk());
/** t = seconds (flag flutter) */
export const Palace: React.FC<{ t?: number }> = ({ t = 0 }) => {
  const m = PM(),
    { x, z, w, h, d } = PALACE,
    fz = z + d / 2,
    bays = 7,
    bw = w / bays,
    out: React.ReactNode[] = [];
  for (let i = 0; i < bays; i++) {
    const bx = x - w / 2 + bw * (i + 0.5);
    for (const [wy, wh, lit] of [
      [3.2, 2.6, i === 3],
      [7.4, 2.8, i % 2 === 1],
    ] as [number, number, boolean][]) {
      out.push(
        <M
          key={i + 'w' + wy}
          m={lit ? m.winLit : m.win}
          p={[bx, wy, fz + 0.06]}
          s={[bw * 0.42, wh, 0.1]}
        />,
        <M
          key={i + 'f' + wy}
          m={m.frame}
          p={[bx, wy + wh / 2 + 0.25, fz + 0.12]}
          s={[bw * 0.6, 0.3, 0.2]}
        />,
        <M
          key={i + 's' + wy}
          m={m.frame}
          p={[bx, wy - wh / 2 - 0.12, fz + 0.14]}
          s={[bw * 0.55, 0.18, 0.26]}
        />
      );
    }
    if (i > 0)
      out.push(
        <M
          key={'pl' + i}
          m={m.stoneD}
          p={[x - w / 2 + bw * i, 7.4, fz + 0.18]}
          s={[0.45, 5.6, 0.3]}
        />
      ); // upper pilasters
  }
  return (
    <Ink>
      <group>
        {/* sky + far hills */}
        <M
          g={G.plane}
          m={m.sky}
          p={[x, 14, z - 40]}
          s={[220, 50, 1]}
          sh={false}
          rc={false}
        />
        <M
          g={G.plane}
          m={m.skyH}
          p={[x, 1.5, z - 39.5]}
          s={[220, 7, 1]}
          sh={false}
          rc={false}
        />
        {[-30, -10, 14, 34].map((dx, i) => (
          <M
            key={'h' + i}
            g={G.sph}
            m={m.hill}
            p={[x + dx, -2, z - 30]}
            s={[16, 5 + (i % 2) * 2, 4]}
            sh={false}
          />
        ))}
        {/* ground: lawn + gravel forecourt */}
        <M
          g={G.plane}
          m={m.lawn}
          p={[x, 0, z + 20]}
          s={[160, 90, 1]}
          r={[-Math.PI / 2, 0, 0]}
          sh={false}
        />
        <M
          g={G.plane}
          m={m.gravel}
          p={[x, 0.01, fz + 9]}
          s={[w + 6, 18, 1]}
          r={[-Math.PI / 2, 0, 0]}
          sh={false}
        />
        {/* the block: rusticated ground storey, piano nobile, entablature, balustrade, flat lead roof */}
        <M m={m.rust} p={[x, 2.6, z]} s={[w, 5.2, d]} />
        {Array.from({ length: 7 }, (_, i) => (
          <M
            key={'r' + i}
            m={m.stoneD}
            p={[x, 0.4 + i * 0.7, fz + 0.03]}
            s={[w + 0.06, 0.08, 0.1]}
            sh={false}
          />
        ))}
        <M m={m.stone} p={[x, 7.6, z]} s={[w, 5, d]} />
        <M m={m.frame} p={[x, 10.3, z]} s={[w + 0.6, 0.5, d + 0.6]} />
        <M m={m.stoneD} p={[x, 10.75, z]} s={[w + 0.3, 0.4, d + 0.3]} />
        {Array.from({ length: 26 }, (_, i) => (
          <M
            key={'b' + i}
            g={G.cyl8}
            m={m.frame}
            p={[x - w / 2 + 0.5 + (i * (w - 1)) / 25, 11.3, fz]}
            s={[0.12, 0.7, 0.12]}
          />
        ))}
        <M m={m.frame} p={[x, 11.7, fz]} s={[w, 0.18, 0.4]} />
        <M m={m.roof} p={[x, 11.2, z]} s={[w - 0.4, 0.6, d - 0.4]} />
        {out}
        {/* central doorway + steps */}
        <M m={m.coach} p={[x, 1.4, fz + 0.06]} s={[1.8, 2.8, 0.12]} />
        <M m={m.frame} p={[x, 3.0, fz + 0.15]} s={[2.6, 0.4, 0.3]} />
        {[0, 1, 2].map((i) => (
          <M
            key={'st' + i}
            m={m.stoneD}
            p={[x, 0.12 + i * 0.24, fz + 1.2 - i * 0.35]}
            s={[5 - i * 0.6, 0.24, 0.8]}
          />
        ))}
        {/* royal standard on the roof */}
        <Tb a={[x, 11.4, z]} b={[x, 16, z]} r={0.08} m={m.pole} />
        <group
          position={[x + 1.4, 15.2, z]}
          rotation={[0, 0.2 * Math.sin(t * 2), 0.05 * Math.sin(t * 3)]}
        >
          <M g={G.plane} m={m.flag} s={[2.8, 1.6, 1]} sh={false} />
          <M
            g={G.plane}
            m={m.flagB}
            p={[-0.7, 0.4, 0.01]}
            s={[1.4, 0.8, 1]}
            sh={false}
          />
        </group>
        {/* orange trees in boxes along the front, a waiting coach */}
        {[-10, -6, 6, 10].map((dx, i) => (
          <OrangeTree
            key={'o' + i}
            p={[x + dx, 0, fz + 2.5]}
            s={2.2}
            box
            seed={i + 3}
          />
        ))}
        <group position={[x + 7.5, 0, fz + 7]}>
          <M m={m.coach} p={[0, 1.4, 0]} s={[2.4, 1.4, 1.4]} />
          <M m={m.gold} p={[0, 2.15, 0]} s={[2.5, 0.12, 1.5]} />
          {[-0.9, 0.9].map((dx) =>
            [-0.75, 0.75].map((dz) => (
              <mesh
                key={dx + ':' + dz}
                geometry={G.torus}
                material={m.gold}
                position={[dx, 0.6, dz]}
                scale={[0.55, 0.55, 1.5]}
              />
            ))
          )}
        </group>
        <Glow
          p={[x + 30, 12, z - 38]}
          s={10}
          kind="glowW"
          op={0.5}
          c="#fff0c0"
        />
      </group>
    </Ink>
  );
};
