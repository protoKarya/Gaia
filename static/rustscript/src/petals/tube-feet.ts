/** tube-feet — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'tube-feet';
}
const api = { mount, legacyGlobal: 'GaiaTubeFeet', v: 2 };
register('tube-feet', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaTubeFeet']) w['GaiaTubeFeet'] = api;
export { api as tubeFeet };