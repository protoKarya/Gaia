/** ectoderm-skin — GUT skin / 365 gallery algebra. Protein: ectoderm-skin.js */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';
type E = { kind: 'no_host' } | { kind: 'fetch' };
export async function ensureLoaded(): Promise<Result<Record<string, unknown>, E>> {
  try {
    const r = await fetch('/api/paintings', { cache: 'no-store' });
    if (!r.ok) return Err({ kind: 'fetch' });
    return Ok(await r.json() as Record<string, unknown>);
  } catch { return Err({ kind: 'fetch' }); }
}
export function mount(host: HTMLElement | null): Result<void, E> {
  if (!host) return Err({ kind: 'no_host' });
  host.dataset.petal = 'ectoderm-skin';
  void ensureLoaded();
  return Ok(undefined);
}
const api = { mount, ensureLoaded, legacyGlobal: 'GaiaEctodermSkin', v: 2 };
register('ectoderm-skin', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaEctodermSkin) w.GaiaEctodermSkin = api;
export { api as ectodermSkin };
