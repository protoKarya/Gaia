/** atlas-geodesic — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'atlas-geodesic';
}
const api = { mount, legacyGlobal: 'GaiaAtlasGeodesic', v: 2 };
register('atlas-geodesic', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaAtlasGeodesic']) w['GaiaAtlasGeodesic'] = api;
export { api as atlasGeodesic };