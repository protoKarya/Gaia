/**
 * desks-eyes — LITHO desk eye mounts (rustScript algebra).
 * MEITOU catch-up. Protein twin: static/js/redox/emitted/desks-eyes.js
 */
import { Result, Ok, Err } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

type DeskErr = { kind: 'no_host' } | { kind: 'fetch' };

export async function load(): Promise<Result<Record<string, unknown>, DeskErr>> {
  try {
    const r = await fetch('/api/senses?vantage=local', { cache: 'no-store' });
    if (!r.ok) return Err({ kind: 'fetch' });
    return Ok(await r.json() as Record<string, unknown>);
  } catch {
    return Err({ kind: 'fetch' });
  }
}

export function mount(host: HTMLElement | null): Result<void, DeskErr> {
  if (!host) return Err({ kind: 'no_host' });
  host.dataset.petal = 'desks-eyes';
  void load().then((res) => {
    if (res.ok) host.dataset.loaded = '1';
  });
  return Ok(undefined);
}

const api = { mount, load, legacyGlobal: 'GaiaDesksEyes', v: 2 };
register('desks-eyes', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaDesksEyes) w.GaiaDesksEyes = api;
export { api as desksEyes };
