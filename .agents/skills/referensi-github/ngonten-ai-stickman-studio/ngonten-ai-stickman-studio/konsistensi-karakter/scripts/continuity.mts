// continuity.mts: character continuity check for ONE film, frame by frame, from the staging (no render needed).
// Run from the PROJECT root:
//   VIDEO=<id> npx tsx --tsconfig src/videos/<id>/tsconfig.json <skill>/scripts/continuity.mts [--registry cast.json] [--waive KIND:who,...]
// FAIL (fix before rendering):
//   DRIFT     the character's look / face shape in this project differs from the cast registry (cast_apply.py --fix)
//   DUP       the same character twice in one frame
//   PROPHAND  a prop changes hands during the film (a cane jumping hands caps a judge score)
//   TELEPORT  a character jumps > 0.35 m between two frames inside one camera take
//   OFFCHAR   an expression the character bible says this character never makes (signature.expr_never)
// WARN (look at the frames):
//   POP       a character appears / disappears in the middle of a take (fine if off screen)
//   SIT       sitting <-> standing switch inside a take
//   FLICKER   expression changes again < 6 frames after the last change
//   SIGPROP   the prop is held in the other hand than the character bible's signature.propHand
//   UNREG     a character that is not in the registry yet (export it: cast_export.mts)
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const opt = (k: string) => {
  const i = args.indexOf(k);
  return i < 0 ? undefined : args[i + 1];
};
const VIDEO = process.env.VIDEO;
if (!VIDEO) {
  console.error('set VIDEO=<id>');
  process.exit(2);
}
const root = process.cwd(),
  here = path.dirname(new URL(import.meta.url).pathname);
const reg = opt('--registry') ?? path.join(here, '..', 'cast', 'cast.json');
const waive = new Set((opt('--waive') ?? '').split(',').filter(Boolean));
const db = fs.existsSync(reg)
  ? JSON.parse(fs.readFileSync(reg, 'utf8'))
  : { cast: {} };

const st = await import(path.join(root, 'src/videos', VIDEO, 'stage.ts'));
const cm = await import(path.join(root, 'src/engine/camera/camera.ts'));
const cp = await import(path.join(root, 'src/engine/chars/charparts.ts'));
const TOTAL: number = st.TOTAL;

type Hit = { kind: string; who: string; f: number; msg: string };
const hits: Hit[] = [];
const add = (kind: string, who: string, f: number, msg: string) => {
  if (!waive.has(`${kind}:${who}`) && !waive.has(kind))
    hits.push({ kind, who, f, msg });
};
const FAILK = new Set(['DRIFT', 'DUP', 'PROPHAND', 'TELEPORT', 'OFFCHAR']);

const seen = new Set<string>();
const firstHand: Record<string, string> = {};
const prev: Record<string, { p: number[]; sit: boolean; expr?: string }> = {};
const lastExprChange: Record<string, number> = {};
let prevShot = '';
for (let f = 0; f < TOTAL; f++) {
  const shot = cm.camAt(f / 30).shot as string,
    sameTake = shot === prevShot;
  const people = (st.stage(f).people ?? []) as any[];
  const count: Record<string, number> = {};
  const now: Record<string, any> = {};
  for (const q of people) {
    const w = q.who as string;
    seen.add(w);
    count[w] = (count[w] ?? 0) + 1;
    now[w] = q;
    const sig = db.cast[w]?.signature ?? {};
    if (q.prop) {
      const hand = q.propHand ?? 'R',
        k = w;
      if (!firstHand[k]) firstHand[k] = hand;
      else if (firstHand[k] !== hand)
        add(
          'PROPHAND',
          w,
          f,
          `${q.prop} in ${hand} hand (was ${firstHand[k]})`
        );
      if (sig.propHand && sig.propHand !== hand)
        add(
          'SIGPROP',
          w,
          f,
          `${q.prop} in ${hand}, bible says ${sig.propHand}`
        );
    }
    if (q.expr && (sig.expr_never ?? []).includes(q.expr))
      add('OFFCHAR', w, f, `expression '${q.expr}' is not in this character`);
    const pv = prev[w];
    if (pv && sameTake) {
      const d = Math.hypot(
        q.p[0] - pv.p[0],
        q.p[1] - pv.p[1],
        q.p[2] - pv.p[2]
      );
      if (d > 0.35)
        add(
          'TELEPORT',
          w,
          f,
          `jumped ${d.toFixed(2)} m in one frame (take ${shot})`
        );
      if (!!q.sit !== pv.sit)
        add(
          'SIT',
          w,
          f,
          `${pv.sit ? 'sitting -> standing' : 'standing -> sitting'} (take ${shot})`
        );
    }
    if (pv && q.expr !== pv.expr) {
      if (f - (lastExprChange[w] ?? -99) < 6)
        add(
          'FLICKER',
          w,
          f,
          `${pv.expr} -> ${q.expr} only ${f - lastExprChange[w]} frames after the last change`
        );
      lastExprChange[w] = f;
    }
  }
  for (const [w, n] of Object.entries(count))
    if (n > 1 && !db.cast[w]?.signature?.multi)
      add('DUP', w, f, `${n} copies in one frame`);
  if (sameTake) {
    for (const w of Object.keys(now))
      if (!prev[w]) add('POP', w, f, `appears mid-take (${shot})`);
    for (const w of Object.keys(prev))
      if (!now[w]) add('POP', w, f, `disappears mid-take (${shot})`);
  }
  for (const k of Object.keys(prev)) delete prev[k];
  for (const [w, q] of Object.entries(now))
    prev[w] = { p: [...q.p], sit: !!q.sit, expr: q.expr };
  prevShot = shot;
}
// registry drift + unregistered characters
for (const w of seen) {
  const R = db.cast[w];
  if (!R) {
    add('UNREG', w, 0, 'not in the cast registry (cast_export.mts to add it)');
    continue;
  }
  for (const key of ['look', 'shape'] as const) {
    const have = key === 'look' ? cp.LOOKS[w] : cp.SHAPES[w];
    if (JSON.stringify(have) !== JSON.stringify(R[key]))
      add(
        'DRIFT',
        w,
        0,
        `${key} differs from the registry (cast_apply.py <project> ${w} --fix)`
      );
  }
}
// report: group runs of the same kind/who/message-type into frame ranges
const groups = new Map<string, Hit[]>();
for (const h of hits) {
  const k = `${h.kind}|${h.who}|${h.msg.replace(/[\d.]+/g, '#')}`;
  (groups.get(k) ?? groups.set(k, []).get(k)!).push(h);
}
let fails = 0,
  warns = 0;
const rows = [...groups.values()].sort(
  (a, b) =>
    (FAILK.has(b[0].kind) ? 1 : 0) - (FAILK.has(a[0].kind) ? 1 : 0) ||
    a[0].f - b[0].f
);
for (const g of rows) {
  const isF = FAILK.has(g[0].kind);
  isF ? (fails += g.length) : (warns += g.length);
  const ranges: string[] = [];
  let s = g[0].f,
    e = g[0].f;
  for (const h of g.slice(1)) {
    if (h.f <= e + 1) e = h.f;
    else {
      ranges.push(s === e ? `f${s}` : `f${s}-${e}`);
      s = e = h.f;
    }
  }
  ranges.push(s === e ? `f${s}` : `f${s}-${e}`);
  const t = (g[0].f / 30).toFixed(2);
  console.log(
    `${isF ? 'FAIL' : 'warn'}  ${g[0].kind.padEnd(8)} ${g[0].who.padEnd(10)} x${String(g.length).padStart(3)}  ${ranges.slice(0, 4).join(' ')}${ranges.length > 4 ? ' …' : ''} (${t}s)  ${g[0].msg}`
  );
}
console.log(
  `\nCONTINUITY: ${fails ? 'FAIL' : 'PASS'}  fail=${fails}  warn=${warns}  characters=${[...seen].join(', ')}`
);
process.exit(fails ? 1 : 0);
