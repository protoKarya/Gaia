/** street-town — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'street-town';
}
const api = { mount, legacyGlobal: 'GaiaStreet', v: 2 };
register('street-town', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaStreet']) w['GaiaStreet'] = api;
export { api as streetTown };