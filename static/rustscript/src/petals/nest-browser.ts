/**
 * nest-browser — alias → sovereign-browse (RNA).
 * Protein: emitted/nest-browser.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

function boot(): void {
  const w = window as unknown as { __gaiaNestBrowseAlias?: number };
  if (w.__gaiaNestBrowseAlias) return;
  w.__gaiaNestBrowseAlias = 1;
  const s = document.createElement("script");
  s.src = "/static/js/redox/emitted/sovereign-browse.js?v=3";
  s.async = true;
  document.head.appendChild(s);
}

const api = {
  v: 2,
  rna: true,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "__gaiaNestBrowseAlias",
};
register("nest-browser", api);
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as nestBrowser };
