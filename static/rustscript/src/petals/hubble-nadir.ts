/** hubble-nadir — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'hubble-nadir';
}
const api = { mount, legacyGlobal: 'GaiaHubbleNadir', v: 2 };
register('hubble-nadir', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaHubbleNadir']) w['GaiaHubbleNadir'] = api;
export { api as hubbleNadir };