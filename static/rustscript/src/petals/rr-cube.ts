/** rr-cube — outer cube · inner peace mount algebra. Protein: rr-cube.js */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';
type E = { kind: 'no_host' };
export function mount(host: HTMLElement | null): Result<void, E> {
  if (!host) return Err({ kind: 'no_host' });
  host.dataset.geom = host.dataset.geom || 'outer-cube-inner-peace';
  host.dataset.petal = 'rr-cube';
  return Ok(undefined);
}
const api = { mount, legacyGlobal: 'GaiaRrCube', v: 2 };
register('rr-cube', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaRrCube) w.GaiaRrCube = api;
export { api as rrCube };
