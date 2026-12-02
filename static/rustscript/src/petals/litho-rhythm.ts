/** litho-rhythm — LITHO rhythm algebra. Protein: litho-rhythm.js */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'litho-rhythm';
}
const api = { mount, legacyGlobal: 'GaiaLithoRhythm', v: 2 };
register('litho-rhythm', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaLithoRhythm) w.GaiaLithoRhythm = api;
export { api as lithoRhythm };
