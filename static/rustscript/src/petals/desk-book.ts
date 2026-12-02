/** desk-book — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'desk-book';
}
const api = { mount, legacyGlobal: 'GaiaDeskBook', v: 2 };
register('desk-book', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaDeskBook']) w['GaiaDeskBook'] = api;
export { api as deskBook };