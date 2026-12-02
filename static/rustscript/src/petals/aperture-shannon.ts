/** aperture-shannon — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'aperture-shannon';
}
const api = { mount, legacyGlobal: 'GaiaAperture', v: 2 };
register('aperture-shannon', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaAperture']) w['GaiaAperture'] = api;
export { api as apertureShannon };