/** aperture-pair — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'aperture-pair';
}
const api = { mount, legacyGlobal: 'GaiaAperturePair', v: 2 };
register('aperture-pair', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaAperturePair']) w['GaiaAperturePair'] = api;
export { api as aperturePair };