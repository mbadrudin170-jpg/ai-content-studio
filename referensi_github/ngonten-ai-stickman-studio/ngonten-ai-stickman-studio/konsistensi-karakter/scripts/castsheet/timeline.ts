// CASTSHEET timeline: no voice. One frame per pose, 12 poses per character.
import { CAST } from './cast';
export const FPS = 30;
export const POSES = 12;
export const OLD_TOTAL = CAST.length * POSES;
export const WORDS: [string, number, number][] = [['sheet', 0, 0.01]];
export const CAPS: [number, number][] = [];
export const SHOT_START: Record<string, number> = { sheet: 0 };
export const SHOT_REAL: Record<string, number> = { sheet: 0 };
export const WORDS_REAL = WORDS;
export const END_REAL = OLD_TOTAL / 30;
export const VOICE_END = OLD_TOTAL / 30;
export const WARP: [number, number][] = [
  [0, 0],
  [END_REAL, END_REAL],
];
export const warp = (t: number) => t;
