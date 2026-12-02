/** kenshi-desk — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'kenshi-desk';
}
const api = { mount, legacyGlobal: 'GaiaKenshiDesk', v: 2 };
register('kenshi-desk', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaKenshiDesk']) w['GaiaKenshiDesk'] = api;
export { api as kenshiDesk };