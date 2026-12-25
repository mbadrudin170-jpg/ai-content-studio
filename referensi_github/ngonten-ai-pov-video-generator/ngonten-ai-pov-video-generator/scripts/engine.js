/* Mesin render POV Bencana. Dipanggil oleh make.py: setup(data) lalu frame(t) -> JPEG base64. */
const T = THREE,
  W = 720,
  H = 1280,
  INK = 0x1c100c;
let R, scene, cam, hands, handScene, handCam, out, cx, D, sun, hemi;
const sets = {},
  mats = {};
let chars = {},
  horde = [],
  tracks = [],
  labelsNow = [];

/* ---------- bentuk dasar ---------- */
const ramp = new T.DataTexture(
  new Uint8Array([140, 205, 255]),
  3,
  1,
  T.RedFormat
);
ramp.needsUpdate = true;
const mat = (c) =>
  mats[c] ||
  (mats[c] = new T.MeshToonMaterial({ color: c, gradientMap: ramp }));
const inkMat = new T.MeshBasicMaterial({ color: INK, side: T.BackSide });
function add(p, geo, color, x = 0, y = 0, z = 0, ink = 0) {
  const m = new T.Mesh(
    geo,
    typeof color === 'object' && color.isMaterial ? color : mat(color)
  );
  m.position.set(x, y, z);
  p.add(m);
  if (ink) {
    geo.computeBoundingBox();
    const s = new T.Vector3();
    geo.boundingBox.getSize(s);
    const o = new T.Mesh(geo, inkMat);
    o.scale.set(
      1 + ink / Math.max(s.x, 0.05),
      1 + ink / Math.max(s.y, 0.05),
      1 + ink / Math.max(s.z, 0.05)
    );
    m.add(o);
  }
  return m;
}
const box = (p, w, h, d, c, x, y, z, ink) =>
  add(p, new T.BoxGeometry(w, h, d), c, x, y, z, ink);
const cyl = (p, r, h, c, x, y, z, ink, r2) =>
  add(p, new T.CylinderGeometry(r2 ?? r, r, h, 12), c, x, y, z, ink);
const ball = (p, r, c, x, y, z, ink) =>
  add(p, new T.SphereGeometry(r, 18, 14), c, x, y, z, ink);
const cap = (p, r, l, c, x, y, z, ink) =>
  add(p, new T.CapsuleGeometry(r, l, 4, 10), c, x, y, z, ink);
const grp = (p, x = 0, y = 0, z = 0) => {
  const g = new T.Group();
  g.position.set(x, y, z);
  p.add(g);
  return g;
};
const rnd = (i) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ease = (v) => {
  v = clamp(v);
  return v * v * (3 - 2 * v);
};
const lerp = (a, b, k) => a + (b - a) * k;

function sign(p, text, w, h, x, y, z, bg = '#c4302b', fg = '#fff') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = Math.round((512 * h) / w);
  const g = c.getContext('2d');
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  g.fillStyle = fg;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  let s = c.height * 0.62;
  g.font = `900 ${s}px Nunito`;
  while (g.measureText(text).width > c.width * 0.92)
    g.font = `900 ${--s}px Nunito`;
  g.fillText(text, c.width / 2, c.height / 2);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return add(
    p,
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map: t }),
    x,
    y,
    z
  );
}

/* ---------- tokoh ---------- */
function makeChar(o, zombie) {
  const root = new T.Group(),
    body = grp(root),
    u = {};
  const skin = zombie ? 0x8fa883 : o.kulit || '#b5714a';
  const shirt = o.baju || '#3b6ea5',
    pants = o.celana || '#2f3b52',
    shoes = o.sepatu || '#26201d';
  const hair = o.rambut || '#1d1410';
  u.hips = grp(body, 0, 0.78, 0);
  u.legs = [-1, 1].map((s) => {
    const l = grp(u.hips, s * 0.13, 0, 0);
    cap(l, 0.11, 0.17, pants, 0, -0.17, 0, 0.03);
    const shin = grp(l, 0, -0.35, 0);
    cap(shin, 0.095, 0.18, pants, 0, -0.17, 0, 0.03);
    box(shin, 0.2, 0.13, 0.3, shoes, 0, -0.36, 0.05, 0.03);
    l.userData.shin = shin;
    return l;
  });
  u.torso = grp(u.hips, 0, 0, 0);
  cap(u.torso, 0.235, 0.28, shirt, 0, 0.34, 0, 0.035).scale.set(1.08, 1, 0.78);
  if (o.garis)
    cyl(u.torso, 0.258, 0.075, o.garis, 0, 0.36, 0).scale.set(1.08, 1, 0.8);
  if (zombie)
    [
      [-0.12, 0.42],
      [0.1, 0.22],
    ].forEach(([x, y]) => box(u.torso, 0.1, 0.09, 0.02, 0x55604d, x, y, 0.19));
  u.arms = [-1, 1].map((s) => {
    const a = grp(u.torso, s * 0.31, 0.54, 0);
    cap(a, 0.085, 0.22, shirt, 0, -0.15, 0, 0.028);
    const f = grp(a, 0, -0.32, 0);
    cap(f, 0.072, 0.2, skin, 0, -0.12, 0, 0.028);
    ball(f, 0.088, skin, 0, -0.29, 0, 0.025);
    if (s > 0) {
      const w = grp(f, 0, -0.13, 0.07);
      [-0.028, 0.028].forEach((y) =>
        ball(w, 0.032, 0xb3231b, 0, y, 0).scale.set(1.3, 0.7, 0.45)
      );
      w.visible = false;
      u.wound = w;
    }
    a.userData.fore = f;
    return a;
  });
  u.head = grp(u.torso, 0, 0.93, 0);
  ball(u.head, 0.27, skin, 0, 0, 0, 0.04).scale.set(1, 1.04, 0.96);
  [-1, 1].forEach((s) => ball(u.head, 0.055, skin, s * 0.268, -0.01, 0, 0.02));
  const style = o.gaya_rambut || 'pendek';
  if (style !== 'botak') {
    add(
      u.head,
      new T.SphereGeometry(0.288, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.36),
      hair,
      0,
      0.012,
      -0.012,
      0.03
    );
    add(
      u.head,
      new T.SphereGeometry(
        0.285,
        18,
        12,
        Math.PI * 1.0,
        Math.PI * 1.0,
        Math.PI * 0.25,
        Math.PI * 0.42
      ),
      hair,
      0,
      0,
      -0.012
    );
    if (style === 'panjang')
      cap(u.head, 0.2, 0.28, hair, 0, -0.17, -0.15, 0.03).scale.set(
        1.25,
        1,
        0.55
      );
    if (style === 'kuncir') {
      ball(u.head, 0.11, hair, 0, 0.2, -0.23, 0.03);
      cap(u.head, 0.07, 0.22, hair, 0, -0.02, -0.31, 0.02);
    }
    if (style === 'keriting')
      for (let i = 0; i < 11; i++)
        ball(
          u.head,
          0.085,
          hair,
          Math.cos(i * 0.6) * 0.2,
          0.2 + rnd(i) * 0.07,
          Math.sin(i * 0.6) * 0.18 - 0.03,
          0.02
        );
  }
  if (o.topi) {
    const hc =
      o.warna_topi ||
      (o.topi === 'satpam'
        ? '#1c2340'
        : o.topi === 'helm'
          ? '#e0a72d'
          : '#a8332b');
    cyl(u.head, 0.25, 0.14, hc, 0, 0.25, -0.01, 0.03, 0.27);
    box(u.head, 0.34, 0.03, 0.16, hc, 0, 0.19, 0.25, 0.02);
    if (o.topi === 'satpam') cyl(u.head, 0.262, 0.04, 0xb0302a, 0, 0.21, -0.01);
  }
  u.eyes = [-1, 1].map((s) => {
    const e = grp(u.head, s * 0.095, 0.025, 0.235);
    ball(e, 0.062, zombie ? 0xe9e4c8 : 0xffffff, 0, 0, 0, 0.014).scale.set(
      1,
      1.1,
      0.45
    );
    ball(
      e,
      zombie ? 0.016 : 0.03,
      zombie ? 0xb3231b : 0x241610,
      0,
      -0.004,
      0.032
    ).scale.set(1, 1, 0.5);
    return e;
  });
  u.brows = [-1, 1].map((s) =>
    box(
      u.head,
      0.105,
      0.022,
      0.02,
      zombie ? 0x39402f : hair,
      s * 0.095,
      0.125,
      0.258
    )
  );
  if (o.kacamata)
    [-1, 1].forEach((s) =>
      add(
        u.head,
        new T.TorusGeometry(0.072, 0.012, 8, 18),
        INK,
        s * 0.097,
        0.025,
        0.272
      )
    );
  if (o.kumis) box(u.head, 0.14, 0.035, 0.03, hair, 0, -0.075, 0.262);
  u.mouth = ball(u.head, 0.05, 0x3a1410, 0, -0.125, 0.245);
  u.mouth.scale.set(1.2, 0.25, 0.35);
  u.tears = [-1, 1].map((s) =>
    ball(u.head, 0.022, 0x8fd4ff, s * 0.11, -0.05, 0.265)
  );
  const shadow = add(
    root,
    new T.CircleGeometry(0.34, 18),
    new T.MeshBasicMaterial({
      color: 0,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    }),
    0,
    0.012,
    0
  );
  shadow.rotation.x = -Math.PI / 2;
  root.scale.setScalar(o.tinggi || 1);
  root.userData = u;
  return root;
}

function pose(c, t, action, moving, talk, seed, zombie) {
  const u = c.userData,
    L = u.legs,
    A = u.arms;
  L.forEach((l) => {
    l.rotation.set(0, 0, 0);
    l.userData.shin.rotation.set(0, 0, 0);
  });
  A.forEach((a, i) => {
    a.rotation.set(0, 0, (i ? 1 : -1) * 0.14);
    a.userData.fore.rotation.set(0, 0, 0);
  });
  u.hips.position.y = 0.78;
  u.torso.rotation.set(0, 0, 0);
  u.head.rotation.set(0, 0, 0);
  u.torso.position.y = Math.sin(t * 3 + seed) * 0.006;
  const s = Math.sin(t * (zombie ? 4 : 13) + seed * 3);
  if (zombie) {
    u.torso.rotation.x = 0.2;
    u.head.rotation.set(0.1, 0, Math.sin(t * 1.7 + seed) * 0.3 + 0.2);
    A.forEach((a, i) => {
      a.rotation.x = -1.35 + Math.sin(t * 2.6 + seed + i * 2) * 0.18;
    });
    L.forEach((l, i) => {
      l.rotation.x = (i ? -s : s) * (moving ? 0.35 : 0.05);
    });
    u.torso.rotation.z = Math.sin(t * 2 + seed) * 0.07;
  } else if (moving) {
    u.torso.rotation.x = 0.22;
    L.forEach((l, i) => {
      l.rotation.x = (i ? -s : s) * 0.8 - 0.2;
      l.userData.shin.rotation.x = 0.5 + (i ? s : -s) * 0.5;
    });
    A.forEach((a, i) => {
      a.rotation.x = (i ? s : -s) * 0.9;
      a.userData.fore.rotation.x = -0.8;
    });
    u.hips.position.y = 0.78 + Math.abs(s) * 0.05;
  } else if (action === 'dorong') {
    u.torso.rotation.x = 0.38 + Math.sin(t * 9) * 0.04;
    A.forEach((a) => {
      a.rotation.x = -1.75;
    });
    L[0].rotation.x = 0.45;
    L[1].rotation.x = -0.3;
  } else if (action === 'jongkok' || action === 'duduk') {
    u.hips.position.y = action === 'duduk' ? 0.55 : 0.47;
    L.forEach((l, i) => {
      l.rotation.set(action === 'duduk' ? -1.5 : -1.25, 0, (i ? 1 : -1) * 0.22);
      l.userData.shin.rotation.x = action === 'duduk' ? 1.5 : 2.2;
    });
    u.torso.rotation.x = action === 'jongkok' ? 0.28 : 0;
    A.forEach((a) => {
      a.rotation.x = -0.7;
      a.userData.fore.rotation.x = -0.5;
    });
  } else if (action === 'nangis') {
    u.head.rotation.x = 0.18 + Math.sin(t * 10) * 0.03;
    A.forEach((a, i) => {
      a.rotation.set(-0.85, 0, (i ? -1 : 1) * 0.25);
      a.userData.fore.rotation.x = -2.0;
    });
  } else if (action === 'tunjuk') {
    A[1].rotation.x = -1.6;
  } else if (action === 'panik') {
    A.forEach((a, i) => {
      a.rotation.set(
        -0.5,
        0,
        (i ? 1 : -1) * (1.5 + Math.sin(t * 14 + i) * 0.25)
      );
      a.userData.fore.rotation.x = -1.3;
    });
  } else if (action === 'pukul') {
    const k = Math.sin(t * 8);
    A.forEach((a) => {
      a.rotation.x = -1.8 + k * 0.8;
    });
    u.torso.rotation.x = 0.15 - k * 0.12;
  } else if (action === 'luka') {
    A[1].rotation.set(-0.75, 0, -0.1);
    A[1].userData.fore.rotation.x = -1.25;
    u.head.rotation.x = 0.22;
    u.head.rotation.y = 0.25;
  } else if (action === 'lambai') {
    A[1].rotation.set(-0.2, 0, 2.5 + Math.sin(t * 9) * 0.35);
  }
  if (talk > 0.02 && !zombie && action !== 'nangis') {
    A[0].rotation.x += -talk * 0.5;
    u.head.rotation.x += Math.sin(t * 8) * 0.04 * talk;
  }
  const scared = ['panik', 'nangis', 'jongkok'].includes(action);
  const blink = (t + seed) % 3.4 < 0.12 ? 0.15 : 1;
  u.eyes.forEach((e) => {
    e.scale.set(scared ? 1.12 : 1, blink * (scared ? 1.18 : 1), 1);
  });
  u.brows.forEach((b, i) => {
    b.rotation.z = (i ? 1 : -1) * (zombie ? 0.35 : scared ? -0.32 : 0);
    b.position.y = 0.125 + (talk > 0.3 ? 0.018 : 0);
  });
  u.mouth.scale.set(
    1.2,
    zombie ? 0.5 + Math.abs(Math.sin(t * 5 + seed)) * 0.5 : 0.22 + talk * 1.15,
    0.35
  );
  u.tears.forEach((d, i) => {
    d.visible = action === 'nangis';
    d.position.y = -0.05 - ((t * 0.5 + i * 0.3) % 0.3) * 0.4;
  });
}

/* ---------- set / lokasi ---------- */
const spot = (p, c, l, extra = {}) => ({ p, c, l, ...extra });
function room(g, w, zBack, zFront, wall, floorA, floorB, h = 3.4) {
  const d = zFront - zBack,
    mid = (zFront + zBack) / 2;
  for (let i = 0; i < w; i++)
    for (let j = 0; j < d; j++)
      box(
        g,
        1.0,
        0.1,
        1.0,
        (i + j) % 2 ? floorA : floorB,
        -w / 2 + i + 0.5,
        -0.05,
        zBack + j + 0.5
      );
  box(g, 0.2, h, d, wall, -w / 2 - 0.1, h / 2, mid);
  box(g, 0.2, h, d, wall, w / 2 + 0.1, h / 2, mid);
  box(g, w, h, 0.2, wall, 0, h / 2, zFront + 0.1);
  box(g, w, 0.1, d, 0xcaa183, 0, h + 0.05, mid);
  [-1, 1].forEach((s) =>
    box(g, 0.06, 0.16, d, 0x6b4636, s * (w / 2 - 0.02), 0.08, mid)
  );
}
function hinged(g, w, h, color, x, z, knob = true) {
  const pivot = grp(g, x - w / 2, 0, z);
  box(pivot, w, h, 0.1, color, w / 2, h / 2, 0, 0.03);
  if (knob) ball(pivot, 0.06, 0xf0c04a, w * 0.85, h * 0.48, 0.09);
  return pivot;
}
function truck(p, x, z, ry, color = '#e8e0d4') {
  const g = grp(p, x, 0, z);
  g.rotation.y = ry;
  box(g, 1.7, 1.5, 2.3, color, 0, 1.35, -0.45, 0.05);
  box(g, 1.65, 1.15, 1.0, '#c23b32', 0, 1.05, 1.25, 0.05);
  box(g, 1.45, 0.45, 0.06, 0x8fc4d8, 0, 1.33, 1.77);
  box(g, 1.72, 0.14, 2.32, '#c23b32', 0, 1.15, -0.45);
  [-0.6, 0.6].forEach((a) => ball(g, 0.1, 0xffe9a0, a, 0.8, 1.77));
  [
    [-0.85, 1.15],
    [0.85, 1.15],
    [-0.85, -1.05],
    [0.85, -1.05],
  ].forEach(([a, b]) => {
    cyl(g, 0.36, 0.25, 0x1f1b1a, a, 0.36, b, 0.03).rotation.z = Math.PI / 2;
    cyl(g, 0.15, 0.27, 0x9a9590, a, 0.36, b).rotation.z = Math.PI / 2;
  });
  return g;
}
function car(p, x, z, color) {
  const g = grp(p, x, 0, z);
  box(g, 1.5, 0.55, 2.9, color, 0, 0.62, 0, 0.05);
  box(g, 1.35, 0.5, 1.45, color, 0, 1.12, -0.15, 0.05);
  box(g, 1.37, 0.3, 1.15, 0x8fc4d8, 0, 1.14, -0.15);
  [
    [-0.72, 1],
    [0.72, 1],
    [-0.72, -1],
    [0.72, -1],
  ].forEach(([a, b]) => {
    cyl(g, 0.3, 0.22, 0x1f1b1a, a, 0.3, b, 0.02).rotation.z = Math.PI / 2;
  });
}
function skyline(g, n, zFrom, spread, base = 0) {
  for (let i = 0; i < n; i++) {
    const h = 4 + rnd(i) * 9,
      x = (rnd(i + 5) - 0.5) * spread,
      z = zFrom - rnd(i + 9) * 8;
    box(
      g,
      2.4,
      h,
      2,
      ['#6a4a58', '#8a5d55', '#584258', '#9a6a5a'][i % 4],
      x,
      base + h / 2,
      z
    );
    for (let k = 1; k < h - 1; k += 1.1)
      if (rnd(i * 31 + k) > 0.35)
        box(g, 1.8, 0.22, 0.05, 0xffd98a, x, base + k, z + 1.03);
  }
}

const BUILD = {
  rumah() {
    const g = new T.Group(),
      wall = '#c98f6d';
    room(g, 8, -5, 5, wall, '#d9a27c', '#cf9872');
    // dinding depan berlubang untuk pintu (x=0) dan jendela (x=-2.4)
    box(g, 0.9, 3.4, 0.2, wall, -3.55, 1.7, -5.1);
    box(g, 1.6, 1.0, 0.2, wall, -2.3, 0.5, -5.1);
    box(g, 1.6, 1.0, 0.2, wall, -2.3, 2.9, -5.1);
    box(g, 0.8, 3.4, 0.2, wall, -1.1, 1.7, -5.1);
    box(g, 1.4, 1.0, 0.2, wall, 0, 2.9, -5.1);
    box(g, 3.3, 3.4, 0.2, wall, 2.35, 1.7, -5.1);
    box(g, 1.7, 0.1, 0.25, 0xf2e3cf, -2.3, 1.0, -5.0);
    box(g, 1.7, 0.1, 0.25, 0xf2e3cf, -2.3, 2.4, -5.0);
    [-3.1, -2.3, -1.5].forEach((x) =>
      box(g, 0.07, 1.45, 0.12, 0xf2e3cf, x, 1.7, -5.0)
    );
    box(g, 9, 0.1, 3, 0x5a4a44, 0, -0.08, -6.6);
    box(g, 12, 5, 0.1, 0x4a3550, 0, 2.5, -8.2);
    const door = hinged(g, 1.4, 2.4, '#7a4a32', 0, -5.02);
    const lemari = grp(g, 2.3, 0, -4.4);
    box(lemari, 1.3, 1.9, 0.6, '#3f6675', 0, 0.95, 0, 0.06);
    box(lemari, 1.4, 0.1, 0.68, '#2f4f5c', 0, 1.93, 0, 0.04);
    [-0.3, 0.3].forEach((x) => {
      box(lemari, 0.55, 1.66, 0.03, '#5a8796', x, 0.95, 0.31, 0.02);
      ball(lemari, 0.04, 0xf0c04a, x * 0.25, 1, 0.35);
    });
    const sofa = grp(g, -3.2, 0, -0.9);
    box(sofa, 0.9, 0.45, 2.3, '#3f7d78', 0, 0.3, 0, 0.05);
    box(sofa, 0.3, 0.95, 2.3, '#356a66', -0.4, 0.6, 0, 0.05);
    [-1.2, 1.2].forEach((z) =>
      box(sofa, 0.9, 0.7, 0.22, '#356a66', 0, 0.45, z, 0.04)
    );
    box(g, 1.8, 0.03, 2.4, '#a8433a', 0, 0.015, -1.2);
    box(g, 0.5, 0.55, 1.5, '#6b4636', 3.65, 0.28, 1.2, 0.04);
    box(g, 0.1, 0.85, 1.4, 0x17151c, 3.8, 1.05, 1.2, 0.04);
    const back = grp(g, 3.95, 0, -2);
    back.rotation.y = -Math.PI / 2;
    box(back, 1.2, 2.3, 0.08, '#6b4636', 0, 1.15, 0, 0.03);
    sign(back, 'BELAKANG', 0.9, 0.24, 0, 2.55, 0.06, '#1f5c3a');
    [
      [-3.97, 1.9, -3, 1],
      [3.97, 2.1, 1.2, -1],
    ].forEach(([x, y, z, s], i) => {
      const f = grp(g, x, y, z);
      f.rotation.y = (s * Math.PI) / 2;
      box(f, 0.8, 0.6, 0.05, 0xf2e3cf, 0, 0, 0, 0.03);
      box(f, 0.66, 0.46, 0.06, i ? '#d9a441' : '#4f7fa8', 0, 0, 0.01);
    });
    [-2, 1].forEach((z) =>
      box(
        g,
        1.6,
        0.05,
        0.3,
        new T.MeshBasicMaterial({ color: 0xfff3d8 }),
        0,
        3.36,
        z
      )
    );
    return {
      g,
      door,
      props: { lemari },
      home: { lemari: [2.3, -4.4] },
      spots: {
        pintu: spot([0, -3.9], [0.25, -1.1], [0, 1.25, -5], {
          f: Math.PI,
          zp: [0, -5.9],
        }),
        jendela: spot([-2.2, -3.8], [-1.2, -1.2], [-2.3, 1.5, -5], {
          f: Math.PI,
          zp: [-2.3, -5.8],
        }),
        lemari: spot([2.2, -3.4], [0.6, -0.9], [2.2, 1.1, -4.4], {
          f: Math.PI,
        }),
        sofa: spot([-2.2, -0.8], [0.3, 0.9], [-2.8, 0.9, -0.9]),
        tengah: spot([0, -1.6], [0, 1.9], [0, 1.2, -3]),
        belakang: spot([3.1, -2], [0.6, -1.2], [4, 1.3, -2], {
          f: Math.PI / 2,
        }),
      },
    };
  },
  jalan() {
    const g = new T.Group();
    box(g, 30, 0.1, 60, 0x8a6f66, 0, -0.1, -15);
    box(g, 6.4, 0.06, 60, 0x4a3f42, 0, -0.02, -15);
    for (let z = 10; z > -40; z -= 2.6)
      box(g, 0.16, 0.02, 1.3, 0xe8d9b0, 0, 0.02, z);
    for (let i = -3; i <= 3; i++)
      box(g, 0.45, 0.02, 1.6, 0xf2ead8, i * 0.85, 0.025, -2);
    [-1, 1].forEach((s) => {
      box(g, 2, 0.18, 60, 0xc9a58c, s * 4.2, 0.05, -15);
      for (let i = 0; i < 8; i++) {
        const z = 5 - i * 4.6,
          h = 2.8 + rnd(i + s) * 2,
          col = ['#d98f6a', '#d9b36a', '#7fa08c', '#b9707a', '#8c95b8'][
            (i + (s > 0 ? 2 : 0)) % 5
          ];
        box(g, 2.6, h, 3.6, col, s * 6.5, h / 2, z, 0.06);
        box(g, 3, 0.25, 4, '#8a4a3a', s * 6.4, h + 0.12, z, 0.04);
        box(g, 0.06, 1.7, 0.9, 0x6b4636, s * 5.18, 0.85, z + 0.8);
        box(g, 0.06, 0.8, 1.1, 0xffdf9a, s * 5.18, 1.6, z - 0.7);
      }
      for (let i = 0; i < 5; i++) {
        const z = 2 - i * 7.5;
        cyl(g, 0.07, 3.6, 0x3a3338, s * 3.45, 1.8, z);
        box(g, 0.7, 0.09, 0.14, 0x3a3338, s * 3.15, 3.6, z);
        ball(
          g,
          0.12,
          new T.MeshBasicMaterial({ color: 0xffe6a0 }),
          s * 2.85,
          3.5,
          z
        );
      }
    });
    car(g, -2.2, -8, '#3f6f9a');
    car(g, 2.3, -15, '#c2473b');
    skyline(g, 14, -38, 34);
    sign(g, 'RUMAH NO. 12', 1.5, 0.34, 5.1, 2.5, -8.4, '#1f5c3a').rotation.y =
      -Math.PI / 2;
    return {
      g,
      outdoor: true,
      spots: {
        awal: spot([0, 0.5], [0, 4], [0, 1.3, -6]),
        tengah: spot([0, -4], [0, -0.5], [0, 1.3, -10]),
        jauh: spot([0, -14], [0, -8], [0, 1.3, -20]),
        kiri: spot([-2.4, -3], [0.4, 0.5], [-4, 1.3, -5]),
        kanan: spot([2.4, -3], [-0.4, 0.5], [4, 1.3, -5]),
        depan_rumah: spot([3.5, -7.6], [1.3, -4.8], [5.2, 1.3, -8], {
          f: Math.PI / 2,
        }),
      },
    };
  },
  toko() {
    const g = new T.Group(),
      wall = '#c98f6d';
    room(g, 8, -6, 5, wall, '#e0c2a8', '#d6b69c');
    box(g, 2.2, 3.4, 0.2, wall, -2.9, 1.7, -6.1);
    box(g, 2.2, 3.4, 0.2, wall, 2.9, 1.7, -6.1);
    box(g, 3.6, 0.9, 0.2, wall, 0, 2.95, -6.1);
    box(g, 14, 5, 0.1, 0x5a4058, 0, 2.5, -9);
    box(g, 12, 0.1, 3, 0x5a4a44, 0, -0.08, -7.6);
    const door = grp(g, 0, 0, -6);
    for (let i = 0; i < 10; i++)
      box(
        door,
        3.6,
        0.24,
        0.08,
        i % 2 ? 0x9a8578 : 0x8a766a,
        0,
        0.12 + i * 0.25,
        0
      );
    sign(g, 'WARUNG 24 JAM', 3, 0.45, 0, 2.95, -5.98);
    const goods = ['#d9573f', '#e0a72d', '#3f8a78', '#4f6fb0', '#8a4a7a'];
    [-1, 1].forEach((s) => {
      for (let k = 0; k < 3; k++) {
        box(g, 0.65, 0.06, 5, 0xf2e3cf, s * 3.1, 0.5 + k * 0.65, -1.8);
        for (let i = 0; i < 13; i++)
          box(
            g,
            0.4,
            0.34 + rnd(i + k * 20) * 0.12,
            0.3,
            goods[(i + k + (s > 0 ? 1 : 0)) % 5],
            s * 3.1,
            0.72 + k * 0.65,
            -4.1 + i * 0.39
          );
      }
    });
    const rak = grp(g, -2.2, 0, -4.9);
    for (let k = 0; k < 3; k++) {
      box(rak, 1.5, 0.06, 0.55, 0x3a2f2c, 0, 0.1 + k * 0.65, 0);
      for (let i = 0; i < 4; i++)
        cyl(
          rak,
          0.16,
          0.46,
          0x7fa6a0,
          -0.55 + i * 0.37,
          0.36 + k * 0.65,
          0,
          0.02
        );
    }
    [-0.72, 0.72].forEach((x) =>
      box(rak, 0.07, 1.9, 0.55, 0x3a2f2c, x, 0.95, 0)
    );
    box(g, 1.6, 1, 0.7, '#b8322c', 2.6, 0.5, 2, 0.05);
    box(g, 0.5, 0.35, 0.1, 0x17151c, 2.6, 1.2, 2, 0.03);
    const gudang = grp(g, 3.95, 0, -4.9);
    gudang.rotation.y = -Math.PI / 2;
    box(gudang, 1.2, 2.3, 0.08, '#6e6560', 0, 1.15, 0, 0.03);
    sign(gudang, 'GUDANG', 0.9, 0.24, 0, 2.55, 0.06, '#1f5c3a');
    sign(g, 'AIR & MINUMAN', 1.8, 0.34, 0, 2.95, -2.5, '#23478a');
    [-3, 0, 3].forEach((z) =>
      box(
        g,
        0.3,
        0.05,
        1.6,
        new T.MeshBasicMaterial({ color: 0xfff3d8 }),
        0,
        3.36,
        z
      )
    );
    return {
      g,
      door,
      rolling: true,
      props: { rak },
      home: { rak: [-2.2, -4.9] },
      spots: {
        pintu: spot([0, -4.6], [0.2, -1.5], [0, 1.25, -6], {
          f: Math.PI,
          zp: [0, -6.8],
        }),
        kasir: spot([1.8, 1.2], [-0.4, -0.6], [2.6, 1.1, 2]),
        rak: spot([-1.8, -4.1], [0, -1.6], [-2.2, 1, -4.9], { f: Math.PI }),
        tengah: spot([0, -1.8], [0, 1.6], [0, 1.2, -4]),
        gudang: spot([2.6, -4.6], [0.2, -2.6], [4, 1.3, -4.9], {
          f: Math.PI / 2,
        }),
      },
    };
  },
  halaman() {
    const g = new T.Group();
    box(g, 16, 0.1, 20, 0x8a6f66, 0, -0.05, -3);
    box(g, 16, 4.2, 0.3, '#c98f6d', 0, 2.1, 5.2);
    box(g, 1.3, 2.3, 0.1, '#3a2b28', 0, 1.15, 5.0);
    sign(g, 'PINTU BELAKANG', 1.4, 0.28, 0, 2.6, 5.03, '#1f5c3a').rotation.y =
      Math.PI;
    box(g, 0.3, 2.4, 14, '#9a6a5a', -6, 1.2, -2);
    box(g, 0.3, 2.4, 14, '#9a6a5a', 6, 1.2, -2);
    box(g, 4.4, 2, 0.3, '#9a6a5a', -3.8, 1, -9);
    box(g, 4.4, 2, 0.3, '#9a6a5a', 3.8, 1, -9);
    const door = grp(g, 0, 0, -9);
    for (let i = -7; i <= 7; i++)
      box(door, 0.09, 1.9, 0.09, 0x2f2a2c, i * 0.22, 0.95, 0);
    [0.3, 1.7].forEach((y) => box(door, 3.2, 0.1, 0.1, 0x2f2a2c, 0, y, 0));
    for (let i = 0; i < 12; i++) {
      box(
        g,
        1.1,
        0.12,
        0.34,
        0x6e6560,
        -3.4,
        0.25 + i * 0.27,
        -2.6 - i * 0.3,
        0.02
      );
      box(g, 0.06, 0.9, 0.06, 0xe0a72d, -2.85, 0.7 + i * 0.27, -2.6 - i * 0.3);
    }
    box(g, 2.4, 4, 2, '#b0765e', -4.6, 2, -6.8, 0.05);
    sign(g, 'TANGGA KE ATAP', 1.6, 0.3, -3.4, 2.1, -2.3, '#1f5c3a');
    truck(g, 2.8, -4.2, -0.5);
    [
      [-4.8, 1.5],
      [4.8, 0],
      [4.4, 2],
    ].forEach(([x, z]) => {
      cyl(g, 0.4, 0.9, 0x3f6f5a, x, 0.45, z, 0.04);
      cyl(g, 0.43, 0.08, 0x2f5444, x, 0.93, z);
    });
    skyline(g, 12, -18, 30);
    return {
      g,
      outdoor: true,
      door,
      gate: true,
      spots: {
        pintu: spot([0, 3.6], [-0.2, 1], [0, 1.3, 5]),
        tengah: spot([0, -1.2], [0, 2.6], [0, 1.4, -5]),
        tangga: spot([-2.6, -2.2], [-0.6, 1], [-3.4, 1.8, -4]),
        mobil: spot([1.5, -2.2], [-0.2, 1.2], [2.8, 1.3, -4.2]),
        pagar: spot([0, -7.4], [0, -4], [0, 1.2, -9], {
          f: Math.PI,
          zp: [0, -10],
        }),
      },
    };
  },
  atap() {
    const g = new T.Group();
    box(g, 12, 0.4, 14, 0x9a8578, 0, -0.2, -2);
    [
      [0, -9, 12, 0.3],
      [0, 5, 12, 0.3],
      [-6, -2, 0.3, 14],
      [6, -2, 0.3, 14],
    ].forEach(([x, z, w, d]) => box(g, w, 0.9, d, '#b0765e', x, 0.45, z, 0.03));
    const hut = grp(g, 0, 0, 4.2);
    box(hut, 2.6, 2.7, 1.2, '#c98f6d', 0, 1.35, 0, 0.05);
    box(hut, 1.2, 2.1, 0.08, '#3a2b28', 0, 1.05, -0.62);
    cyl(g, 1.1, 1.8, 0xe08a3a, -3.6, 1.7, -5, 0.05);
    [-0.7, 0.7].forEach((a) =>
      box(g, 0.14, 0.9, 0.14, 0x3a3338, -3.6 + a, 0.45, -5)
    );
    [
      [3.8, -3],
      [4.3, -2],
    ].forEach(([x, z]) => {
      box(g, 0.9, 0.7, 0.8, 0x8f969c, x, 0.35, z, 0.04);
      cyl(g, 0.3, 0.05, 0x3a3338, x, 0.72, z);
    });
    skyline(g, 22, -20, 46, -7);
    const heli = grp(g, 2, 5.5, -13);
    cap(heli, 0.65, 1.2, '#2f5d8a', 0, 0, 0, 0.07).rotation.z = Math.PI / 2;
    box(heli, 2.2, 0.22, 0.22, '#2f5d8a', -1.9, 0.15, 0, 0.04);
    ball(heli, 0.42, 0x9fd4e8, 0.95, 0.05, 0.25);
    const rotor = grp(heli, 0, 0.9, 0);
    box(rotor, 4.6, 0.05, 0.22, 0x2a262a, 0, 0, 0);
    box(rotor, 0.22, 0.05, 4.6, 0x2a262a, 0, 0, 0);
    [-0.5, 0.5].forEach((z) =>
      box(heli, 1.9, 0.08, 0.08, 0x2a262a, 0, -0.85, z)
    );
    return {
      g,
      outdoor: true,
      anim: (t) => {
        rotor.rotation.y = t * 23;
        heli.position.y = 5.2 + Math.sin(t * 1.4) * 0.25;
        heli.position.x = 1.2 + Math.sin(t * 0.5) * 1.6;
      },
      spots: {
        pintu: spot([0, 2.8], [0.2, 0.4], [0, 1.2, 4]),
        tengah: spot([0, -2], [0, 1.5], [0, 1.6, -6]),
        tepi: spot([0, -7.8], [0, -4.6], [0, 0.6, -12], { f: Math.PI }),
        tangki: spot([-2.8, -3.6], [-0.4, -0.8], [-3.6, 1.6, -5]),
        heli: spot([1.5, -5.5], [0.4, -1.2], [1.5, 4.6, -13], { f: Math.PI }),
      },
    };
  },
  mobil() {
    const g = new T.Group(),
      road = grp(g),
      moving = [];
    box(road, 24, 0.1, 90, 0x8a6f66, 0, -1.1, -40);
    box(road, 7, 0.06, 90, 0x3f373b, 0, -1.02, -40);
    for (let i = 0; i < 22; i++)
      moving.push({
        o: box(road, 0.16, 0.03, 1.6, 0xf2ead8, 0, -0.97, -i * 3),
        z: i * 3,
        span: 66,
      });
    [-1, 1].forEach((s) => {
      for (let i = 0; i < 12; i++) {
        const h = 3 + rnd(i * 7 + s) * 4;
        moving.push({
          o: box(
            road,
            2.4,
            h,
            3.4,
            ['#d98f6a', '#7fa08c', '#b9707a', '#8c95b8'][(i + s + 4) % 4],
            s * 5.8,
            h / 2 - 1.1,
            0,
            0.06
          ),
          z: i * 5.5,
          span: 66,
        });
      }
    });
    box(g, 3.4, 0.35, 0.7, 0x3a2f30, 0, 0.72, -1.0, 0.03);
    box(g, 3.4, 1.6, 0.1, 0x4a3b3a, 0, -0.15, -1.3);
    [-1.6, 1.6].forEach((x) => box(g, 0.16, 1.7, 0.16, 0x3a2f30, x, 1.7, -1.3));
    box(g, 3.4, 0.18, 0.3, 0x3a2f30, 0, 2.5, -1.25);
    box(g, 0.5, 0.16, 0.05, 0x2a2226, 0, 2.33, -1.1);
    const wheel = add(
      g,
      new T.TorusGeometry(0.3, 0.045, 10, 24),
      0x17151c,
      -0.72,
      0.86,
      -0.62,
      0.02
    );
    wheel.rotation.x = -0.45;
    [-0.75, 0.75].forEach((x) =>
      box(g, 0.8, 1.3, 0.18, 0x6b4a40, x, 0.7, 0.55, 0.04)
    );
    return {
      g,
      outdoor: true,
      vehicle: true,
      anim: (t) => {
        moving.forEach((m) => {
          m.o.position.z = 4 - ((((m.z - t * 9) % m.span) + m.span) % m.span);
        });
        wheel.rotation.z = Math.sin(t * 2.3) * 0.25;
      },
      spots: {
        setir: spot([-0.72, -0.25], [0.72, 0.38], [-0.72, 1.05, -0.3], {
          y: -0.28,
        }),
        samping: spot([0.02, -0.3], [0.72, 0.38], [0.02, 1.05, -0.3], {
          y: -0.28,
        }),
        depan: spot([0, -10], [0.5, 0.38], [0, 0.9, -9], {
          y: -1,
          zp: [0, -12],
        }),
        belakang: spot([0.35, 1.25], [0.72, 0.38], [0.35, 1.3, 1.25], {
          y: 0.02,
        }),
      },
    };
  },
};

/* ---------- suasana dan bencana ---------- */
const MOOD = {
  siang: { sky: ['#8fc8ee', '#e8f4fa'], sun: 1.9, hemi: 1.7, tint: 0xfff4e6 },
  sore: { sky: ['#4a3568', '#f0a078'], sun: 1.7, hemi: 1.45, tint: 0xffd2ac },
  malam: { sky: ['#0d1030', '#34305e'], sun: 0.9, hemi: 0.95, tint: 0xa9b4ee },
  mendung: { sky: ['#565e6c', '#a8adb6'], sun: 1.0, hemi: 1.5, tint: 0xd8dde8 },
  gelap: { sky: ['#07070d', '#17141f'], sun: 0.45, hemi: 0.65, tint: 0x8f94c8 },
};
const skyTex = {};
function sky(name) {
  if (!skyTex[name]) {
    const c = document.createElement('canvas');
    c.width = 4;
    c.height = 256;
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 200);
    gr.addColorStop(0, MOOD[name].sky[0]);
    gr.addColorStop(1, MOOD[name].sky[1]);
    g.fillStyle = gr;
    g.fillRect(0, 0, 4, 256);
    skyTex[name] = new T.CanvasTexture(c);
    skyTex[name].colorSpace = T.SRGBColorSpace;
  }
  return skyTex[name];
}
let fx;
function buildHazards() {
  fx = grp(scene);
  const water = add(
    fx,
    new T.PlaneGeometry(60, 80),
    new T.MeshToonMaterial({
      color: 0x5f8f96,
      gradientMap: ramp,
      transparent: true,
      opacity: 0.86,
    }),
    0,
    0,
    -10
  );
  water.rotation.x = -Math.PI / 2;
  water.userData.foam = Array.from({ length: 46 }, (_, i) => {
    const f = add(
      water,
      new T.PlaneGeometry(0.5 + rnd(i) * 0.7, 0.05),
      new T.MeshBasicMaterial({
        color: 0xd5eef0,
        transparent: true,
        opacity: 0.55,
      }),
      (rnd(i + 3) - 0.5) * 9,
      (rnd(i + 9) - 0.5) * 34 + 6,
      0.01
    );
    return f;
  });
  const basic = (c, o = 1) =>
    new T.MeshBasicMaterial({
      color: c,
      transparent: o < 1,
      opacity: o,
      depthWrite: o >= 1,
    });
  const flames = Array.from({ length: 36 }, (_, i) =>
    add(
      fx,
      new T.ConeGeometry(0.22, 0.8, 7),
      basic([0xff6a1f, 0xffb627, 0xe8401c][i % 3], 0.92)
    )
  );
  const smoke = Array.from({ length: 30 }, () =>
    add(fx, new T.SphereGeometry(0.35, 9, 7), basic(0x2b2628, 0.42))
  );
  const debris = Array.from({ length: 40 }, (_, i) =>
    box(
      fx,
      0.08 + rnd(i) * 0.16,
      0.08,
      0.1 + rnd(i + 1) * 0.12,
      0x8a7464,
      0,
      0,
      0
    )
  );
  const flakes = Array.from({ length: 220 }, () =>
    add(fx, new T.BoxGeometry(0.025, 0.025, 0.025), basic(0xc8c4c0))
  );
  return { water, flames, smoke, debris, flakes };
}
function hazards(h, sc, t, camPos) {
  const has = (n) => (sc.bahaya || []).includes(n),
    k = ease((t - sc.t0) / 6);
  h.water.visible = has('banjir');
  h.water.userData.foam.forEach((f, i) => {
    f.position.x = (rnd(i + 3) - 0.5) * 9 + Math.sin(t * 0.8 + i) * 0.25;
  });
  h.water.position.y =
    lerp(0.28, sc.tinggi_air ?? 0.65, k) + Math.sin(t * 2.2) * 0.03;
  const src = sc.api || [
    [-2.6, -4.2],
    [2.8, -3.4],
    [3, -7],
  ];
  h.flames.forEach((f, i) => {
    f.visible = has('kebakaran');
    const s = src[i % src.length],
      w = Math.sin(t * 11 + i * 2.1);
    f.position.set(
      s[0] + (rnd(i) - 0.5) * 1.1,
      0.3 + rnd(i + 3) * 0.45 + w * 0.08,
      s[1] + (rnd(i + 7) - 0.5) * 0.7
    );
    f.scale.set(1 + w * 0.2, 0.9 + k * 0.7 + w * 0.3, 1 + w * 0.2);
  });
  h.smoke.forEach((m, i) => {
    m.visible = has('kebakaran');
    const s = src[i % src.length],
      a = (t * 0.32 + rnd(i)) % 1;
    m.position.set(
      s[0] + Math.sin(i + t) * 0.4,
      0.9 + a * 3,
      s[1] + Math.cos(i * 2) * 0.5
    );
    m.scale.setScalar(0.4 + a * 1.2);
  });
  h.debris.forEach((d, i) => {
    d.visible = has('gempa');
    const a = (t * (0.7 + rnd(i) * 0.6) + rnd(i + 2)) % 1;
    d.position.set(
      camPos.x + (rnd(i + 4) - 0.5) * 6,
      3.4 - a * a * 3.4,
      camPos.z - 1.2 - rnd(i + 8) * 6
    );
    d.rotation.set(a * 9 + i, a * 7, 0);
  });
  const rain = has('hujan'),
    ash = has('abu');
  h.flakes.forEach((f, i) => {
    f.visible = rain || ash;
    const a = (t * (rain ? 2.2 : 0.25) + rnd(i)) % 1;
    f.position.set(
      camPos.x + (rnd(i + 11) - 0.5) * 8 + (ash ? Math.sin(t + i) * 0.2 : 0),
      4 - a * 4,
      camPos.z - 0.8 - rnd(i + 17) * 8
    );
    f.scale.set(rain ? 0.5 : 1.4, rain ? 9 : 1.4, rain ? 0.5 : 1.4);
  });
}

/* ---------- tangan POV ---------- */
function buildHands(o) {
  handScene = new T.Scene();
  handCam = new T.PerspectiveCamera(60, W / H, 0.02, 5);
  handScene.add(new T.HemisphereLight(0xffffff, 0x806050, 1.7));
  const l = new T.DirectionalLight(0xffffff, 1.2);
  l.position.set(1, 2, 2);
  handScene.add(l);
  const skin = o.kulit || '#c07f55',
    jk = o.jaket || '#27304f',
    st = o.garis || '#d9752b';
  hands = [-1, 1].map((s) => {
    const a = grp(handScene),
      arm = grp(a);
    cap(arm, 0.034, 0.34, jk, 0, 0, 0.16, 0.009).rotation.x = Math.PI / 2;
    cyl(arm, 0.0362, 0.02, st, 0, 0, 0.03).rotation.x = Math.PI / 2;
    cyl(arm, 0.0356, 0.01, 0xf2ead8, 0, 0, 0.002).rotation.x = Math.PI / 2;
    box(arm, 0.056, 0.03, 0.06, skin, 0, 0, -0.055, 0.008);
    for (let i = 0; i < 3; i++)
      cap(
        arm,
        0.0085,
        0.034,
        skin,
        (i - 1) * 0.019,
        -0.002,
        -0.1,
        0.005
      ).rotation.x = Math.PI / 2;
    const th = cap(arm, 0.0095, 0.028, skin, -s * 0.037, 0, -0.06, 0.005);
    th.rotation.set(Math.PI / 2, 0, 0);
    th.rotation.z = -s * 0.6;
    a.scale.setScalar(0.8);
    return a;
  });
}
function poseHands(t, action, moving, shake) {
  hands.forEach((a, i) => {
    const s = i ? 1 : -1,
      sw = Math.sin(t * 11 + (i ? Math.PI : 0));
    let x = s * 0.148,
      y = -0.298,
      z = -0.6,
      rx = 0.42,
      ry = s * 0.62;
    y += Math.sin(t * 2.2 + i) * 0.006;
    if (moving) {
      y += sw * 0.035;
      z += sw * 0.07;
    }
    if (action === 'dorong') {
      x = s * 0.12;
      y = -0.17 + Math.sin(t * 9) * 0.012;
      z = -0.66;
      rx = 1.05;
      ry = s * 0.08;
    } else if (action === 'tunjuk' && i) {
      x = 0.08;
      y = -0.17;
      z = -0.66;
      ry = 0.05;
      rx = 0.1;
    } else if (action === 'angkat') {
      y = -0.14 + Math.sin(t * 13 + i * 2) * 0.02;
      x = s * 0.18;
      rx = 1.2;
    } else if (action === 'pukul') {
      const k = Math.sin(t * 8);
      y = -0.2 + k * 0.08;
      z = -0.6 - k * 0.08;
      x = s * 0.08;
      rx = 0.5;
    }
    a.position.set(x + shake.x, y + shake.y, z);
    a.rotation.set(rx, ry, 0);
  });
}

/* ---------- persiapan ---------- */
async function setup(data) {
  D = data;
  for (const f of D.fonts) {
    const ff = new FontFace('Nunito', `url(data:font/woff2;base64,${f.b64})`, {
      weight: f.weight,
    });
    await ff.load();
    document.fonts.add(ff);
  }
  R = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  R.setSize(W, H, false);
  R.autoClear = false;
  out = document.createElement('canvas');
  out.width = D.width;
  out.height = D.height;
  cx = out.getContext('2d');
  scene = new T.Scene();
  cam = new T.PerspectiveCamera(74, W / H, 0.05, 120);
  hemi = new T.HemisphereLight(0xffffff, 0x6a4a44, 1.5);
  sun = new T.DirectionalLight(0xffffff, 1.6);
  sun.position.set(3, 7, 4);
  scene.add(hemi, sun);
  for (const s of D.scenes)
    if (!sets[s.lokasi]) {
      sets[s.lokasi] = BUILD[s.lokasi]();
      scene.add(sets[s.lokasi].g);
    }
  for (const [id, o] of Object.entries(D.cast)) {
    chars[id] = { o, human: makeChar(o, false), dead: makeChar(o, true) };
    scene.add(chars[id].human, chars[id].dead);
  }
  const zc = ['#7a4b4b', '#4b5f7a', '#6b6b4a', '#5a4a6a', '#7a6a5a'];
  for (let i = 0; i < 14; i++) {
    const z = makeChar(
      {
        baju: zc[i % 5],
        celana: '#3a3a42',
        gaya_rambut: ['pendek', 'botak', 'panjang', 'keriting'][i % 4],
        tinggi: 0.94 + rnd(i) * 0.12,
      },
      true
    );
    z.visible = false;
    scene.add(z);
    horde.push(z);
  }
  fx = buildHazards();
  buildHands(D.pov);
  tracks = D.scenes.map(plan);
  return Object.keys(sets);
}

/* rencana gerak satu adegan, supaya frame(t) bisa dipanggil untuk waktu mana pun */
function plan(sc) {
  const S = sets[sc.lokasi],
    P = S.spots;
  const tr = {
    pos: {},
    act: {},
    show: {},
    zmb: {},
    hurt: {},
    door: [],
    horde: [],
    cam: [],
    look: [],
    props: {},
  };
  const spread = [
    [0, 0],
    [-0.72, 0.25],
    [0.72, 0.25],
    [-1.25, -0.2],
    [1.25, -0.2],
    [0, -0.7],
  ];
  const occupied = {};
  const place = (id, sp) => {
    const list = (occupied[sp] = occupied[sp] || []);
    Object.values(occupied).forEach((l) => {
      const i = l.indexOf(id);
      if (i >= 0) l[i] = null;
    });
    let i = list.indexOf(null);
    if (i < 0) i = list.length;
    list[i] = id;
    const o = S.vehicle ? [0, 0] : spread[i % spread.length];
    return [P[sp].p[0] + o[0], P[sp].p[1] + o[1], sp];
  };
  const key = (obj, id, v) => (obj[id] = obj[id] || []).push(v);
  for (const [id, sp] of Object.entries(sc.pemain || {})) {
    key(tr.pos, id, { t: sc.t0, dur: 0, to: place(id, sp) });
    key(tr.show, id, { t: sc.t0, v: true });
  }
  for (const [id, a] of Object.entries(sc.aksi || {}))
    key(tr.act, id, { t: sc.t0, a });
  const first = sc.kamera || Object.keys(P)[0];
  tr.cam.push({ t: sc.t0, dur: 0, to: P[first].c });
  tr.look.push({ t: sc.t0, id: sc.lihat || first });
  if (sc.zombie) tr.horde.push({ t: sc.t0, ...sc.zombie });
  for (const b of sc.beats) {
    const len = b.t1 - b.t0;
    for (const id of b.keluar || []) key(tr.show, id, { t: b.t0, v: false });
    for (const [id, sp] of Object.entries(b.gerak || {})) {
      const prev = (tr.pos[id] || []).at(-1),
        to = place(id, sp);
      const d = prev ? Math.hypot(to[0] - prev.to[0], to[1] - prev.to[1]) : 0;
      key(tr.pos, id, {
        t: b.t0,
        dur: prev ? Math.min(len, Math.max(0.45, d / 3.2)) : 0,
        from: prev && prev.to,
        to,
      });
      key(tr.show, id, { t: b.t0, v: true });
      key(tr.act, id, { t: b.t0, a: 'diam' });
    }
    for (const [id, a] of Object.entries(b.aksi || {}))
      if (id !== 'kamu') key(tr.act, id, { t: b.t0, a });
    for (const [id, v] of Object.entries(b.ubah || {}))
      key(v === 'luka' ? tr.hurt : tr.zmb, id, { t: b.t0, v: v !== 'normal' });
    for (const [name, sp] of Object.entries(b.objek || {})) {
      const prev = (tr.props[name] || []).at(-1),
        from = prev ? prev.to : S.home[name],
        p = P[sp].p;
      const to =
        sp === 'pintu' ? [p[0], p[1] - (S.rolling ? 0.9 : 0.7)] : [p[0], p[1]];
      key(tr.props, name, { t: b.t0, dur: Math.min(len, 1.4), from, to });
    }
    if (b.kamera) {
      const prev = tr.cam.at(-1);
      const to = P[b.kamera].c;
      tr.cam.push({
        t: b.t0,
        dur: Math.min(
          len,
          Math.max(0.6, Math.hypot(to[0] - prev.to[0], to[1] - prev.to[1]) / 3)
        ),
        from: prev.to,
        to,
      });
    }
    const see =
      b.lihat ||
      (b.who && b.who !== 'kamu' && D.cast[b.who] ? b.who : b.kamera);
    if (see && see !== tr.look.at(-1).id) tr.look.push({ t: b.t0, id: see });
    if (b.zombie) tr.horde.push({ t: b.t0, ...b.zombie });
    if ((b.efek || []).includes('jebol')) tr.door.push(b.t0);
  }
  return tr;
}

const at = (list, t) => {
  let r = null;
  for (const k of list || []) if (k.t <= t + 1e-6) r = k;
  return r;
};
function move(k, t) {
  if (!k.from || !k.dur) return { x: k.to[0], z: k.to[1], moving: false, k: 1 };
  const u = clamp((t - k.t) / k.dur);
  return {
    x: lerp(k.from[0], k.to[0], ease(u)),
    z: lerp(k.from[1], k.to[1], ease(u)),
    moving: u < 0.97,
    k: u,
  };
}

function lookPoint(S, tr, sc, id, t) {
  if (S.spots[id]) return new T.Vector3(...S.spots[id].l);
  const k = at(tr.pos[id], t);
  if (!k) return new T.Vector3(0, 1.2, -3);
  const p = move(k, t),
    sp = S.spots[k.to[2]],
    a = at(tr.act[id], t)?.a;
  const h =
    (D.cast[id].tinggi || 1) *
    (a === 'jongkok' ? 1.0 : a === 'duduk' ? 1.2 : 1.38);
  return new T.Vector3(p.x, h + (sp.y || 0), p.z);
}

/* ---------- satu frame ---------- */
function frame(t) {
  const si = Math.max(
      0,
      D.scenes.findLastIndex((s) => s.t0 <= t)
    ),
    sc = D.scenes[si],
    tr = tracks[si],
    S = sets[sc.lokasi];
  const beat = sc.beats.find((b) => t >= b.t0 && t < b.t1) || sc.beats.at(-1);
  Object.values(sets).forEach((s) => {
    s.g.visible = s === S;
  });
  const mood = MOOD[sc.suasana || 'sore'];
  let dim = 1;
  for (const b of sc.beats)
    if (b.t0 <= t && b.suasana) dim = MOOD[b.suasana].hemi / mood.hemi;
  scene.background = sky(sc.suasana || 'sore');
  scene.fog = new T.Fog(
    new T.Color(mood.sky[1]),
    (sc.bahaya || []).includes('kebakaran') ? 3 : 14,
    (sc.bahaya || []).includes('kebakaran') ? 22 : 62
  );
  sun.color.setHex(mood.tint);
  sun.intensity = mood.sun * dim;
  hemi.intensity = mood.hemi * dim;
  if ((sc.bahaya || []).includes('kebakaran')) {
    sun.color.setHex(0xff9a52);
    sun.intensity += Math.sin(t * 17) * 0.3;
  }

  // guncangan
  let amp = (sc.bahaya || []).includes('gempa') ? 0.075 : 0;
  for (const b of sc.beats) {
    const e = b.efek || [],
      dt = t - b.t0;
    if (dt < 0) continue;
    if (e.includes('gedor'))
      for (let n = 0; n < 3; n++) {
        const q = dt - n * 0.38;
        if (q >= 0 && q < 0.25) amp = Math.max(amp, 0.07 * (1 - q * 4));
      }
    if ((e.includes('jebol') || e.includes('ledakan')) && dt < 0.8)
      amp = Math.max(amp, 0.14 * (1 - dt / 0.8));
  }
  const shake = new T.Vector3(
    Math.sin(t * 61) * amp,
    Math.cos(t * 47) * amp * 0.7,
    0
  );

  // kamera
  const ck = at(tr.cam, t),
    cp = move(ck, t);
  const lk = at(tr.look, t),
    li = tr.look.indexOf(lk);
  const target = lookPoint(S, tr, sc, lk.id, t);
  if (li > 0)
    target.lerpVectors(
      lookPoint(S, tr, sc, tr.look[li - 1].id, t),
      target,
      ease((t - lk.t) / 0.45)
    );
  const bob = cp.moving
    ? Math.abs(Math.sin(t * 10)) * 0.07
    : Math.sin(t * 2) * 0.008;
  const crouch =
    beat.aksi?.kamu === 'jongkok' ? 0.55 * ease((t - beat.t0) / 0.4) : 0;
  const eye = new T.Vector3(
    cp.x + Math.sin(t * 1.3) * 0.012,
    1.52 + bob - crouch,
    cp.z
  );
  if (!S.vehicle) {
    // jangan menempel pada target
    const d = Math.hypot(target.x - eye.x, target.z - eye.z);
    if (d < 1.8 && d > 0.01) {
      eye.x = target.x + ((eye.x - target.x) / d) * 1.8;
      eye.z = target.z + ((eye.z - target.z) / d) * 1.8;
    }
  } else eye.y = 1.38 + Math.sin(t * 17) * 0.008;
  cam.position.copy(eye).add(shake);
  cam.lookAt(target.x + shake.x, target.y - 0.12, target.z);

  if (S.anim) S.anim(t);
  if (S.door) {
    const broke = tr.door.find((x) => x <= t),
      k = broke === undefined ? 0 : ease((t - broke) / 0.35);
    if (S.rolling) {
      S.door.position.y = k * 2.2;
    } else if (S.gate) {
      S.door.rotation.x = -k * 1.45;
    } else S.door.rotation.y = k * 1.9;
  }
  for (const [name, o] of Object.entries(S.props || {})) {
    const k = at(tr.props[name], t),
      p = k ? move(k, t) : { x: S.home[name][0], z: S.home[name][1] };
    o.position.x = p.x;
    o.position.z = p.z;
  }

  // pemain
  let seed = 0;
  for (const [id, c] of Object.entries(chars)) {
    seed += 1.7;
    const shown = at(tr.show[id], t)?.v,
      k = at(tr.pos[id], t),
      isZ = !!at(tr.zmb[id], t)?.v;
    c.human.visible = !!shown && !isZ;
    c.dead.visible = !!shown && isZ;
    if (!shown || !k) continue;
    const m = isZ ? c.dead : c.human,
      p = move(k, t),
      sp = S.spots[k.to[2]];
    const action = at(tr.act[id], t)?.a || 'diam';
    let yaw = Math.atan2(cam.position.x - p.x, cam.position.z - p.z);
    if (['dorong', 'pukul'].includes(action) && sp.f !== undefined) yaw = sp.f;
    if (p.moving && p.k < 0.85)
      yaw = Math.atan2(k.to[0] - k.from[0], k.to[1] - k.from[1]);
    if (S.vehicle)
      yaw =
        action === 'duduk' || action === 'diam'
          ? Math.PI + (beat.who === id ? (p.x < 0 ? -1.9 : 1.9) : 0)
          : yaw;
    const aside =
      action === 'dorong' && k.to[2] === 'pintu' && !p.moving ? -0.68 : 0;
    m.position.set(p.x + aside, sp.y || 0, p.z);
    m.rotation.y = yaw;
    const talk =
      beat.who === id && t >= beat.t0
        ? beat.mouth[Math.floor((t - beat.t0) * D.env_fps)] || 0
        : 0;
    m.userData.wound.visible = !!at(tr.hurt[id], t)?.v;
    pose(m, t, action, p.moving, talk, seed, isZ);
  }

  // gerombolan zombie
  const hk = at(tr.horde, t);
  horde.forEach((z, i) => {
    z.visible = !!hk && !hk.hilang && i < (hk.jumlah || 3);
    if (!z.visible) return;
    const sp = S.spots[hk.di],
      base = sp.zp || sp.p;
    const col = i % 4,
      row = Math.floor(i / 4);
    let x = base[0] + [0, -0.7, 0.7, -1.35][col] + (rnd(i) - 0.5) * 0.25,
      zz = base[1] - row * 0.8 - (col === 3 ? 0.5 : 0);
    let moving = false;
    if (hk.gerak === 'kejar') {
      const dx = cam.position.x - x,
        dz = cam.position.z - zz,
        d = Math.hypot(dx, dz);
      const go = Math.min(Math.max(0, d - 2.1 - row * 0.7), (t - hk.t) * 0.75);
      x += (dx / d) * go;
      zz += (dz / d) * go;
      moving = go > 0;
    }
    z.position.set(x, S.vehicle ? -1 : 0, zz);
    if (S.vehicle)
      z.position.z =
        -3.2 - ((((-base[1] + row * 2.5 - (t - hk.t) * 5) % 22) + 22) % 22);
    z.rotation.y = Math.atan2(cam.position.x - x, cam.position.z - zz);
    pose(z, t, 'diam', moving, 0, i * 2.3, true);
  });

  hazards(fx, sc, t, cam.position);
  const hand =
    beat.aksi?.kamu === 'jongkok' ? 'diam' : beat.aksi?.kamu || 'diam';
  poseHands(t, hand, cp.moving, shake.clone().multiplyScalar(0.25));

  R.clear();
  R.render(scene, cam);
  R.clearDepth();
  R.render(handScene, handCam);
  cx.setTransform(1, 0, 0, 1, 0, 0);
  cx.drawImage(R.domElement, 0, 0, D.width, D.height);
  cx.setTransform(D.width / W, 0, 0, D.height / H, 0, 0);
  overlay(t, sc, beat, amp);
  return out.toDataURL('image/jpeg', 0.9).slice(23);
}

/* ---------- teks di layar ---------- */
function text(str, x, y, size, fill, o = {}) {
  cx.font = `${o.weight || 900} ${size}px Nunito`;
  cx.textAlign = o.align || 'center';
  cx.textBaseline = 'middle';
  cx.lineJoin = 'round';
  if (o.stroke !== 0) {
    cx.strokeStyle = 'rgba(22,12,10,.95)';
    cx.lineWidth = o.stroke || size * 0.22;
    cx.strokeText(str, x, y);
  }
  cx.fillStyle = fill;
  cx.fillText(str, x, y);
}
function wrap(str, size, max) {
  cx.font = `900 ${size}px Nunito`;
  const lines = [''];
  for (const w of str.split(' ')) {
    const tryLine = (lines.at(-1) + ' ' + w).trim();
    if (cx.measureText(tryLine).width > max && lines.at(-1)) lines.push(w);
    else lines[lines.length - 1] = tryLine;
  }
  return lines;
}
function rr(x, y, w, h, r, fill, stroke, lw = 3) {
  cx.beginPath();
  cx.roundRect(x, y, w, h, r);
  cx.fillStyle = fill;
  cx.fill();
  if (stroke) {
    cx.strokeStyle = stroke;
    cx.lineWidth = lw;
    cx.stroke();
  }
}
function pop(x, y, age, draw) {
  if (age < 0) return;
  const s =
    age < 0.18
      ? 0.7 + 0.36 * ease(age / 0.18)
      : age < 0.28
        ? 1.06 - (0.06 * (age - 0.18)) / 0.1
        : 1;
  cx.save();
  cx.translate(x, y);
  cx.scale(s, s);
  draw();
  cx.restore();
}
function overlay(t, sc, beat, amp) {
  const v = cx.createRadialGradient(W / 2, H / 2, 380, W / 2, H / 2, 800);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,.5)');
  cx.fillStyle = v;
  cx.fillRect(0, 0, W, H);
  const danger = (sc.bahaya || []).includes('kebakaran') ? 0.1 : 0;
  if (danger) {
    cx.fillStyle = `rgba(255,90,20,${danger})`;
    cx.fillRect(0, 0, W, H);
  }
  const choosing = t >= D.choice.t0;

  // label benda (A / B)
  if (!choosing)
    for (const [name, str] of Object.entries(beat.label || {})) {
      const S = sets[sc.lokasi],
        p = new T.Vector3(...S.spots[name].l);
      p.y += 0.75;
      p.project(cam);
      if (p.z < 1) {
        const x = clamp(((p.x + 1) / 2) * W, 110, W - 110),
          y = clamp(((1 - p.y) / 2) * H, 300, 700);
        cx.font = '900 27px Nunito';
        const w = cx.measureText(str).width + 40;
        const col = str === D.choice.B.label ? '#1f63d6' : '#d92d35';
        pop(x, y, t - beat.t0, () => {
          rr(-w / 2, -25, w, 50, 25, col, '#fff');
          text(str, 0, 2, 27, '#fff', { stroke: 0 });
        });
      }
    }

  if (t < 3.4) {
    cx.globalAlpha = clamp(t / 0.3) * clamp((3.4 - t) / 0.4);
    text(D.header.place, W / 2, 265, 36, '#fff');
    text(D.header.series, W / 2, 308, 27, '#ffd33d');
    cx.globalAlpha = 1;
  }

  const tip =
    !choosing && [...D.tips].reverse().find((x) => t >= x.t0 && t < x.t1);
  if (tip) {
    const x =
        lerp(-700, 34, ease((t - tip.t0) / 0.3)) +
        lerp(0, 760, ease((t - tip.t1 + 0.25) / 0.25)),
      y = 130,
      w = 652;
    cx.font = '900 34px Nunito';
    const l1 = wrap(tip.text[0], 34, w - 48),
      l2 = wrap(tip.text[1] || '', 26, w - 48);
    const h = 66 + l1.length * 40 + (tip.text[1] ? l2.length * 32 : 0) + 8;
    rr(x, y, w, h, 14, 'rgba(19,17,22,.94)', '#ffd33d', 4);
    cx.save();
    cx.beginPath();
    cx.rect(x + 4, y + 3, w - 8, 12);
    cx.clip();
    cx.fillStyle = '#ffd33d';
    for (let i = -20; i < w; i += 34) {
      cx.beginPath();
      cx.moveTo(x + i, y + 15);
      cx.lineTo(x + i + 17, y + 15);
      cx.lineTo(x + i + 29, y + 3);
      cx.lineTo(x + i + 12, y + 3);
      cx.fill();
    }
    cx.restore();
    text(D.header.tips, x + 24, y + 38, 22, '#ffd33d', {
      align: 'left',
      stroke: 0,
    });
    l1.forEach((s, i) =>
      text(s, x + 24, y + 75 + i * 40, 34, '#fff', { align: 'left', stroke: 0 })
    );
    if (tip.text[1])
      l2.forEach((s, i) =>
        text(s, x + 24, y + 75 + l1.length * 40 + i * 32 - 4, 26, '#e8e4f0', {
          align: 'left',
          stroke: 0,
          weight: 800,
        })
      );
  }

  if (!choosing && beat.say && t >= beat.t0) {
    const shout = beat.emosi === 'teriak',
      whisper = beat.emosi === 'bisik';
    const size = shout ? 48 : whisper ? 37 : 43,
      lines = wrap(beat.say, size, 630);
    const color =
      beat.who === 'kamu'
        ? '#ffffff'
        : D.cast[beat.who]?.warna_teks || '#ffd33d';
    const jitter = shout && t - beat.t0 < 0.4 ? Math.sin(t * 70) * 5 : 0;
    pop(W / 2 + jitter, 815, t - beat.t0, () =>
      lines.forEach((s, i) =>
        text(s, 0, (i - (lines.length - 1) / 2) * size * 1.16, size, color)
      )
    );
  }

  // lencana POV
  cx.globalAlpha = 0.88;
  cx.font = '900 30px Nunito';
  const nm = 'POV ' + D.pov.nama,
    w = cx.measureText(nm).width + 62,
    x0 = (W - w) / 2,
    y0 = 1168;
  cx.fillStyle = D.pov.kulit || '#c07f55';
  cx.beginPath();
  cx.arc(x0 + 22, y0, 22, 0, 7);
  cx.fill();
  cx.fillStyle = '#1d1410';
  cx.beginPath();
  cx.arc(x0 + 22, y0 - 4, 22, Math.PI, 0);
  cx.fill();
  [-8, 8].forEach((dx) => {
    cx.fillStyle = '#fff';
    cx.beginPath();
    cx.arc(x0 + 22 + dx, y0 + 3, 5.5, 0, 7);
    cx.fill();
    cx.fillStyle = '#222';
    cx.beginPath();
    cx.arc(x0 + 22 + dx, y0 + 3, 2.6, 0, 7);
    cx.fill();
  });
  text(nm, x0 + 54, y0 + 1, 30, '#fff', { align: 'left' });
  cx.globalAlpha = 1;

  if (choosing) {
    const a = t - D.choice.t0;
    cx.fillStyle = `rgba(12,10,16,${0.66 * ease(a / 0.4)})`;
    cx.fillRect(0, 0, W, H);
    const q = wrap(D.choice.question.toUpperCase(), 62, 560);
    pop(W / 2, 370, a, () =>
      q.forEach((s, i) => text(s, 0, (i - (q.length - 1) / 2) * 70, 62, '#fff'))
    );
    const btn = (y, c, str, delay) =>
      pop(W / 2, y, a - delay, () => {
        const k = 1 + Math.sin((a - delay) * 5) * 0.012;
        cx.scale(k, k);
        rr(-290, -58, 580, 116, 22, c, '#fff', 5);
        const ls = wrap(str, 37, 530);
        ls.forEach((s, i) =>
          text(s, 0, (i - (ls.length - 1) / 2) * 42 + 2, 37, '#fff', {
            stroke: 6,
          })
        );
      });
    btn(550, '#d92d35', 'A. ' + D.choice.A.teks, 0.35);
    if (a > 0.6) text('ATAU', W / 2, 648, 38, '#ffd33d');
    btn(746, '#1f63d6', 'B. ' + D.choice.B.teks, 0.85);
    pop(W / 2, 872, a - 1.4, () => text('Komen A atau B  ↓', 0, 0, 36, '#fff'));
  }
  if (amp > 0.09) {
    cx.fillStyle = `rgba(255,240,220,${(amp - 0.09) * 5})`;
    cx.fillRect(0, 0, W, H);
  }
  const fade = sc.t0 > 0 ? 1 - (t - sc.t0) / 0.25 : 1 - t / 0.15;
  if (fade > 0 && sc.t0 > 0) {
    cx.fillStyle = `rgba(0,0,0,${fade})`;
    cx.fillRect(0, 0, W, H);
  }
}
