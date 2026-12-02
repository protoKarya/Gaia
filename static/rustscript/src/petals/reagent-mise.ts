/** reagent-mise — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'reagent-mise';
}
const api = { mount, legacyGlobal: 'GaiaReagents', v: 2 };
register('reagent-mise', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaReagents']) w['GaiaReagents'] = api;
export { api as reagentMise };