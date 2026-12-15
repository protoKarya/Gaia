/**
 * hud-o1 — the HUD opens at a constant cost.
 * A face adds one protein. The catalog (_all.js) is not a face.
 * RNA: petals import this. It does not boot itself.
 */

/** Eight proteins. This list does not grow when an organ is added. */
export const HUD_SHELL = [
  "hud-desk-edge",
  "hud-body-origin",
  "hud-unified-front",
  "hud-dual-ide-inject",
  "pi-ide-compose",
  "hud-aperture-cross",
  "hud-unify-one",
  "hud-layer-cam",
] as const;

/**
 * One protein for the face that was asked for.
 * A spot that is not here is already covered by the shell.
 */
export const HUD_FACE: Readonly<Record<string, string>> = {
  vitruvian: "hud-vitruvian-live",
  vitruvius: "hud-vitruvian-live",
  live: "hud-vitruvian-live",
  eye: "hud-vitruvian-live",
  earth: "earth-goggles",
  ouroboros: "earth-goggles",
  globe: "earth-goggles",
  corona: "nestgate-corona",
  orrery: "nestgate-corona",
  detroit: "detroit-desk",
  tuebor: "surface-walk",
  walk: "surface-walk",
  university: "gaia-university",
  forehead: "gaia-university",
  flybrain: "flybrain-live",
  "self-fp": "self-footprint",
  body: "hud-nestgate-body",
  klein: "klein-fold-hud",
  mirror: "as-above-so-below",
  primals: "primals-dogfood",
  mesh: "willis-chorus",
  play: "numinous-play",
  skin: "ectoderm-skin",
  art: "ectoderm-skin",
  ectoderm: "ectoderm-skin",
  skunky: "reedit",
};

/** The one image. A nested /senses document is not a layer. */
export const ONE_IMAGE =
  "https://footprint.primals.eco/footprint/?view=globe&embed=1&keepView=1";

export function oneImageUrl(): string {
  return ONE_IMAGE;
}

export function protein(name: string): string {
  return `/static/js/redox/emitted/${name}.js?v=o1`;
}

export function faceProtein(spot: string): string | null {
  const name = HUD_FACE[(spot || "").toLowerCase()];
  return name ? protein(name) : null;
}

export type HudTier = "mobile" | "reduced" | "desk";

/** Read the tier. Query opt-in (`?tier=desk`, `fullChassis=1`) wins over the phone. */
export function detectTier(): HudTier {
  try {
    const q = new URLSearchParams(location.search || "");
    const force = (q.get("tier") || q.get("sensesTier") || "").toLowerCase();
    if (force === "mobile" || force === "reduced" || force === "desk") return force;
    if (q.get("fullChassis") === "1") return "desk";
  } catch {
    /* ignore */
  }
  const ua = navigator.userAgent || "";
  const mobile =
    /Android|iPhone|iPad|iPod|Mobile|webOS|BlackBerry|Opera Mini|IEMobile/i.test(ua) ||
    (typeof navigator.maxTouchPoints === "number" && navigator.maxTouchPoints > 1 && screen.width < 900);
  if (mobile) return "mobile";
  const save = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } })
    .connection;
  if (save?.saveData || /2g/i.test(String(save?.effectiveType || ""))) return "reduced";
  return "desk";
}

/**
 * One decision for the whole page. The first caller publishes it.
 * Later boots, including senses-boot, read that value and do not choose again.
 */
export function holdTier(): HudTier {
  const el = document.documentElement;
  const held = el.dataset.sensesTier;
  if (held === "mobile" || held === "reduced" || held === "desk") return held;
  const tier = detectTier();
  el.dataset.sensesTier = tier;
  return tier;
}
