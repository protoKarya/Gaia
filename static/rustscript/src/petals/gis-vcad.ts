/** gis-vcad — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'gis-vcad';
}
const api = { mount, legacyGlobal: 'GaiaVcad', v: 2 };
register('gis-vcad', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaVcad']) w['GaiaVcad'] = api;
export { api as gisVcad };