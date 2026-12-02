/** core-wheel — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'core-wheel';
}
const api = { mount, legacyGlobal: 'GaiaCoreWheel', v: 2 };
register('core-wheel', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaCoreWheel']) w['GaiaCoreWheel'] = api;
export { api as coreWheel };