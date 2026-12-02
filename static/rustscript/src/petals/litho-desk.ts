/** litho-desk — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'litho-desk';
}
const api = { mount, legacyGlobal: 'GaiaLithoDesk', v: 2 };
register('litho-desk', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaLithoDesk']) w['GaiaLithoDesk'] = api;
export { api as lithoDesk };