/** pi-senses — π globe senses algebra. Protein: pi-senses-globe.js */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';
type E = { kind: 'no_host' };
export function mount(host: HTMLElement | null): Result<void, E> {
  if (!host) return Err({ kind: 'no_host' });
  host.dataset.petal = 'pi-senses';
  return Ok(undefined);
}
const api = { mount, legacyGlobal: 'GaiaPiSenses', v: 2 };
register('pi-senses', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaPiSenses) w.GaiaPiSenses = api;
export { api as piSenses };
