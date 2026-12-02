/** hibiscus — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'hibiscus';
}
const api = { mount, legacyGlobal: 'GaiaHibiscus', v: 2 };
register('hibiscus', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaHibiscus']) w['GaiaHibiscus'] = api;
export { api as hibiscus };