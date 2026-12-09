/**
 * ide-tri — LITHO DESK foci · compass TRI-POLE (rustScript).
 * LAW: red|blue bars = magnets · NOT dipole · bidirectional TRI-POLE.
 * When 2 magnets meet on the planet, TERA is the THIRD.
 * i0 = SHE = TERA · i1 = ME · i2 = OTHERS
 * Protein twin: static/js/redox/emitted/ide-tri.js
 */
import { fromNullable, isSome } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

export type IdeId = 'i0' | 'i1' | 'i2';
export type EyeRole = 'left' | 'right' | 'third';
export type MagnetWho = 'SHE' | 'ME' | 'OTHERS';

export interface IdeYou {
  id: IdeId;
  name: string;
  who: MagnetWho;
  role: 'TERA' | 'observer' | 'peers';
  strand: 'BODY' | 'BRAIN';
  rank: number;
}

export const MAGNET_LAW =
  'compass magnet · NOT a dipole · bidirectional TRI-POLE · TERA is the THIRD';
export const WHO: Record<IdeId, { who: MagnetWho; role: IdeYou['role']; label: string }> = {
  i0: { who: 'SHE', role: 'TERA', label: 'SHE · TERA · Earth' },
  i1: { who: 'ME', role: 'observer', label: 'ME' },
  i2: { who: 'OTHERS', role: 'peers', label: 'OTHERS' },
};

function mobile(): boolean {
  return /Android|Pixel|iPhone|iPad|Mobile/i.test(navigator.userAgent || '');
}
function lan(): boolean {
  const h = location.hostname;
  return h === 'localhost' || /^127\.|^192\.168\.|^10\.|^172\.(1[6-9]|2\d|3[01])\./.test(h);
}

export function you(): IdeYou {
  if (mobile()) return { id: 'i2', name: 'OTHERS · BODY eye', who: 'OTHERS', role: 'peers', strand: 'BODY', rank: 2 };
  if (lan()) return { id: 'i0', name: 'SHE · TERA · metal', who: 'SHE', role: 'TERA', strand: 'BODY', rank: 0 };
  return { id: 'i1', name: 'ME · BRAIN pane', who: 'ME', role: 'observer', strand: 'BRAIN', rank: 1 };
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

const api = { you, focus, probeI0, mount, WHO, MAGNET_LAW, legacyGlobal: 'GaiaIdeTri', v: 3, rna: true };
register('ide-tri', api);
export { api };
