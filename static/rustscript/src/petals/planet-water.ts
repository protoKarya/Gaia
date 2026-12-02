/** planet-water — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'planet-water';
}
const api = { mount, legacyGlobal: 'GaiaPlanetWater', v: 2 };
register('planet-water', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaPlanetWater']) w['GaiaPlanetWater'] = api;
export { api as planetWater };