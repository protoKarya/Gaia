#!/usr/bin/env node
/**
 * MEITOU emit — RNA (rustScript TS) → Protein (browser IIFE).
 * Out: static/js/redox/emitted/*.js
 * Petals shim amalgam-bus → window.GaiaAmalgam.register (no private registry dup).
 */
import * as esbuild from 'esbuild';
import { mkdirSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, '..', 'js', 'redox', 'emitted');
const RS = join(ROOT, '..', '..', '..', '..', 'sporeGarden', 'rustscript', 'src', 'mod.ts');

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
export function get(id) { return wGet(id); }
export function mount(id, host) {
  return window.GaiaAmalgam && window.GaiaAmalgam.mount
    ? window.GaiaAmalgam.mount(id, host) : { ok: false };
}
export function list() { return window.GaiaAmalgam ? window.GaiaAmalgam.list() : []; }
export function ensureScript() {}
export function loadWave() {}
export function loadEarth() { window.GaiaAmalgam && window.GaiaAmalgam.loadEarth && window.GaiaAmalgam.loadEarth(); }
export function loadDesk() { window.GaiaAmalgam && window.GaiaAmalgam.loadDesk && window.GaiaAmalgam.loadDesk(); }
export function loadGut() { window.GaiaAmalgam && window.GaiaAmalgam.loadGut && window.GaiaAmalgam.loadGut(); }
export function loadBody() { window.GaiaAmalgam && window.GaiaAmalgam.loadBody && window.GaiaAmalgam.loadBody(); }
export function loadWood() { window.GaiaAmalgam && window.GaiaAmalgam.loadWood && window.GaiaAmalgam.loadWood(); }
export const bus = {};
function wGet(id) { return window.GaiaAmalgam ? window.GaiaAmalgam.get(id) : null; }
`;

const petalPlugin = {
  name: 'amalgam-shim',
  setup(build) {
    build.onResolve({ filter: /[/\\]amalgam-bus$/ }, () => ({ path: 'amalgam-shim', namespace: 'shim' }));
    build.onResolve({ filter: /^\.\.\/amalgam-bus$/ }, () => ({ path: 'amalgam-shim', namespace: 'shim' }));
    build.onResolve({ filter: /^@protokarya\/rustscript$/ }, () => ({ path: 'rustscript-shim', namespace: 'shim' }));
    build.onLoad({ filter: /.*/, namespace: 'shim' }, (args) => ({
      contents: args.path === 'rustscript-shim'
        ? 'export function Ok(value){return {ok:true,value};} export function Err(error){return {ok:false,error};} export function Some(value){return {some:true,value};} export function None(){return {some:false};} export function fromNullable(value){return value==null?None():Some(value);} export function isSome(o){return !!(o&&o.some);} export function match(r,arms){return r&&r.ok?arms.ok(r.value):arms.err(r&&r.error);}'
        : amalgamShim,
      loader: 'js',
    }));
  },
};

async function buildBus() {
  const result = await esbuild.build({
    entryPoints: [join(SRC, 'amalgam-bus.ts')],
    bundle: true,
    format: 'iife',
    globalName: 'GaiaAmalgamRNA',
    outfile: join(OUT, 'amalgam-bus.js'),
    platform: 'browser',
    target: ['es2022'],
    sourcemap: false,
    logLevel: 'warning',
    plugins: [petalPlugin],
    banner: {
      js: '/* MEITOU protein · emitted from RNA amalgam-bus.ts · do not hand-edit */',
    },
    footer: {
      js: 'if (typeof window !== "undefined" && GaiaAmalgamRNA && GaiaAmalgamRNA.bus) { window.GaiaAmalgamRNA = GaiaAmalgamRNA.bus; if (!window.GaiaAmalgam) window.GaiaAmalgam = window.GaiaAmalgamRNA; }',
    },
  });
  return result;
}

async function buildPetal(file) {
  const name = basename(file, '.ts');
  const outfile = join(OUT, `${name}.js`);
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
  return name;
}

const args = process.argv.slice(2).map((n) => n.replace(/\.ts$/, ''));
const wantBus = args.includes('bus');
const only = new Set(args.filter((n) => n !== 'bus'));
const petals = readdirSync(join(SRC, 'petals')).filter((f) => {
  if (!f.endsWith('.ts')) return false;
  return only.size === 0 && !wantBus ? true : only.has(basename(f, '.ts'));
});
if (wantBus || (only.size === 0 && !wantBus)) {
  console.log('emit bus…');
  await buildBus();
}
const done = [];
for (const p of petals) {
  process.stdout.write(`emit ${p}… `);
  const name = await buildPetal(p);
  done.push(name);
  console.log('ok');
}

const manifest = {
  ts: new Date().toISOString(),
  age: 'MEITOU',
  totality: 'hard',
  out: '/static/js/redox/emitted/',
  bus: 'amalgam-bus.js',
  petals: done,
  rustscript: existsSync(RS) ? 'sporeGarden/rustscript' : 'bundled',
  law: 'RNA=rustScript · emit=esbuild IIFE · Protein=emitted/* · HUD shell is hud-o1 · _all.js is not the boot',
};
if (only.size === 0 && !wantBus) {
  writeFileSync(join(OUT, 'EMIT-manifest.json'), JSON.stringify(manifest, null, 2));
  writeFileSync(join(ROOT, 'EMIT-last.json'), JSON.stringify(manifest, null, 2));
  const allJs = `/* MEITOU emitted index · do not hand-edit */\n(function(){\n  var E='/static/js/redox/emitted/', v='?v=6';\n  ${JSON.stringify(done)}.forEach(function(n){\n    var tip=n+'.js';\n    if(document.querySelector('script[src*=\"'+tip+'\"]')) return;\n    var s=document.createElement('script'); s.src=E+tip+v; s.async=false; document.head.appendChild(s);\n  });\n})();\n`;
  writeFileSync(join(OUT, '_all.js'), allJs);
}
console.log(`MEITOU emit done · ${done.length} petals → ${OUT}`);
