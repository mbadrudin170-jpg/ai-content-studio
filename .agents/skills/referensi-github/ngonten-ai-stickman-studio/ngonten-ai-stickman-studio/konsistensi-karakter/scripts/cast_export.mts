// cast_export.mts: copy characters (LOOKS + SHAPES) from a project's engine into the cast registry (cast/cast.json).
// Run from the PROJECT root (the folder that has src/engine):
//   npx tsx <skill>/scripts/cast_export.mts <who> [<who> ...] [--film <id>] [--registry <path>]
// Existing registry fields you wrote by hand (name, role, personality, signature, ...) are kept; only look/shape are refreshed,
// and a changed look/shape is printed as a DRIFT line so you can see what changed.
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const opt = (k: string) => {
  const i = args.indexOf(k);
  if (i < 0) return undefined;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const film = opt('--film');
const reg =
  opt('--registry') ??
  path.join(
    path.dirname(new URL(import.meta.url).pathname),
    '..',
    'cast',
    'cast.json'
  );
const names = args;
if (!names.length) {
  console.error(
    'usage: npx tsx cast_export.mts <who> [...] [--film id] [--registry path]'
  );
  process.exit(2);
}

const cp = await import(
  path.join(process.cwd(), 'src/engine/chars/charparts.ts')
);
const LOOKS = cp.LOOKS as Record<string, unknown>,
  SHAPES = cp.SHAPES as Record<string, unknown>;
const db = fs.existsSync(reg)
  ? JSON.parse(fs.readFileSync(reg, 'utf8'))
  : { version: 1, cast: {} };
let bad = 0;
for (const who of names) {
  if (!LOOKS[who] || !SHAPES[who]) {
    console.error(`MISSING  ${who}: not in LOOKS/SHAPES of ${process.cwd()}`);
    bad++;
    continue;
  }
  const old = db.cast[who] ?? {};
  const look = LOOKS[who],
    shape = SHAPES[who];
  if (old.look && JSON.stringify(old.look) !== JSON.stringify(look))
    console.log(
      `DRIFT    ${who}.look  registry ${JSON.stringify(old.look)}\n         -> engine   ${JSON.stringify(look)}`
    );
  if (old.shape && JSON.stringify(old.shape) !== JSON.stringify(shape))
    console.log(
      `DRIFT    ${who}.shape registry ${JSON.stringify(old.shape)}\n         -> engine   ${JSON.stringify(shape)}`
    );
  const films = new Set<string>(old.films ?? []);
  if (film) films.add(film);
  db.cast[who] = {
    name: who,
    role: '',
    personality: '',
    signature: {},
    ...old,
    films: [...films],
    look,
    shape,
  };
  console.log(`EXPORTED ${who}`);
}
fs.mkdirSync(path.dirname(reg), { recursive: true });
fs.writeFileSync(reg, JSON.stringify(db, null, 2) + '\n');
console.log(`registry: ${reg}`);
process.exit(bad ? 1 : 0);
