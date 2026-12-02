/** desk-knn — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'desk-knn';
}
const api = { mount, legacyGlobal: 'GaiaDeskKnn', v: 2 };
register('desk-knn', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaDeskKnn']) w['GaiaDeskKnn'] = api;
export { api as deskKnn };