// builder debug: camera + hand positions at given frames (npx tsx ... dbg.ts f1 f2 ...)
import { camAt, charPts } from '../../engine/camera/camera';
import { stage, velocities } from '../../engine/core/staging';
import { oldF } from '../../engine/core/clock';
for (const a of process.argv.slice(2)) {
  const fr = +a,
    rt = fr / 30,
    c = camAt(rt),
    f = oldF(rt),
    st = stage(f),
    v = velocities(f, st);
  const r = (x: any) =>
    `[${x.x.toFixed(3)},${x.y.toFixed(3)},${x.z.toFixed(3)}]`;
  console.log(
    `f${fr} ${c.key} cam ${r(c.p)} look ${r(c.l)} fov ${c.fov.toFixed(1)}`
  );
  st.people.forEach((p, i) => {
    const q = charPts(p, f, c.p, v[i]);
    console.log(
      `   ${p.who} head ${r(q.head)} handR ${r(q.handR)} handL ${r(q.handL)}`
    );
  });
}
