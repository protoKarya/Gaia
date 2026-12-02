/**
 * mesh-crosstalk — spore/mesh crosstalk bus (rustScript algebra).
 * MEITOU catch-up. Protein twin: static/js/redox/mesh-crosstalk-ide.js
 */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

type MeshErr = { kind: 'no_host' } | { kind: 'fetch' };

export async function loadAll(): Promise<Result<Record<string, unknown>, MeshErr>> {
  try {
    const r = await fetch('/api/mesh/crosstalk', { cache: 'no-store' });
    if (!r.ok) {
      const s = await fetch('/api/senses', { cache: 'no-store' });
      if (!s.ok) return Err({ kind: 'fetch' });
      return Ok(await s.json() as Record<string, unknown>);
    }
    return Ok(await r.json() as Record<string, unknown>);
  } catch {
    return Err({ kind: 'fetch' });
  }
}

export function mount(host: HTMLElement | null): Result<void, MeshErr> {
  if (!host) return Err({ kind: 'no_host' });
  host.dataset.petal = 'mesh-crosstalk';
  void loadAll();
  return Ok(undefined);
}

const api = { mount, loadAll, legacyGlobal: 'GaiaMeshCrosstalk', v: 2 };
register('mesh-crosstalk', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaMeshCrosstalk) w.GaiaMeshCrosstalk = api;
export { api as meshCrosstalk };
