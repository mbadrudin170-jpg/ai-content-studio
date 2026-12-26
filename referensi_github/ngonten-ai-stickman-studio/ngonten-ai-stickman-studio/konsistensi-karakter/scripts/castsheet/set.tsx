// CASTSHEET set: a plain warm-grey studio backdrop + floor, nothing else (the character is the only subject).
import React from 'react';
import * as THREE from 'three';
import type { Tod } from '../../engine/look/look';
import type { Stage } from './stage';
export const AUDIO: { voice: string | null; bed: string | null } = {
  voice: null,
  bed: null,
};
export const useSetData = () => null;
type P = {
  d: unknown;
  f: number;
  st: Stage;
  cam: THREE.Vector3;
  vel: (THREE.Vector3 | null)[];
  tod: Tod;
};
const wall = new THREE.MeshBasicMaterial({ color: '#e9e4da' }),
  floor = new THREE.MeshBasicMaterial({ color: '#d8d0c2' }),
  line = new THREE.MeshBasicMaterial({ color: '#b8ae9c' });
export const SetBefore: React.FC<P> = () => (
  <>
    <mesh position={[0, 3, -1.5]} material={wall}>
      <planeGeometry args={[200, 60]} />
    </mesh>
    <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={floor}>
      <planeGeometry args={[200, 200]} />
    </mesh>
    {[0.5, 1.0, 1.5].map((y) => (
      <mesh key={y} position={[0, y, -1.49]} material={line}>
        <planeGeometry args={[200, 0.008]} />
      </mesh>
    ))}
  </>
);
export const SetAfter: React.FC<P> = () => null;
