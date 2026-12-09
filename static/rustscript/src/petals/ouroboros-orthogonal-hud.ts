/**
 * ouroboros-orthogonal-hud — Modular Loader Shim (RNA).
 * Protein: emitted/ouroboros-orthogonal-hud.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

function boot(): void {
  const w = window as unknown as { __gaiaOuroLoading?: boolean; GAIA_MESH_V?: number | string };
  if (w.__gaiaOuroLoading) return;
  w.__gaiaOuroLoading = true;
  const v = w.GAIA_MESH_V || Date.now();
  const files = [
    `/static/js/redox/emitted/ouroboros-data-math.js?v=${v}`,
    `/static/js/redox/emitted/ouroboros-styles.js?v=${v}`,
    `/static/js/redox/emitted/ouroboros-render.js?v=${v}`,
    `/static/js/redox/emitted/ouroboros-core.js?v=${v}`,
    `/static/js/redox/emitted/ouroboros-earth-sky-zoom.js?v=${v}`,
  ];
  const next = (i: number): void => {
    if (i >= files.length) return;
    const s = document.createElement("script");
    s.src = files[i];
    s.async = false;
    s.onload = () => next(i + 1);
    document.head.appendChild(s);
  };
  next(0);
}

const api = {
  v: 2,
  rna: true,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "__gaiaOuroLoading",
};
register("ouroboros-orthogonal-hud", api);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as ouroborosOrthogonalHud };
