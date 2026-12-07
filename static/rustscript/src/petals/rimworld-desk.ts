/** rimworld-desk — colony chrome → ONE NUCLEUS HUD teacher. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) {
    host.dataset.petal = 'rimworld-desk';
    host.dataset.game = 'RimWorld';
    host.dataset.appid = '294100';
  }
}
const api = {
  mount,
  legacyGlobal: 'GaiaRimworldDesk',
  v: 1,
  appid: '294100',
  law: 'RimWorld chrome → Gaia membrane · pawns=primals · alerts=WARNs',
};
register('rimworld-desk', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaRimworldDesk']) w['GaiaRimworldDesk'] = api;
export { api as rimworldDesk };
