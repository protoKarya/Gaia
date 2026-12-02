/** ectoderm-lightbox — MEITOU ALL RNA catch-up. */
import { register } from '../amalgam-bus';
export function mount(host: HTMLElement | null): void {
  if (host) host.dataset.petal = 'ectoderm-lightbox';
}
const api = { mount, legacyGlobal: 'GaiaEctodermLightbox', v: 2 };
register('ectoderm-lightbox', api);
const w = window as unknown as Record<string, unknown>;
if (!w['GaiaEctodermLightbox']) w['GaiaEctodermLightbox'] = api;
export { api as ectodermLightbox };