/** tetra-knn — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'tetra-knn';
}
const api = { mount, legacyGlobal: 'GaiaTetraKnn', v: 2 };
register('tetra-knn', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaTetraKnn']) w['GaiaTetraKnn'] = api;
export { api as tetraKnn };