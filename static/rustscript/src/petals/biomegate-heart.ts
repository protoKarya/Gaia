/** biomegate-heart — HUD AI backend = biomeGate HEART. Protein: biomegate-heart.js */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

type E = { kind: 'no_host' };
const HEART = 'http://192.168.4.114:11434';
const FLEET = 'http://127.0.0.1:11435';
const PREF = 'gaia-tissue-code:2026-12-05';

export function mount(host: HTMLElement | null): Result<void, E> {
  if (!host) return Err({ kind: 'no_host' });
  host.dataset.petal = 'biomegate-heart';
  host.dataset.hudAi = 'biomeGate';
  host.dataset.heart = HEART;
  host.dataset.fleet = FLEET;
  host.dataset.preferred = PREF;
  return Ok(undefined);
}

const api = {
  mount,
  legacyGlobal: 'GaiaBiomeHeart',
  v: 3,
  heart: HEART,
  fleet: FLEET,
  preferred: PREF,
  law: 'HUD AI backend = biomeGate HEART · fleet :11435 · GAIA@HOME o.69.0.96.O',
};
register('biomegate-heart', api);
const w = window as unknown as Record<string, unknown>;
w.GaiaBiomeHeart = api;
export { api as biomegateHeart };
