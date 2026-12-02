/** reedit — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'reedit';
}
const api = { mount, legacyGlobal: 'GaiaReedit', v: 2 };
register('reedit', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaReedit']) w['GaiaReedit'] = api;
export { api as reedit };