/** footprint-live — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'footprint-live';
}
const api = { mount, legacyGlobal: 'GaiaFootLive', v: 2 };
register('footprint-live', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaFootLive']) w['GaiaFootLive'] = api;
export { api as footprintLive };