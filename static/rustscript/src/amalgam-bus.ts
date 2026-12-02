/**
 * amalgam-bus — unify all HUD redox petals under one register.
 * DNA: living_shells.rs · RNA: this rustScript · Protein: amalgam-bus.js
 */
import {
  Result, Ok, Err, match as matchResult,
  Option, Some, None, fromNullable, isSome,
} from '@protokarya/rustscript';

export type PetalId = string & { readonly __brand: 'PetalId' };
export function petalId(id: string): PetalId { return id as PetalId; }

export interface PetalApi {
  mount?: (host: HTMLElement) => void;
  boot?: () => void;
  [k: string]: unknown;
}

type BusErr = { kind: 'dup'; id: PetalId } | { kind: 'missing'; id: PetalId };

const registry = new Map<PetalId, PetalApi>();

export function register(id: string, api: PetalApi): Result<PetalId, BusErr> {
  const pid = petalId(id);
  if (registry.has(pid)) return Err({ kind: 'dup', id: pid });
  registry.set(pid, api);
  // Protein bridge: keep legacy window.Gaia* until Dual Totality drops it
  const w = window as unknown as Record<string, unknown>;
  const legacy = api.legacyGlobal as string | undefined;
  if (legacy && !w[legacy]) w[legacy] = api;
  w.GaiaAmalgam = bus;
  return Ok(pid);
}

export function get(id: string): Option<PetalApi> {
  return fromNullable(registry.get(petalId(id)) ?? null);
}

export function mount(id: string, host: HTMLElement | null): Result<void, BusErr> {
  const pid = petalId(id);
  const p = registry.get(pid);
  if (!p) return Err({ kind: 'missing', id: pid });
  if (host && p.mount) p.mount(host);
  return Ok(undefined);
}

export function list(): PetalId[] {
  return Array.from(registry.keys());
}

export function ensureScript(src: string): void {
  const tip = src.split('/').pop()?.split('?')[0] ?? src;
  if (document.querySelector(`script[src*="${tip}"]`)) return;
  const s = document.createElement('script');
  s.src = src;
  s.async = false;
  document.head.appendChild(s);
}

/** Load protein petals from catalog wave (browser). */
export function loadWave(urls: string[]): void {
  urls.forEach(ensureScript);
}

export function loadEarth(): void {
  loadWave([
    '/static/js/redox/earth-amalgam.js?v=2', '/static/js/redox/membrane-earth.js?v=2',
    '/static/js/redox/pi-senses-globe.js?v=2', '/static/js/redox/mercator-globe.js?v=2',
    '/static/js/redox/hubble-nadir.js?v=2', '/static/js/redox/atlas-geodesic.js?v=2',
    '/static/js/redox/gaia-athome.js?v=2', '/static/js/redox/minimap-compass.js?v=2',
  ]);
}

export function loadDesk(): void {
  loadWave([
    '/static/js/redox/ide-tri.js?v=2', '/static/js/redox/desks-eyes.js?v=2',
    '/static/js/redox/mesh-crosstalk-ide.js?v=2',
    '/static/js/redox/litho-data.js?v=1', '/static/js/redox/litho-table.js?v=1',
    '/static/js/redox/litho-rhythm.js?v=1', '/static/js/redox/litho-desk.js?v=2',
  ]);
}

export function loadGut(): void {
  loadWave([
    '/static/js/redox/vine-gossip-deck.js?v=2', '/static/js/redox/signal-atomic.js?v=2',
    '/static/js/redox/ectoderm-skin.js?v=2', '/static/js/redox/ectoderm-lightbox.js?v=2',
    '/static/js/redox/tube-renvois.js?v=2', '/static/js/redox/rain-surface.js?v=2',
    '/static/js/redox/guidestone-spectrum.js?v=2', '/static/js/redox/anderson-rebalance.js?v=2',
  ]);
}

export function loadBody(): void {
  loadWave([
    '/static/js/redox/mobile-anchor.js?v=2',
    '/static/js/redox/mic-petaltongue-chipmunk.js?v=2',
    '/static/js/redox/io-bus.js?v=2',
  ]);
}

export function loadWood(): void {
  const R = (n: string, v = 2) => `/static/js/redox/${n}.js?v=${v}`;
  loadWave([
    R('campfire-skin', 1), R('campfire-stories', 4), R('senses-shell'), R('desk-p-np', 1), R('nest-unify', 1),
    R('peace-trefoil'), R('selective-perm'), R('pi-windows'), R('aperture-pair'), R('aperture-shannon'),
    R('desk-book', 1), R('desk-knn'), R('kevin-desk'), R('kenshi-desk'), R('hud-head', 1),
    R('epitope-sort', 1), R('footprint-live'), R('gis-vcad'), R('hibiscus'), R('history-atlas'),
    R('layers-data', 1), R('nestgate-corona'), R('planet-water'), R('read-type', 1), R('reagent-mise'),
    R('reedit'), R('street-town'), R('tetra-knn', 1), R('tube-feet'), R('core-wheel'),
    R('bench-cicd', 1), R('cad-osint', 1),
  ]);
}

export function loadEmitted(): void {
  ensureScript('/static/js/redox/emitted/_all.js?v=4');
}

export function cutover(mode: string = 'meitou'): { ok: true; mode: string; totality: boolean } {
  const totality = mode === 'hard';
  document.documentElement.dataset.amalgam = mode;
  document.documentElement.dataset.totality = totality ? 'hard' : 'dual';
  return { ok: true, mode, totality };
}

export const bus = {
  register, get, mount, list, ensureScript, loadWave,
  loadEarth, loadDesk, loadGut, loadBody, loadWood, loadEmitted, cutover,
  matchResult, isSome, v: 10 as const,
};

export type GaiaAmalgam = typeof bus;
