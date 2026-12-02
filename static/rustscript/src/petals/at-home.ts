/** at-home — GAIA@HOME membrane mount algebra. Protein: gaia-athome.js */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';
type E = { kind: 'no_host' };
export function mount(host: HTMLElement | null): Result<void, E> {
  if (!host) return Err({ kind: 'no_host' });
  host.dataset.petal = 'at-home';
  return Ok(undefined);
}
const api = { mount, legacyGlobal: 'GaiaAtHome', v: 2 };
register('at-home', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaAtHome) w.GaiaAtHome = api;
export { api as atHome };
