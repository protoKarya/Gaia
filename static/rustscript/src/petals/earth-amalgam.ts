/**
 * earth-amalgam — One Earth pin merge (rustScript core).
 * Full drag/boot protein twin: static/js/redox/emitted/earth-amalgam.js
 */
import { Option, Some, None, fromNullable, isSome } from '@protokarya/rustscript';
import { register } from '../amalgam-bus';

export interface GisPin {
  id: string;
  lat: number;
  lon: number;
  col: string;
  href?: string;
}

type OuroBase = {
  state?: {
    gisPins?: GisPin[];
    earth?: unknown;
    mercCenterLon?: number;
    outerLon?: number;
    mercCenterY?: number;
    ribLock?: number;
    skyBodies?: GisPin[];
  };
  projectGlobe?: (lat: number, lon: number, cx: number, cy: number, R: number) => { x: number; y: number } | null;
};

export function pin(id: string, lat: number, lon: number, col = '#4ade80', href?: string): GisPin {
  return { id, lat, lon, col, href };
}

function ouro(): Option<OuroBase> {
  return fromNullable((window as unknown as { __GaiaOuroBase?: OuroBase }).__GaiaOuroBase ?? null);
}

export function merge(list: GisPin[]): void {
  const B = ouro();
  if (!isSome(B) || !B.value.state) return;
  const have = new Map<string, 1>();
  const out: GisPin[] = [];
  const src = (B.value.state.gisPins || []).concat(list || []);
  for (const p of src) {
    if (!p || typeof p.lat !== 'number' || typeof p.lon !== 'number') continue;
    const k = `${p.id || ''}:${p.lat.toFixed(2)},${p.lon.toFixed(2)}`;
    if (have.has(k)) continue;
    have.set(k, 1);
    out.push(p);
  }
  B.value.state.gisPins = out;
}

export function size(): void {
  const dpr = Math.min(window.devicePixelRatio || 1, document.documentElement.dataset.die === 'hot' ? 1 : 2);
  const circ = document.getElementById('ob-circle-cv') as HTMLCanvasElement | null;
  if (circ) {
    const box = circ.clientWidth || circ.parentElement?.clientWidth || 0;
    const side = Math.round((box > 40 ? box : Math.min(640, window.innerHeight * 0.78)) * dpr);
    if (circ.width !== side) { circ.width = side; circ.height = side; }
  }
  const cv = document.getElementById('ob-merc-cv') as HTMLCanvasElement | null;
  if (cv) {
    const box = document.getElementById('sn-merc-host') || cv.parentElement;
    const cw = cv.clientWidth || box?.clientWidth || 520;
    const w = Math.max(320, Math.round(cw * dpr));
    const h = Math.max(160, Math.round(w / 2));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
  }
}

const api = { pin, merge, size, legacyGlobal: 'GaiaEarthAmalgam', v: 2 };
register('earth-amalgam', api);
export { api };
