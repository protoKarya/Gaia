/**
 * rain-surface — thymus/rain drop surface algebra (rustScript).
 * MEITOU catch-up. Protein twin: static/js/redox/emitted/rain-surface.js
 */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

type RainErr = { kind: 'no_host' } | { kind: 'fetch' };

export async function poll(): Promise<Result<Record<string, unknown>, RainErr>> {
  try {
    const r = await fetch('/api/rain', { cache: 'no-store' });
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

export function mount(host: HTMLElement | null): Result<void, RainErr> {
  if (!host) return Err({ kind: 'no_host' });
  host.dataset.petal = 'rain-surface';
  void poll();
  return Ok(undefined);
}

const api = { mount, poll, legacyGlobal: 'GaiaRainSurface', v: 2 };
register('rain-surface', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaRainSurface) w.GaiaRainSurface = api;
export { api as rainSurface };
