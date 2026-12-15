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

/** Protein first — RNA petals emit here. Hand redox is crushed when twin exists. */
function P(n: string, v = 4): string {
  return `/static/js/redox/emitted/${n}.js?v=${v}`;
}

export function loadEarth(): void {
  loadWave([
    P('earth-amalgam'), P('membrane-earth'), P('pi-senses-globe'), P('mercator-globe'),
    P('hubble-nadir'), P('atlas-geodesic'), P('gaia-athome'), P('minimap-compass'),
  ]);
}

export function loadDesk(): void {
  loadWave([
    P('ide-tri'), P('desks-eyes'), P('mesh-crosstalk-ide'),
    P('litho-data', 1), P('litho-table', 1), P('litho-rhythm', 1), P('litho-desk'),
  ]);
}

export function loadGut(): void {
  loadWave([
    P('vine-gossip-deck'), P('signal-atomic'), P('ectoderm-skin'), P('ectoderm-lightbox'),
    P('tube-renvois'), P('rain-surface'), P('guidestone-spectrum'), P('anderson-rebalance'),
  ]);
}

export function loadBody(): void {
  loadWave([
    P('mobile-anchor'), P('mic-petaltongue-chipmunk'), P('io-bus'),
  ]);
}

export function loadWood(): void {
  loadWave([
    P('campfire-skin', 1), P('campfire-stories', 4), P('senses-shell'), P('desk-p-np', 1), P('nest-unify', 1),
    P('peace-trefoil'), P('selective-perm'), P('pi-windows'), P('aperture-pair'), P('aperture-shannon'),
    P('desk-book', 1), P('desk-knn'), P('kevin-desk'), P('kenshi-desk'), P('hud-head', 1),
    P('epitope-sort', 1), P('footprint-live', 4), P('earth-goggles', 1), P('surface-walk', 1), P('detroit-desk', 3),
    P('gis-vcad'), P('hibiscus'), P('history-atlas'),
    P('layers-data', 1), P('nestgate-corona'), P('planet-water'), P('read-type', 1), P('reagent-mise'),
    P('reedit', 4), P('street-town'), P('tetra-knn', 1), P('tube-feet'), P('core-wheel'),
    P('bench-cicd', 1), P('cad-osint', 1),
  ]);
}

/** The catalog is O(n). The HUD shell is the constant in hud-o1.ts. */
export function loadEmitted(): { ok: false; law: string } {
  return { ok: false, law: 'O(1) HUD · catalog _all.js is not the shell' };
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
