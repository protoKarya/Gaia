/** history-atlas — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'history-atlas';
}
const api = { mount, legacyGlobal: 'GaiaHistory', v: 2 };
register('history-atlas', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaHistory']) w['GaiaHistory'] = api;
export { api as historyAtlas };