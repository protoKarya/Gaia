/** cad-osint — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'cad-osint';
}
const api = { mount, legacyGlobal: 'GaiaCadOsint', v: 2 };
register('cad-osint', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaCadOsint']) w['GaiaCadOsint'] = api;
export { api as cadOsint };