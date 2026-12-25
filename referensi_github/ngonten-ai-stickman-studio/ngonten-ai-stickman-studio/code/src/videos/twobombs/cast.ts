// TWO BOMBS cast: added to the engine's LOOKS / SHAPES tables at import time (no engine edits). Injuries (burns, bandages)
// are painted into the cached face / body canvases in the browser (paintInjuries), so they stay locked to the head.
import {
  EXPR,
  LOOKS,
  SHAPES,
  headTex,
  accTex,
  bodyTex,
  type Who,
  type Look,
} from '../../engine/chars/charparts';

export const W = {
  tsu: 'tsutomu' as Who,
  burn: 'tsutomuBurn' as Who,
  band: 'tsutomuBand' as Who,
  bandT: 'tsutomuBandT' as Who,
  old: 'tsutomuOld' as Who,
  boss: 'boss' as Who,
  clerkA: 'clerkA' as Who,
  clerkB: 'clerkB' as Who,
  walkerA: 'walkerA' as Who,
  walkerB: 'walkerB' as Who,
};
const TSU: Look = {
  skin: '#f2d6bd',
  hair: '#1e1a1c',
  hairStyle: 'part',
  outfit: 'vest',
  main: '#f4f1ea',
  second: '#fbfaf6',
  accent: '#3a4a6a',
  pants: '#3a3a46',
  shoe: '#2a1d1a',
};
const L = LOOKS as Record<string, Look>,
  S = SHAPES as Record<string, any>;
L.tsutomu = TSU;
L.tsutomuBurn = { ...TSU, main: '#ece2d0', second: '#f2ece0' };
L.tsutomuBand = { ...TSU };
L.tsutomuBandT = { ...TSU, scale: 0.78 }; // v5: train-window passenger (head fits the carriage window)
L.tsutomuOld = {
  skin: '#f2d6bd',
  hair: '#dcd8d4',
  hairStyle: 'part',
  outfit: 'vest',
  main: '#8a7058',
  second: '#f4ead6',
  accent: '#5a6a8a',
  pants: '#4a4a52',
  glasses: true,
  scale: 0.94,
  shoe: '#2a1d1a',
};
L.boss = {
  skin: '#f0d8c2',
  hair: '#a8a4a8',
  hairStyle: 'slick',
  outfit: 'suit',
  main: '#3a3c4a',
  second: '#f8f4ea',
  accent: '#8a2a2a',
  pants: '#30323e',
  glasses: true,
  mustache: true,
  wide: 1.16,
  belly: 0.12,
  shoe: '#16161c',
};
L.clerkA = {
  skin: '#f2d6bd',
  hair: '#2a2024',
  hairStyle: 'slick',
  outfit: 'vest',
  main: '#6a6e7a',
  second: '#f4f1ea',
  accent: '#2f6f73',
  pants: '#3a3a46',
  glasses: true,
  shoe: '#2a1d1a',
};
L.clerkB = {
  skin: '#f2d6bd',
  hair: '#1e1a1c',
  hairStyle: 'bob',
  outfit: 'dress',
  main: '#5a6a8a',
  second: '#f4ead6',
  accent: '#2c3449',
  dots: '#e8e0f0',
  scale: 0.96,
  shoe: '#3a2620',
};
L.walkerA = {
  skin: '#f2d6bd',
  hair: '#1e1a1c',
  hairStyle: 'bun',
  outfit: 'dress',
  main: '#4a5a7a',
  second: '#f4ead6',
  accent: '#8a3a3a',
  dots: '#d8dcec',
  scale: 0.95,
  shoe: '#3a2620',
};
L.walkerB = {
  skin: '#e8c4a4',
  hair: '#1e1a1c',
  hairStyle: 'part',
  hat: 'cap',
  hatCol: '#5a6a4a',
  outfit: 'vest',
  main: '#7a7a5a',
  second: '#efe8d8',
  accent: '#3a3a30',
  pants: '#5a5a4a',
  shoe: '#2a1d1a',
};
// v3: haunted - wide white eyes, worried brows, small wavy mouth, a slight tremble (for "One bomb... the whole city": never a grin)
(EXPR as any).haunted = {
  e: 'white',
  b: 'worried',
  m: 'wavy',
  fx: { sweat: 1, shake: 0.6 },
};
// v8: shaken - same eyes/brows, but a FROWN-family mouth so every talking viseme opens with the corners DOWN (the flat-family D read as a grin)
(EXPR as any).shaken = {
  e: 'white',
  b: 'worried',
  m: 'frown',
  fx: { sweat: 1, shake: 0.6 },
};
const T0 = {
  w: 1.0,
  h: 0.98,
  jaw: -0.02,
  sq: 2.15,
  sk: 0.02,
  lean: 0.0,
  tilt: 0,
};
S.tsutomu = T0;
S.tsutomuBurn = T0;
S.tsutomuBand = T0;
S.tsutomuBandT = T0;
S.tsutomuOld = {
  w: 1.01,
  h: 0.97,
  jaw: 0.06,
  sq: 2.1,
  sk: -0.02,
  lean: 0.02,
  tilt: 0,
};
S.boss = {
  w: 1.05,
  h: 0.97,
  jaw: 0.14,
  sq: 2.4,
  sk: 0.03,
  lean: -0.015,
  tilt: 0,
};
S.clerkA = { w: 0.98, h: 1.0, jaw: -0.05, sq: 2.3, sk: 0.02, lean: 0, tilt: 0 };
S.clerkB = {
  w: 1.0,
  h: 0.98,
  jaw: -0.04,
  sq: 2.05,
  sk: -0.03,
  lean: 0,
  tilt: 0,
};
S.walkerA = {
  w: 1.01,
  h: 0.98,
  jaw: 0.0,
  sq: 2.05,
  sk: 0.02,
  lean: 0.01,
  tilt: 0,
};
S.walkerB = {
  w: 1.03,
  h: 0.97,
  jaw: 0.1,
  sq: 2.35,
  sk: -0.02,
  lean: 0,
  tilt: -0.1,
};

// ---------------------------------------------------------------------------------------------- injuries (browser only)
type C2 = CanvasRenderingContext2D;
const INK = '#241726';
function on(
  p: { tex: any; w: number; ax: number; ay: number },
  draw: (g: C2) => void,
  op: GlobalCompositeOperation = 'source-over'
) {
  const c = p.tex.image as HTMLCanvasElement,
    g = c.getContext('2d')!,
    ppm = c.width / p.w;
  g.save();
  g.setTransform(ppm, 0, 0, ppm, p.ax * ppm, p.ay * ppm);
  g.globalCompositeOperation = op;
  g.lineJoin = 'round';
  g.lineCap = 'round';
  draw(g);
  g.restore();
  p.tex.needsUpdate = true;
}
const blob = (
  g: C2,
  x: number,
  y: number,
  rx: number,
  ry: number,
  n: number,
  seed: number
) => {
  g.beginPath();
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2,
      k = 0.82 + 0.3 * Math.abs(Math.sin(seed * 3.1 + i * 2.3));
    const px = x + Math.cos(a) * rx * k,
      py = y + Math.sin(a) * ry * k;
    if (i) g.lineTo(px, py);
    else g.moveTo(px, py);
  }
  g.closePath();
};
/** burns: raw pink-red skin with darker red blotches and a pale blister rim (stylised, non-graphic) */
function burn(
  g: C2,
  x: number,
  y: number,
  rx: number,
  ry: number,
  seed: number
) {
  const gr = g.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry));
  // darker, textured red-brown (v1 read as a blush): raw centre, brown crust flecks, a pale peeled-skin rim line
  gr.addColorStop(0, 'rgba(150,42,32,.97)');
  gr.addColorStop(0.6, 'rgba(178,72,52,.93)');
  gr.addColorStop(0.9, 'rgba(196,110,86,.6)');
  gr.addColorStop(1, 'rgba(200,130,110,0)');
  blob(g, x, y, rx, ry, 16, seed);
  g.fillStyle = gr;
  g.fill();
  g.fillStyle = 'rgba(92,34,26,.75)';
  for (let i = 0; i < 9; i++) {
    const a = seed * 7 + i * 2.4,
      d = 0.25 + 0.45 * Math.abs(Math.sin(seed + i * 1.7));
    blob(
      g,
      x + Math.cos(a) * rx * d,
      y + Math.sin(a) * ry * d,
      rx * 0.13,
      ry * 0.11,
      7,
      seed + i
    );
    g.fill();
  }
  blob(g, x, y, rx * 0.86, ry * 0.86, 16, seed);
  g.lineWidth = 0.005;
  g.strokeStyle = 'rgba(245,225,205,.8)';
  g.stroke();
}
const gauze = (g: C2, pts: [number, number][], w: number) => {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  g.lineWidth = w + 0.014;
  g.strokeStyle = INK;
  g.stroke();
  g.lineWidth = w;
  g.strokeStyle = '#fbf8f2';
  g.stroke();
  g.lineWidth = 0.003;
  g.strokeStyle = 'rgba(150,140,160,.7)';
  for (const o of [-0.3, 0.3]) {
    g.beginPath();
    pts.forEach(([x, y], i) =>
      i ? g.lineTo(x, y + w * o) : g.moveTo(x, y + w * o)
    );
    g.stroke();
  }
};
let DONE = false;
export function paintInjuries() {
  if (DONE || typeof document === 'undefined') return;
  DONE = true;
  // --- BURNED (just after the blast): left cheek + temple burn on the head, scorched shirt + red shoulder burn ---
  for (const v of ['front', 'side'] as const)
    on(
      headTex(W.burn, v),
      (g) => {
        const x = v === 'side' ? 0.0 : 0.13;
        burn(g, x, 0.08, 0.085, 0.1, 1.3);
        burn(g, x + 0.03, -0.07, 0.06, 0.05, 2.1);
      },
      'source-atop'
    );
  on(accTex(W.burn), (g) => {
    g.strokeStyle = 'rgba(120,40,40,.55)';
    g.lineWidth = 0.006;
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.moveTo(0.06 + i * 0.03, 0.1);
      g.lineTo(0.08 + i * 0.03, 0.13);
      g.stroke();
    }
  });
  for (const v of ['front', 'side'] as const)
    on(
      bodyTex(W.burn, v),
      (g) => {
        const sx = v === 'side' ? 0.0 : 0.075;
        g.fillStyle = 'rgba(90,60,50,.35)';
        blob(g, sx, -0.42, 0.09, 0.08, 12, 4.2);
        g.fill();
        blob(g, sx - 0.06, -0.2, 0.04, 0.05, 10, 1.1);
        g.fill(); // scorch
        burn(g, sx + 0.02, -0.44, 0.06, 0.05, 3.3); // burn through the torn shirt
        g.strokeStyle = INK;
        g.lineWidth = 0.005;
        g.beginPath();
        g.moveTo(sx - 0.03, -0.49);
        g.lineTo(sx, -0.45);
        g.lineTo(sx - 0.02, -0.4);
        g.stroke(); // tear
      },
      'source-atop'
    );
  for (const who of [W.band, W.bandT]) {
    // --- BANDAGED (next day + Nagasaki): forehead wrap + pad over the left eye/cheek, burn edge peeking out, shoulder dressing ---
    for (const v of ['front', 'side'] as const)
      on(
        headTex(who, v),
        (g) => {
          const x = v === 'side' ? -0.02 : 0;
          gauze(
            g,
            [
              [-0.32, -0.115 + x * 0.3],
              [0, -0.135],
              [0.32, -0.11],
            ],
            0.06
          );
        },
        'source-atop'
      );
    on(accTex(who), (g) => {
      // v5: ONE simple flat dressing - an opaque off-white pad over the left eye, held by a wide diagonal bandage wrap that runs from
      // the forehead band down past the ear; no tape strips, no outline bulge, all clipped inside the head silhouette
      g.save();
      g.beginPath();
      g.ellipse(0, 0, 0.245, 0.24, 0, 0, 7);
      g.clip();
      g.beginPath();
      g.roundRect(0.02, -0.06, 0.18, 0.17, 0.04);
      g.fillStyle = '#ebe4d6';
      g.fill(); // pad: soft cream square, no ring outline (an outlined circle read as a lens)
      gauze(
        g,
        [
          [-0.04, -0.2],
          [0.08, -0.04],
          [0.2, 0.09],
          [0.3, 0.16],
        ],
        0.07
      );
      g.restore();
    });
    for (const v of ['front', 'side'] as const)
      on(
        bodyTex(who, v),
        (g) => {
          const sx = v === 'side' ? 0.0 : 0.075;
          gauze(
            g,
            [
              [sx - 0.09, -0.5],
              [sx + 0.02, -0.43],
              [sx + 0.1, -0.36],
            ],
            0.05
          );
          gauze(
            g,
            [
              [sx - 0.08, -0.36],
              [sx + 0.04, -0.42],
              [sx + 0.11, -0.47],
            ],
            0.04
          );
        },
        'source-atop'
      );
  }
}
