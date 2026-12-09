/**
 * io-bus — One HUD, many I/O (touch · scan · accel · mouse · key).
 * Wave 5 body / STEEL. Protein twin: static/js/redox/emitted/io-bus.js
 */
import { register } from '../amalgam-bus';

export type PtrKind = 'mouse' | 'touch' | 'key' | 'accel' | 'scan' | string;

export interface IoState {
  x: number;
  y: number;
  keys: Record<string, number>;
  a: number;
  b: number;
  g: number;
  cam: boolean;
  ptr: PtrKind;
}

const st: IoState = { x: 0.5, y: 0.5, keys: {}, a: 0, b: 0, g: 0, cam: false, ptr: 'mouse' };

export function emit(extra?: Record<string, unknown>): void {
  const r = document.documentElement;
  r.style.setProperty('--io-x', st.x.toFixed(3));
  r.style.setProperty('--io-y', st.y.toFixed(3));
  r.style.setProperty('--io-b', String(st.b));
  r.style.setProperty('--io-g', String(st.g));
  r.dataset.io = String(st.ptr);
  window.dispatchEvent(new CustomEvent('gaia-io', {
    detail: Object.assign({ x: st.x, y: st.y, a: st.a, b: st.b, g: st.g, ptr: st.ptr }, extra || {}),
  }));
}

export function fromPointer(ev: PointerEvent | TouchEvent | MouseEvent): void {
  const pe = ev as PointerEvent;
  const te = ev as TouchEvent;
  st.ptr = pe.pointerType || (te.touches ? 'touch' : 'mouse');
  const cx = 'clientX' in ev ? (ev as MouseEvent).clientX : (te.touches?.[0]?.clientX ?? 0);
  const cy = 'clientY' in ev ? (ev as MouseEvent).clientY : (te.touches?.[0]?.clientY ?? 0);
  st.x = cx / Math.max(1, innerWidth);
  st.y = cy / Math.max(1, innerHeight);
  emit();
}

export function fromAccel(alpha: number, beta: number, gamma: number): void {
  st.a = alpha; st.b = beta; st.g = gamma; st.ptr = 'accel';
  st.x = Math.max(0, Math.min(1, 0.5 + (gamma / 70)));
  st.y = Math.max(0, Math.min(1, 0.5 + ((beta - 35) / 80)));
  emit();
}

const api = { st, emit, fromPointer, fromAccel, legacyGlobal: 'GaiaIO', v: 2 };
register('io-bus', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaIO) w.GaiaIO = api;
export { api as ioBus };
