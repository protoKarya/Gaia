/**
 * biomegate-footprint-bridge — FootPrint tip URLs for HUD senses.
 * Wave F: :8096 tip-only · no HEART /static fetches · no fat orrery.
 * Protein: static/js/redox/emitted/biomegate-footprint-bridge.js
 */
import { register } from "../amalgam-bus";

const HEART = "http://192.168.4.114:8096";
const WAN = "https://footprint.primals.eco/footprint/";

type BodyOrigin = {
  fpUrl?: () => string;
  realityUrl?: (name?: string) => string;
  orreryUrl?: () => string;
  celestialUrl?: () => string;
};

const w = window as unknown as { GaiaBodyOrigin?: BodyOrigin };
w.GaiaBodyOrigin = w.GaiaBodyOrigin || {};
const prev = w.GaiaBodyOrigin.fpUrl;

w.GaiaBodyOrigin.fpUrl = () => {
  try {
    return `${HEART}/footprint/`;
  } catch {
    return typeof prev === "function" ? prev() : WAN;
  }
};
w.GaiaBodyOrigin.realityUrl = (name?: string) =>
  `${HEART}/data/reality/${name || "globe-land.json"}`;
w.GaiaBodyOrigin.orreryUrl = () => `${HEART}/footprint/?view=orrery&keepView=1&cis=1`;
w.GaiaBodyOrigin.celestialUrl = () => `${HEART}/data/reality/solar-celestial-triad.json`;

document.documentElement.dataset.fpHeart = "biomegate";
document.documentElement.dataset.fpHost = HEART;
document.documentElement.dataset.fpLaw = "tip-only-8096";

function load(src: string): void {
  const bare = src.split("?")[0];
  if (document.querySelector(`script[src="${src}"],script[src^="${bare}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.defer = true;
  document.head.appendChild(s);
}

if (/senses|foot|globe|orrery|celestial/i.test(location.pathname + location.hash)) {
  load("/static/js/redox/emitted/orrery-orbits.js?v=jelly-f");
  load("/static/js/redox/emitted/footprint-relief.js?v=jelly-f");
}

const api = {
  v: 2,
  rna: true,
  heart: HEART,
  law: "LARVAL · FootPrint tip owns GIS · same-origin petals only",
  legacyGlobal: "GaiaBodyOrigin",
};

register("biomegate-footprint-bridge", api);
console.info("[biomegate-footprint-bridge] heart tip", `${HEART}/footprint/`);

export { HEART, WAN };
