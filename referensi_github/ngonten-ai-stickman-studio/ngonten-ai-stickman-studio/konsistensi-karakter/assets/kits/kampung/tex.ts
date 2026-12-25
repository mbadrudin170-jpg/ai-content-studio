// KIT kampung (OKSIGEN): canvas textures - warung sign, zinc roof, clock face, Dieng poster, O2 dot, sachet strips, keripik bag,
// house walls, road, gorengan. Every text a viewer reads is Indonesian and matches the script.
import * as THREE from 'three';

const cache = new Map<string, THREE.CanvasTexture>();
export function paint(
  key: string,
  w: number,
  h: number,
  fn: (g: CanvasRenderingContext2D, w: number, h: number) => void,
  rep?: [number, number]
) {
  let t = cache.get(key);
  if (t) return t;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  fn(g, w, h);
  t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (rep) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rep[0], rep[1]);
  }
  cache.set(key, t);
  return t;
}
const FONT = (px: number, w = 900) =>
  `${w} ${px}px "Baloo 2", "Nunito", "Arial Rounded MT Bold", Arial, sans-serif`;

/** WARKOP BU SRI fascia board: cream board, red hand-painted letters, small coffee cup */
export const signTex = () =>
  paint('k:sign', 1024, 192, (g, w, h) => {
    g.fillStyle = '#f3e6c4';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#c8302c';
    g.fillRect(0, 0, w, 14);
    g.fillRect(0, h - 14, w, 14);
    g.fillStyle = '#b8282a';
    g.font = FONT(112);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('WARKOP BU SRI', w / 2 + 40, h / 2 + 8);
    // cup
    g.fillStyle = '#3a2418';
    g.beginPath();
    g.roundRect(40, 62, 74, 80, 10);
    g.fill();
    g.lineWidth = 10;
    g.strokeStyle = '#3a2418';
    g.beginPath();
    g.arc(118, 100, 20, -1.4, 1.4);
    g.stroke();
    g.strokeStyle = '#8a6a4a';
    g.lineWidth = 6;
    for (const x of [58, 78, 98]) {
      g.beginPath();
      g.moveTo(x, 52);
      g.quadraticCurveTo(x + 10, 38, x, 22);
      g.stroke();
    }
  });
/** corrugated zinc: grey-blue ridges + rust streaks */
export const zincTex = () =>
  paint(
    'k:zinc',
    256,
    256,
    (g, w, h) => {
      for (let x = 0; x < w; x += 16) {
        const gr = g.createLinearGradient(x, 0, x + 16, 0);
        gr.addColorStop(0, '#8e9aa6');
        gr.addColorStop(0.5, '#c4ccd4');
        gr.addColorStop(1, '#7a8692');
        g.fillStyle = gr;
        g.fillRect(x, 0, 16, h);
      }
      g.fillStyle = 'rgba(160,80,40,.28)';
      for (const [x, y, l] of [
        [20, 0, 120],
        [90, 40, 180],
        [170, 10, 90],
        [210, 100, 140],
      ])
        g.fillRect(x, y, 10, l);
    },
    [6, 2]
  );
/** plank wall (kayu) */
export const plankTex = (base = '#c89a62', key = 'a') =>
  paint(
    'k:plank' + key,
    256,
    256,
    (g, w, h) => {
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32) {
        g.fillStyle = 'rgba(60,30,10,.35)';
        g.fillRect(0, y, w, 3);
        g.fillStyle = 'rgba(255,230,190,.12)';
        g.fillRect(0, y + 4, w, 4);
      }
      g.strokeStyle = 'rgba(80,40,10,.18)';
      g.lineWidth = 2;
      for (let i = 0; i < 14; i++) {
        const y = (i * 37) % h,
          x = (i * 71) % w;
        g.beginPath();
        g.moveTo(x, y + 10);
        g.quadraticCurveTo(x + 30, y + 14, x + 70, y + 9);
        g.stroke();
      }
    },
    [2, 2]
  );
/** painted plaster wall with a darker skirting and a little wear */
export const wallTex = (base: string, key: string) =>
  paint('k:wall' + key, 256, 256, (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,.12)';
    g.fillRect(0, h * 0.82, w, h * 0.18);
    g.fillStyle = 'rgba(255,255,255,.08)';
    for (let i = 0; i < 20; i++)
      g.fillRect((i * 53) % w, (i * 97) % (h * 0.8), 18, 6);
    g.fillStyle = 'rgba(90,60,40,.12)';
    for (let i = 0; i < 8; i++) {
      g.beginPath();
      g.ellipse((i * 83) % w, h * 0.8 - (i % 3) * 8, 14, 5, 0, 0, 7);
      g.fill();
    }
  });
/** clay roof tiles (genteng) */
export const tileTex = () =>
  paint(
    'k:tile',
    256,
    256,
    (g, w, h) => {
      g.fillStyle = '#c0582e';
      g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 32)
        for (let x = ((y / 32) % 2) * 16; x < w + 32; x += 32) {
          g.fillStyle = '#d8703e';
          g.beginPath();
          g.ellipse(x, y + 26, 15, 22, 0, Math.PI, 0);
          g.fill();
          g.fillStyle = 'rgba(70,20,10,.35)';
          g.fillRect(x - 15, y + 26, 30, 4);
        }
    },
    [4, 2]
  );
/** asphalt + dashed centre line (u along the road) */
export const roadTex = () =>
  paint(
    'k:road',
    512,
    256,
    (g, w, h) => {
      g.fillStyle = '#55555e';
      g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,.05)';
      for (let i = 0; i < 300; i++)
        g.fillRect((i * 97) % w, (i * 61) % h, 3, 3);
      g.fillStyle = 'rgba(0,0,0,.1)';
      for (let i = 0; i < 6; i++)
        g.fillRect((i * 131) % w, (i * 41) % h, 60, 18);
      g.fillStyle = '#f2ecd8';
      for (let x = 0; x < w; x += 128) g.fillRect(x + 16, h / 2 - 5, 72, 10);
      g.fillStyle = '#e8e2d0';
      g.fillRect(0, 6, w, 6);
      g.fillRect(0, h - 12, w, 6);
    },
    [8, 1]
  );
/** packed earth / paving in front of the warung */
export const yardTex = () =>
  paint(
    'k:yard',
    256,
    256,
    (g, w, h) => {
      g.fillStyle = '#c9b48e';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 160; i++) {
        g.fillStyle = i % 2 ? 'rgba(120,90,60,.16)' : 'rgba(255,240,210,.14)';
        g.beginPath();
        g.ellipse(
          (i * 67) % w,
          (i * 113) % h,
          3 + (i % 4),
          2 + (i % 3),
          0,
          0,
          7
        );
        g.fill();
      }
    },
    [6, 6]
  );
/** wall clock face: cream, bold numbers, minute ticks (hands are separate meshes) */
export const clockTex = () =>
  paint('k:clock', 512, 512, (g, w) => {
    const c = w / 2;
    g.fillStyle = '#fbf6ea';
    g.beginPath();
    g.arc(c, c, c - 4, 0, 7);
    g.fill();
    g.lineWidth = 26;
    g.strokeStyle = '#c8302c';
    g.beginPath();
    g.arc(c, c, c - 14, 0, 7);
    g.stroke();
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2,
        r0 = i % 5 ? c - 52 : c - 68,
        r1 = c - 36;
      g.lineWidth = i % 5 ? 4 : 10;
      g.strokeStyle = '#2a2026';
      g.beginPath();
      g.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0);
      g.lineTo(c + Math.sin(a) * r1, c - Math.cos(a) * r1);
      g.stroke();
    }
    g.fillStyle = '#2a2026';
    g.font = FONT(64);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (let i = 1; i <= 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.fillText(
        String(i),
        c + Math.sin(a) * (c - 112),
        c - Math.cos(a) * (c - 112) + 4
      );
    }
  });
/** tourism poster on the warung wall: painted Dieng plateau (green terraced hills, a crater lake, misty peaks) + label */
export const posterTex = () =>
  paint('k:poster', 512, 720, (g, w, h) => {
    g.fillStyle = '#f6efdc';
    g.fillRect(0, 0, w, h);
    const top = 30,
      ph = 470;
    const sky = g.createLinearGradient(0, top, 0, top + ph);
    sky.addColorStop(0, '#8cc4ec');
    sky.addColorStop(1, '#e8f2f0');
    g.fillStyle = sky;
    g.fillRect(30, top, w - 60, ph);
    const hill = (pts: [number, number][], c: string) => {
      g.fillStyle = c;
      g.beginPath();
      g.moveTo(30, top + ph);
      for (const [x, y] of pts) g.lineTo(x, y);
      g.lineTo(w - 30, top + ph);
      g.closePath();
      g.fill();
    };
    hill(
      [
        [30, 230],
        [120, 150],
        [200, 120],
        [260, 160],
        [340, 90],
        [420, 140],
        [482, 170],
      ],
      '#7a9ab8'
    );
    hill(
      [
        [30, 300],
        [110, 250],
        [190, 270],
        [280, 220],
        [380, 260],
        [482, 240],
      ],
      '#5a9a5a'
    );
    hill(
      [
        [30, 380],
        [140, 330],
        [250, 360],
        [360, 320],
        [482, 350],
      ],
      '#3f7f42'
    );
    g.strokeStyle = 'rgba(30,70,30,.45)';
    g.lineWidth = 4;
    for (let y = 400; y < top + ph; y += 18) {
      g.beginPath();
      g.moveTo(30, y);
      g.quadraticCurveTo(w / 2, y - 14, w - 30, y);
      g.stroke();
    }
    g.fillStyle = '#5ab4a0';
    g.beginPath();
    g.ellipse(300, 430, 90, 24, 0, 0, 7);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,.5)';
    g.fillRect(240, 424, 50, 4);
    g.fillStyle = 'rgba(255,255,255,.55)';
    for (const [x, y] of [
      [150, 210],
      [330, 190],
      [420, 230],
    ]) {
      g.beginPath();
      g.ellipse(x, y, 70, 12, 0, 0, 7);
      g.fill();
    }
    // peak marker
    g.fillStyle = '#c8302c';
    g.beginPath();
    g.moveTo(340, 90);
    g.lineTo(340, 40);
    g.lineTo(376, 52);
    g.lineTo(340, 64);
    g.fill();
    g.fillRect(337, 40, 5, 52);
    g.fillStyle = '#1f3a6a';
    g.font = FONT(108);
    g.textAlign = 'center';
    g.textBaseline = 'alphabetic';
    g.fillText('DIENG', w / 2, 600);
    g.fillStyle = '#c8302c';
    g.font = FONT(64);
    g.fillText('±2.000 mdpl', w / 2, 676);
    g.strokeStyle = '#2a2026';
    g.lineWidth = 6;
    g.strokeRect(3, 3, w - 6, h - 6);
  });
/** red O2 dot (oxygen molecule marker) */
export const o2Tex = () =>
  paint('k:o2', 128, 128, (g, w) => {
    const c = w / 2;
    g.fillStyle = '#2a1426';
    g.beginPath();
    g.arc(c, c, c - 2, 0, 7);
    g.fill();
    const gr = g.createRadialGradient(c - 14, c - 16, 6, c, c, c - 8);
    gr.addColorStop(0, '#ff7a6a');
    gr.addColorStop(1, '#d8282a');
    g.fillStyle = gr;
    g.beginPath();
    g.arc(c, c, c - 9, 0, 7);
    g.fill();
    g.fillStyle = '#fff';
    g.font = FONT(54);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('O', c - 6, c + 4);
    g.font = FONT(30);
    g.fillText('2', c + 22, c + 20);
  });
/** sachet strip (renteng): 6 sachets in a column, brand colours, no real brand names */
export const sachetTex = (i: number) =>
  paint('k:sachet' + i, 64, 384, (g, w, h) => {
    const cols = [
      ['#c8302c', '#f2d040'],
      ['#2a5fa8', '#f4f0e8'],
      ['#3a2418', '#e8b830'],
      ['#2f8a4a', '#f4f0e8'],
      ['#e87a2a', '#fff4d8'],
    ][i % 5];
    for (let k = 0; k < 6; k++) {
      const y = k * 64;
      g.fillStyle = cols[0];
      g.fillRect(2, y + 2, w - 4, 60);
      g.fillStyle = cols[1];
      g.beginPath();
      g.arc(w / 2, y + 30, 14, 0, 7);
      g.fill();
      g.fillStyle = 'rgba(255,255,255,.3)';
      g.fillRect(6, y + 6, 6, 50);
      g.fillStyle = 'rgba(0,0,0,.25)';
      g.fillRect(0, y + 62, w, 2);
    }
  });
/** keripik bag print */
export const keripikTex = () =>
  paint('k:keripik', 512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#f2b02a');
    gr.addColorStop(1, '#e0702a');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#c8302c';
    g.fillRect(0, 150, w, 120);
    g.fillStyle = '#fff6e0';
    g.font = FONT(96);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('KERIPIK', w / 2, 212);
    g.fillStyle = '#5a2a10';
    g.font = FONT(56);
    g.fillText('singkong', w / 2, 320);
    for (const [x, y] of [
      [130, 410],
      [250, 430],
      [370, 405],
    ]) {
      g.fillStyle = '#f8d878';
      g.beginPath();
      g.ellipse(x, y, 52, 30, 0.3, 0, 7);
      g.fill();
      g.strokeStyle = '#a86a2a';
      g.lineWidth = 4;
      g.stroke();
    }
    g.fillStyle = 'rgba(255,255,255,.35)';
    g.fillRect(40, 20, 30, 470);
  });
/** jar label + legend card */
export const jarLabelTex = () =>
  paint('k:jarlabel', 512, 160, (g, w, h) => {
    g.fillStyle = '#fbf6ea';
    g.beginPath();
    g.roundRect(4, 4, w - 8, h - 8, 26);
    g.fill();
    g.lineWidth = 8;
    g.strokeStyle = '#2a2026';
    g.stroke();
    g.fillStyle = '#1f3a6a';
    g.font = FONT(104);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('UDARA', w / 2, h / 2 + 8);
  });
export const legendTex = () =>
  paint('k:legend', 640, 400, (g, w, h) => {
    g.fillStyle = '#fbf6ea';
    g.fillRect(0, 0, w, h);
    g.lineWidth = 10;
    g.strokeStyle = '#2a2026';
    g.strokeRect(5, 5, w - 10, h - 10);
    const row = (y: number, c: string, t: string) => {
      g.fillStyle = '#2a2026';
      g.beginPath();
      g.arc(80, y, 40, 0, 7);
      g.fill();
      g.fillStyle = c;
      g.beginPath();
      g.arc(80, y, 32, 0, 7);
      g.fill();
      g.fillStyle = '#2a2026';
      g.font = FONT(76);
      g.textAlign = 'left';
      g.textBaseline = 'middle';
      g.fillText(t, 150, y + 6);
    };
    row(90, '#4a7ad8', 'nitrogen 78%');
    row(200, '#e2302c', 'oksigen 21%');
    row(310, '#f2c63a', 'lainnya 1%');
  });
/** gorengan display: fried snacks behind glass */
export const gorenganTex = () =>
  paint('k:goreng', 512, 256, (g, w, h) => {
    g.fillStyle = '#f6efe0';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26; i++) {
      const x = 24 + ((i * 89) % (w - 40)),
        y = 60 + ((i * 53) % 150);
      g.fillStyle = ['#d89a3a', '#c8802a', '#e8b850', '#b8702a'][i % 4];
      g.beginPath();
      g.ellipse(x, y, 34, 20, (i % 5) * 0.4, 0, 7);
      g.fill();
      g.strokeStyle = 'rgba(90,40,10,.6)';
      g.lineWidth = 4;
      g.stroke();
    }
  });
/** small shop text on a house across the road */
export const shopTex = (t: string, bg: string, fg: string) =>
  paint('k:shop' + t, 512, 128, (g, w, h) => {
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);
    g.fillStyle = fg;
    g.font = FONT(78);
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(t, w / 2, h / 2 + 6);
    g.lineWidth = 8;
    g.strokeStyle = 'rgba(0,0,0,.35)';
    g.strokeRect(4, 4, w - 8, h - 8);
  });
/** banana leaf */
export const leafTex = () =>
  paint('k:leaf', 128, 512, (g, w, h) => {
    g.fillStyle = '#4a9a3e';
    g.beginPath();
    g.moveTo(w / 2, 0);
    g.quadraticCurveTo(w + 10, h * 0.4, w / 2, h);
    g.quadraticCurveTo(-10, h * 0.4, w / 2, 0);
    g.fill();
    g.strokeStyle = '#2e6a2a';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(w / 2, 0);
    g.lineTo(w / 2, h);
    g.stroke();
    g.lineWidth = 2;
    for (let y = 30; y < h; y += 22) {
      g.beginPath();
      g.moveTo(w / 2, y);
      g.lineTo(10, y + 30);
      g.moveTo(w / 2, y);
      g.lineTo(w - 10, y + 30);
      g.stroke();
    }
  });
/** soft round puff (exhaust / gas wisp) */
export const puffTex = () =>
  paint('k:puff', 128, 128, (g, w) => {
    const gr = g.createRadialGradient(w / 2, w / 2, 4, w / 2, w / 2, w / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.6, 'rgba(255,255,255,.5)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, w);
  });
/** gas wisp: a wavy pale stroke */
export const wispTex = () =>
  paint('k:wisp', 64, 256, (g, w, h) => {
    g.strokeStyle = 'rgba(255,255,255,.95)';
    g.lineWidth = 10;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(w / 2, h - 8);
    for (let y = h - 8; y > 8; y -= 4)
      g.lineTo(w / 2 + Math.sin(y / 22) * 16, y);
    g.stroke();
  });
