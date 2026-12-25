#!/usr/bin/env python3
"""cast_apply.py: put registry characters into a Stickman Studio project EXACTLY as they were (same look, same face shape).

  python3 cast_apply.py <project> <who> [<who> ...]        # specific characters
  python3 cast_apply.py <project> --series kampung-warung   # a whole series cast (+ extras)
  options: --fix   overwrite characters whose look/shape in the project differs from the registry (DRIFT)
           --kit   also copy the series' world kit (assets/kits/<kit>) into src/engine/kits/<kit>
           --registry <cast.json>

What it does, in order:
  1. engine features the characters need (peci hat, korek prop, two-piece school uniform): applies engine-patches/*.patch
     once if a marker is missing (the patch was made against the original Ngonten AI Stickman Studio engine v1);
  2. adds each name to the `Who` type, its look to LOOKS and its face shape to SHAPES in src/engine/chars/charparts.ts;
  3. a character that already exists is compared with the registry: same -> OK, different -> DRIFT (kept unless --fix).
Exit code 0 = all OK / applied, 1 = drift left in place or an error.
"""
import json, re, shutil, subprocess, sys, pathlib

SKILL = pathlib.Path(__file__).resolve().parent.parent


def js(v):
    """dict -> one-line JS object literal in the engine's own style"""
    if isinstance(v, bool): return 'true' if v else 'false'
    if isinstance(v, (int, float)): return repr(v)
    if isinstance(v, str): return "'" + v.replace("'", "\\'") + "'"
    if isinstance(v, list): return '[' + ', '.join(js(x) for x in v) + ']'
    if isinstance(v, dict): return '{' + ', '.join(f'{k}: {js(x)}' for k, x in v.items()) + '}'
    raise TypeError(v)


def parse_js(lit):
    """the engine's one-line object literal -> dict (only the simple subset the LOOKS/SHAPES tables use)"""
    s = re.sub(r'//[^\n]*', '', lit)
    s = re.sub(r"'((?:[^'\\]|\\.)*)'", lambda m: json.dumps(m.group(1).replace("\\'", "'")), s)
    s = re.sub(r'([{,]\s*)([A-Za-z_]\w*)\s*:', r'\1"\2":', s)
    s = re.sub(r',\s*([}\]])', r'\1', s)
    return json.loads(s)


def table_span(src, header):
    i = src.index(header); j = src.index('\n};', i); return i, j


def entry(src, header, who):
    i, j = table_span(src, header)
    m = re.search(r'^\s*' + re.escape(who) + r'\s*:\s*(\{.*?\})\s*,?\s*(//.*)?$', src[i:j], re.M)
    return (m, i) if m else (None, i)


def main():
    a = sys.argv[1:]
    if not a: print(__doc__); sys.exit(2)
    def opt(k, flag=False):
        if k not in a: return None
        i = a.index(k)
        if flag: a.pop(i); return True
        v = a[i + 1]; del a[i:i + 2]; return v
    fix, kit = opt('--fix', True), opt('--kit', True)
    reg = pathlib.Path(opt('--registry') or SKILL / 'cast' / 'cast.json')
    series = opt('--series')
    proj = pathlib.Path(a.pop(0)).resolve()
    db = json.loads(reg.read_text())
    names = list(a)
    if series:
        S = db['series'][series]; names += S['cast'] + S.get('extras', [])
    names = list(dict.fromkeys(names))
    cpf = proj / 'src/engine/chars/charparts.ts'
    if not cpf.exists(): print(f'ERROR no engine at {cpf}'); sys.exit(1)
    bad = 0
    for w in names:
        if w not in db['cast']: print(f'ERROR {w}: not in the registry {reg}'); bad += 1
    if bad: sys.exit(1)

    # 1. engine features
    src = cpf.read_text()
    need = sorted({r for w in names for r in db['cast'][w].get('requires', [])})
    missing = [r for r in need if db['features'][r] not in src]
    if missing:
        for p in sorted((SKILL / 'engine-patches').glob('*.patch')):
            r = subprocess.run(['patch', '-p1', '--forward', '--dry-run', '-i', str(p)], cwd=proj, capture_output=True, text=True)
            if r.returncode == 0:
                subprocess.run(['patch', '-p1', '--forward', '-i', str(p)], cwd=proj, check=True, capture_output=True)
                print(f'PATCHED  engine features from {p.name}')
            else:
                print(f'ERROR    {p.name} does not apply to this engine (different version?):\n{r.stdout}{r.stderr}'); sys.exit(1)
        src = cpf.read_text()
        still = [r for r in need if db['features'][r] not in src]
        if still: print(f'ERROR    features still missing after patch: {still}'); sys.exit(1)
    elif need: print(f'OK       engine features present: {", ".join(need)}')

    # 2/3. Who type, LOOKS, SHAPES
    wi = src.index('export type Who ='); we = src.index(';', wi)
    who_type = src[wi:we]
    add_who = [w for w in names if f"'{w}'" not in who_type]
    if add_who:
        src = src[:we] + '\n  // CAST (konsistensi-karakter registry)\n  | ' + ' | '.join(f"'{w}'" for w in add_who) + src[we:]
    for table, key in (('export const LOOKS: Record<Who, Look> = {', 'look'), ('export const SHAPES: Record<Who, Shape> = {', 'shape')):
        for w in names:
            want = db['cast'][w][key]
            m, i = entry(src, table, w)
            if m:
                have = parse_js(m.group(1))
                if have == want: print(f'OK       {w}.{key}'); continue
                diff = sorted(k for k in set(have) | set(want) if have.get(k) != want.get(k))
                if not fix:
                    print(f'DRIFT    {w}.{key} differs from the registry in: {", ".join(f"{k} {have.get(k)!r}->{want.get(k)!r}" for k in diff)}  (run with --fix to restore)'); bad += 1; continue
                s0, s1 = i + m.start(1), i + m.end(1)
                src = src[:s0] + js(want) + src[s1:]
                print(f'FIXED    {w}.{key}: {", ".join(diff)}')
            else:
                _, j = table_span(src, table)
                pad = ' ' * max(1, 11 - len(w) - 1) if key == 'shape' else ' '
                src = src[:j] + f'\n  {w}:{pad}{js(want)},   // cast registry: {db["cast"][w].get("name", w)}' + src[j:]
                print(f'ADDED    {w}.{key}')
    cpf.write_text(src)

    # optional: the series world kit
    if kit and series:
        k = db['series'][series].get('kit')
        srcdir, dst = SKILL / 'assets' / 'kits' / k, proj / 'src/engine/kits' / k
        if dst.exists(): print(f'OK       kit {k} already in the project (not overwritten)')
        elif srcdir.exists(): shutil.copytree(srcdir, dst); print(f'COPIED   kit {k} -> {dst}')
        else: print(f'ERROR    no kit {k} in the skill'); bad += 1
    print('DONE' if not bad else f'DONE with {bad} problem(s)')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
