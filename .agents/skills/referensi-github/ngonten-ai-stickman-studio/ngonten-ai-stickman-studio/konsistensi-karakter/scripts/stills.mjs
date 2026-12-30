// render several stills with one bundle: node work/stills.mjs <comp> <outdir> <frame,frame,...>
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const [comp = 'Preview', out = 'build/stills', list = '0'] =
  process.argv.slice(2);
const root = process.cwd();
const cfg = require(
  path.join(root, 'node_modules/@remotion/cli/dist/config/index.js')
);
const serveUrl = await bundle({
  entryPoint: path.join(root, 'src/index.ts'),
  webpackOverride: (c) => ({
    ...c,
    resolve: {
      ...c.resolve,
      alias: {
        ...(c.resolve?.alias ?? {}),
        '@story': path.join(root, 'src/videos', process.env.VIDEO),
      },
    },
  }),
});
void cfg;
const B =
  '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const composition = await selectComposition({
  serveUrl,
  id: comp,
  browserExecutable: B,
  chromiumOptions: { gl: 'angle' },
  timeoutInMilliseconds: 120000,
});
for (const f of list.split(',').map(Number)) {
  const o = path.join(out, `f${String(f).padStart(4, '0')}.png`);
  await renderStill({
    serveUrl,
    composition,
    frame: f,
    output: o,
    browserExecutable: B,
    chromiumOptions: { gl: 'angle' },
    timeoutInMilliseconds: 120000,
    overwrite: true,
  });
  console.log('wrote', o);
}
