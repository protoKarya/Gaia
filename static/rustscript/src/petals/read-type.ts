/** read-type — read/type mode algebra. Protein: read-type.js */
import { register } from '../amalgam-bus';
export type ReadMode = 'read' | 'type' | 'listen';
export function setMode(mode: ReadMode): void {
  document.documentElement.dataset.read = mode;
}
const api = { setMode, legacyGlobal: 'GaiaReadType', v: 2 };
register('read-type', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaReadType) w.GaiaReadType = api;
export { api as readType };
