/** biomegate-heart — biome heart mount algebra. Protein: biomegate-heart.js */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';
type E = { kind: 'no_host' };
export function mount(host: HTMLElement | null): Result<void, E> {
  if (!host) return Err({ kind: 'no_host' });
  host.dataset.petal = 'biomegate-heart';
  return Ok(undefined);
}
const api = { mount, legacyGlobal: 'GaiaBiomeHeart', v: 2 };
register('biomegate-heart', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaBiomeHeart) w.GaiaBiomeHeart = api;
export { api as biomegateHeart };
