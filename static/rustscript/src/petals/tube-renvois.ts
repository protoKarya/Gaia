/** tube-renvois — GUT archive renvois algebra. Protein: tube-renvois.js */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';
type E = { kind: 'fetch' };
export async function load(): Promise<Result<Record<string, unknown>, E>> {
  try {
    const r = await fetch('/api/tube/renvois', { cache: 'no-store' });
    if (!r.ok) return Err({ kind: 'fetch' });
    return Ok(await r.json() as Record<string, unknown>);
  } catch { return Err({ kind: 'fetch' }); }
}
const api = { load, legacyGlobal: 'GaiaTubeRenvois', v: 2 };
register('tube-renvois', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaTubeRenvois) w.GaiaTubeRenvois = api;
export { api as tubeRenvois };
