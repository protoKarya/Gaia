/** minimap — compass rose algebra. Protein: minimap-compass.js */
import { register } from '../amalgam-bus';
export function rose(): string[] {
  return ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
}
export function boot(): void {
  document.documentElement.dataset.minimap = '1';
}
const api = { rose, boot, legacyGlobal: 'GaiaMinimap', v: 2 };
register('minimap', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaMinimap) w.GaiaMinimap = api;
export { api as minimap };
