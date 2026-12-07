/**
 * hud-widget — HUD widget panel system (RNA).
 * Protein: emitted/hud-widget.js
 */
// @ts-nocheck
import { register as registerPetal } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

let widgets = {};
  function register(id, render) { widgets[id] = render; }
  function renderAll() { for (let id in widgets) { try { widgets[id](); } catch(e) { console.warn("widget " + id + ":", e.message); } } }
  function count() { return Object.keys(widgets).length; }

function boot(): void {
  (() => setTimeout(renderAll, 1000))();
}

const api = {
  v: 2,
  rna: true,
  register: register,
  renderAll: renderAll,
  count: count,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "HudWidget",
};
registerPetal("hud-widget", api);
(window as unknown as Record<string, unknown>).HudWidget = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => boot());
else boot();
export { api as hudWidget };
