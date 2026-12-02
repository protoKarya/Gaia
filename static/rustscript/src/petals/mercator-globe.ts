/** mercator-globe — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'mercator-globe';
}
const api = { mount, legacyGlobal: 'GaiaMercGlobe', v: 2 };
register('mercator-globe', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaMercGlobe']) w['GaiaMercGlobe'] = api;
export { api as mercatorGlobe };