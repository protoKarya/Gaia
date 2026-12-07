/**
 * nestgate-hud-bridge — redox entry shim loading torus + ectoderm (RNA).
 * Protein: emitted/nestgate-hud-bridge.js · twin static/js/nestgate-hud-bridge.js
 */
import { Result, Ok } from "@protokarya/rustscript";
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const MODULES = [
  "/static/one.js",
  "/static/js/redox/bus.js",
  "/static/js/redox/hooks.js",
  "/static/js/redox/desk-io.js",
  "/static/js/redox/litho-edge.js",
  "/static/js/redox/nest-trail.js",
  "/static/js/redox/cross-fade.js",
  "/static/js/redox/text-mass.js",
  "/static/js/redox/round-term.js",
  "/static/js/redox/yggdrasil-tree.js",
  "/static/js/redox/emitted/layers-data.js",
  "/static/js/redox/emitted/pi-windows.js",
  "/static/js/redox/emitted/selective-perm.js",
  "/static/js/redox/styles.js",
  "/static/js/redox/url-anatomy.js",
  "/static/js/redox/neural-client.js",
  "/static/js/redox/cross-pole-svg.js",
  "/static/js/redox/neural-deck.js",
  "/static/js/redox/emitted/ectoderm-lightbox.js",
  "/static/js/redox/emitted/ectoderm-skin.js",
  "/static/js/redox/vantage-prism.js",
  "/static/js/redox/tube-board.js",
];

function meshV(): string {
  const w = window as unknown as { GAIA_MESH_V?: string | number };
  return String(w.GAIA_MESH_V || Date.now());
}

function loadSeq(idx: number, done: () => void): void {
  if (idx >= MODULES.length) {
    done();
    return;
  }
  const tip = MODULES[idx].split("/").pop()?.split("?")[0] || MODULES[idx];
  if (document.querySelector(`script[src*="${tip}"]`)) {
    loadSeq(idx + 1, done);
    return;
  }
  const s = document.createElement("script");
  s.src = `${MODULES[idx]}?v=${meshV()}`;
  s.async = false;
  s.onload = () => loadSeq(idx + 1, done);
  s.onerror = () => loadSeq(idx + 1, done);
  document.head.appendChild(s);
}

function finishBoot(): void {
  document.documentElement.dataset.stack = String(STACK_LAW);
  const w = window as unknown as {
    GaiaVantagePrism?: { mount: () => void };
    GaiaTubeBoard?: { mountAll: () => void; renderInto: (el: HTMLElement | null) => void };
    GaiaEctodermSkin?: { mount: (el: HTMLElement) => void };
    GaiaRedoxBus?: {
      state: unknown;
      setVantage: (m: string) => void;
      setKlein: (f: boolean) => void;
      stepPole: (d: number) => void;
      toggleHook: (k: string) => void;
      toggleCron: (r: string) => void;
      focusLayer: (id: string) => void;
    };
    GaiaHooks?: { pull: (k: string) => void };
  };
  if (w.GaiaVantagePrism) w.GaiaVantagePrism.mount();
  if (w.GaiaTubeBoard) w.GaiaTubeBoard.mountAll();
  const ectHost = document.getElementById("hud-ectoderm");
  if (ectHost && w.GaiaEctodermSkin) w.GaiaEctodermSkin.mount(ectHost);

  const Bus = w.GaiaRedoxBus;
  const api = {
    getState: () => (Bus ? Bus.state : {}),
    setVantage: (m: string) => Bus && Bus.setVantage(m),
    setKleinInversion: (f: boolean) => Bus && Bus.setKlein(f),
    stepCrossPole: (d: number) => Bus && Bus.stepPole(d),
    toggleHook: (k: string) => (w.GaiaHooks ? w.GaiaHooks.pull(k) : Bus && Bus.toggleHook(k)),
    toggleCronRing: (r: string) => Bus && Bus.toggleCron(r),
    focusLayer: (id: string) => Bus && Bus.focusLayer(id),
    mountInto: (el: HTMLElement | null) => w.GaiaTubeBoard && w.GaiaTubeBoard.renderInto(el),
    v: 3,
    rna: true,
    stack: STACK_LAW,
  };
  (window as unknown as Record<string, unknown>).GaiaNestGateBridge = api;
  window.dispatchEvent(new CustomEvent("gaia:bridge-ready"));
}

export function boot(): Result<void, never> {
  if ((window as unknown as { __gaiaRedoxBridgeLoading?: boolean }).__gaiaRedoxBridgeLoading) {
    return Ok(undefined);
  }
  (window as unknown as { __gaiaRedoxBridgeLoading: boolean }).__gaiaRedoxBridgeLoading = true;
  const go = () => loadSeq(0, finishBoot);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go);
  else go();
  return Ok(undefined);
}

const api = { boot, legacyGlobal: "GaiaNestGateBridgeRNA", v: 3, rna: true };
register("nestgate-hud-bridge", api);
boot();
export { api as nestgateHudBridge };
