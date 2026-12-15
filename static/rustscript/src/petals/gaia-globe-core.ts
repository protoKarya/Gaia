/**
 * gaia-globe-core — thin globe chassis. FootPrint owns the paint.
 * Protein: emitted/gaia-globe-core.js
 * Legacy chassis only with ?legacyChassis=1.
 */
import { register } from "../amalgam-bus";

function load(src: string, id: string): void {
  if (document.getElementById(id)) return;
  const bare = src.split("?")[0];
  if (document.querySelector(`script[src="${bare}"],script[src^="${bare}?"]`)) return;
  const s = document.createElement("script");
  s.id = id;
  s.src = src;
  s.async = true;
  document.head.appendChild(s);
}

const q = location.search || "";
const wantLegacy =
  /[?&]legacyChassis=1\b/.test(q) ||
  document.documentElement.getAttribute("data-legacy-chassis") === "1" ||
  !!document.querySelector("[data-legacy-chassis],#gaia-globe-canvas,[data-hud-chassis=full]");

type GlobeWin = Window & {
  G?: Record<string, unknown>;
  GaiaPtHost?: unknown;
  GAIA_GLOBE_CORE?: unknown;
  GaiaGlobeCore?: unknown;
};
const w = window as GlobeWin;
w.G = w.G || {
  PI: Math.PI,
  TAU: Math.PI * 2,
  DEG: Math.PI / 180,
  cx: 0,
  cy: 0,
  R: 0,
  W: 0,
  H: 0,
  drawModules: [],
  chassis: "thin-2026-12-09",
  gisOwner: "footprint-tip",
};

if (!w.GaiaPtHost) load("/static/js/redox/emitted/gaia-pt-host.js", "gaia-pt-host-js");
load("/static/js/redox/emitted/globe-lithosphere.js?v=jelly-d", "globe-lithosphere-js");
if (wantLegacy) load("/static/js/gaia-globe-core.legacy.js?v=fossil", "gaia-globe-core-legacy");

const api = {
  thin: true,
  legacy: wantLegacy,
  gis: "https://footprint.primals.eco/footprint/?view=globe",
  legacyGlobal: "GAIA_GLOBE_CORE",
  v: 2,
};
w.GAIA_GLOBE_CORE = api;
w.GaiaGlobeCore = api;
register("gaia-globe-core", api);
