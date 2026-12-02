/** hud-head — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'hud-head';
}
const api = { mount, legacyGlobal: 'GaiaHudHead', v: 2 };
register('hud-head', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaHudHead']) w['GaiaHudHead'] = api;
export { api as hudHead };