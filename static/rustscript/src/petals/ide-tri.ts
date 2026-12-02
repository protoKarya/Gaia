/**
 * ide-tri — LITHO DESK foci i⁰ metal · i¹ pane · i² eye (rustScript).
 * Protein twin: static/js/redox/ide-tri.js
 */
import { fromNullable, isSome } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

export type IdeId = 'i0' | 'i1' | 'i2';
export type EyeRole = 'left' | 'right' | 'third';

export interface IdeYou {
  id: IdeId;
  name: string;
  strand: 'BODY' | 'BRAIN';
  rank: number;
}

function mobile(): boolean {
  return /Android|Pixel|iPhone|iPad|Mobile/i.test(navigator.userAgent || '');
}
function lan(): boolean {
  const h = location.hostname;
  return h === 'localhost' || /^127\.|^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(h);
}

export function you(): IdeYou {
  if (mobile()) return { id: 'i2', name: 'BODY eye', strand: 'BODY', rank: 2 };
  if (lan()) return { id: 'i0', name: 'BODY metal', strand: 'BODY', rank: 0 };
  return { id: 'i1', name: 'BRAIN pane', strand: 'BRAIN', rank: 1 };
}

export async function probeI0(): Promise<boolean> {
  try {
    const c = new AbortController();
    setTimeout(() => c.abort(), 280);
    await fetch('http://127.0.0.1:3142/', { mode: 'no-cors', signal: c.signal, cache: 'no-store' });
    return true;
  } catch {
    return false;
  }
}

export function focus(id: IdeId): void {
  const eye: EyeRole = id === 'i0' ? 'right' : id === 'i2' ? 'left' : 'third';
  const Core = (window as unknown as { GaiaChiasmCore?: { setRole: (e: string) => void } }).GaiaChiasmCore;
  if (Core) Core.setRole(eye);
  const Bus = (window as unknown as { GaiaRedoxBus?: { setVantage: (v: string) => void } }).GaiaRedoxBus;
  if (Bus) Bus.setVantage(id === 'i0' ? 'in' : id === 'i2' ? 'out' : 'local');
  document.documentElement.dataset.ide = id;
  document.documentElement.dataset.litho = 'desk';
  try {
    const bc = new BroadcastChannel('gaia-ide-focus');
    bc.postMessage({ ide: id, eye, litho: true, ts: Date.now() });
  } catch { /* ignore */ }
}

/** Protein twin owns full paint/mount DOM; RNA owns focus algebra. */
export function mount(host: HTMLElement | null): void {
  const live = fromNullable(
    (window as unknown as { GaiaIdeTri?: { mount?: (h: HTMLElement) => void } }).GaiaIdeTri ?? null,
  );
  if (isSome(live) && live.value.mount && host) {
    // Prefer already-loaded protein if present (dual-serve)
    if ((live.value as { v?: number }).v) return;
  }
  void host;
}

const api = { you, focus, probeI0, mount, legacyGlobal: 'GaiaIdeTri', v: 2 };
register('ide-tri', api);
export { api };
