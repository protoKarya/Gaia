#!/usr/bin/env node
/** Emit a single petal: node scripts/emit-one.mjs network-data */
import * as esbuild from 'esbuild';
import { mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const name = process.argv[2];
if (!name) {
  console.error('usage: emit-one.mjs <petal-stem>');
  process.exit(1);
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, '..', 'js', 'redox', 'emitted');
mkdirSync(OUT, { recursive: true });

const amalgamShim = `
export function register(id, api) {
  const w = window;
  if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
    console.warn('[emit] GaiaAmalgam missing for', id);
    return { ok: false, err: 'no-bus' };
  }
  api.rna = true;
  api.emit = true;
  return w.GaiaAmalgam.register(id, api);
}
export function petalId(id) { return id; }
export function get() { return null; }
export function mount() { return { ok: false }; }
export function list() { return []; }
export function ensureScript() {}
export function loadWave() {}
export function loadEarth() {}
export function loadDesk() {}
export function loadGut() {}
export function loadBody() {}
export function loadWood() {}
export const bus = {};
`;

const petalPlugin = {
  name: 'amalgam-shim',
  setup(build) {
    build.onResolve({ filter: /[/\\]amalgam-bus$/ }, () => ({ path: 'amalgam-shim', namespace: 'shim' }));
    build.onResolve({ filter: /^\.\.\/amalgam-bus$/ }, () => ({ path: 'amalgam-shim', namespace: 'shim' }));
    build.onLoad({ filter: /.*/, namespace: 'shim' }, () => ({
      contents: amalgamShim,
      loader: 'js',
    }));
  },
};

const file = name.endsWith('.ts') ? name : `${name}.ts`;
const stem = file.replace(/\.ts$/, '');
const outfile = join(OUT, `${stem}.js`);
await esbuild.build({
  entryPoints: [join(SRC, 'petals', file)],
  bundle: true,
  format: 'iife',
  outfile,
  platform: 'browser',
  target: ['es2022'],
  sourcemap: false,
  logLevel: 'warning',
  plugins: [petalPlugin],
  banner: {
    js: `/* MEITOU protein · emitted from RNA petals/${file} · do not hand-edit */`,
  },
});
console.log('emitted', stem, statSync(outfile).size);
