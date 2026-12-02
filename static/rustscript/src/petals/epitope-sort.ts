/** epitope-sort — lossy oral→written sort algebra. Protein: epitope-sort.js */
import { register } from '../amalgam-bus';
export type SortLane = 'oral' | 'written' | 'lossy';
export function laneOf(href: string): SortLane {
  if (/water|nestgate|maze/i.test(href)) return 'oral';
  if (/wiki|anderson|alexandria|detroit|spore/i.test(href)) return 'written';
  return 'lossy';
}
const api = { laneOf, legacyGlobal: 'GaiaEpitope', v: 2 };
register('epitope-sort', api);
const w = window as unknown as Record<string, unknown>;
if (!w.GaiaEpitope) w.GaiaEpitope = api;
export { api as epitopeSort };
