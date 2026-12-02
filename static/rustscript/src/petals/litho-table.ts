/** litho-table — LITHO table algebra. Protein: litho-table.js */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'litho-table';
}
const api = { mount, legacyGlobal: 'GaiaLithoTable', v: 2 };
register('litho-table', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaLithoTable) w.GaiaLithoTable = api;
export { api as lithoTable };
