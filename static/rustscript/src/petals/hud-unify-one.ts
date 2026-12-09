/**
 * hud-unify-one — ALL HUD views → one Steam Frame IMAGE (RNA).
 * FootPrint + Earth + feel + mold sphere · same ORIGIN · same L/= · same ! hinge.
 * Protein: emitted/hud-unify-one.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

const LAW = "UNIFY ONE · Earth ⟂ FootPrint ⟂ feel ⟂ NUCLEUS · one IMAGE · fill the rest";
const state = { view: "all", focusArm: false };

function ensureCss(): void {
  const old = document.getElementById("hud-unify-one-css");
  if (old) old.remove();
  const s = document.createElement("style");
  s.id = "hud-unify-one-css";
  s.textContent = [
    "#hud-aperture-cross .ap-image{overflow:hidden}",
    "#hud-aperture-cross .ap-unify{position:absolute;inset:0;z-index:1;pointer-events:auto}",
    "#hud-aperture-cross .ap-unify .ap-fp{position:absolute;inset:-8%;z-index:1;border:0;width:116%;height:116%;background:#000;transform-origin:50% 50%}",
    "#hud-aperture-cross .ap-unify #pi-viz.in-aperture{position:absolute;inset:0;z-index:2;clip-path:none!important;width:100%!important;height:100%!important;left:0!important;right:0!important;top:0!important;bottom:0!important;opacity:.72;mix-blend-mode:screen;display:block!important;pointer-events:auto;background:transparent}",
    "#hud-aperture-cross .ap-unify #pi-viz.in-aperture .pi-lab{top:8px;left:8px;z-index:5}",
    "#hud-aperture-cross .ap-unify #pi-viz.in-aperture iframe{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent}",
    "#hud-aperture-cross .ap-unify #pi-feel.in-aperture{position:absolute;z-index:3;clip-path:none!important;left:auto!important;top:auto!important;right:3%;bottom:3%;width:min(42%,320px);height:min(48%,280px);border-radius:16px 6px 16px 6px;overflow:hidden;opacity:.92;mix-blend-mode:normal;display:block!important;box-shadow:0 0 0 1px rgba(134,239,172,.5),0 10px 32px rgba(0,0,0,.6);pointer-events:auto}",
    "#hud-aperture-cross .ap-unify #pi-feel.in-aperture .pi-lab{top:6px;right:6px;left:auto;z-index:5}",
    "#hud-aperture-cross .ap-unify #pi-feel.in-aperture iframe{position:absolute;inset:0;width:100%;height:100%;border:0}",
    '#hud-aperture-cross[data-unify="earth"] .ap-unify .ap-fp{opacity:.08}',
    '#hud-aperture-cross[data-unify="earth"] .ap-unify #pi-viz.in-aperture{opacity:1;mix-blend-mode:normal}',
    '#hud-aperture-cross[data-unify="earth"] .ap-unify #pi-feel.in-aperture{opacity:.18;pointer-events:none}',
    '#hud-aperture-cross[data-unify="fp"] .ap-unify #pi-viz.in-aperture{opacity:.1;pointer-events:none}',
    '#hud-aperture-cross[data-unify="fp"] .ap-unify #pi-feel.in-aperture{opacity:.12;pointer-events:none}',
    '#hud-aperture-cross[data-unify="fp"] .ap-unify .ap-fp{opacity:1;inset:-4%;width:108%;height:108%}',
    '#hud-aperture-cross[data-unify="feel"] .ap-unify .ap-fp{opacity:.18}',
    '#hud-aperture-cross[data-unify="feel"] .ap-unify #pi-viz.in-aperture{opacity:.12;pointer-events:none}',
    '#hud-aperture-cross[data-unify="feel"] .ap-unify #pi-feel.in-aperture{inset:5%!important;width:auto!important;height:auto!important;right:5%!important;bottom:5%!important;left:5%!important;top:5%!important;opacity:1}',
    '#hud-aperture-cross[data-unify="steam"] .ap-unify .ap-fp{opacity:.25}',
    '#hud-aperture-cross[data-unify="steam"] .ap-unify #pi-viz.in-aperture{opacity:.2;pointer-events:none}',
    '#hud-aperture-cross[data-unify="steam"] .ap-unify #pi-feel.in-aperture{opacity:.15;pointer-events:none}',
    '#hud-aperture-cross[data-unify="neural"] .ap-unify .ap-fp{opacity:.12}',
    '#hud-aperture-cross[data-unify="neural"] .ap-unify #pi-viz.in-aperture{opacity:.08;pointer-events:none}',
    '#hud-aperture-cross[data-unify="neural"] .ap-unify #pi-feel.in-aperture{opacity:.08;pointer-events:none}',
    '#hud-aperture-cross[data-unify="body"] .ap-unify .ap-fp{opacity:.1}',
    '#hud-aperture-cross[data-unify="body"] .ap-unify #pi-viz.in-aperture{opacity:.08;pointer-events:none}',
    '#hud-aperture-cross[data-unify="body"] .ap-unify #pi-feel.in-aperture{opacity:.08;pointer-events:none}',
    "#hud-aperture-cross .ap-unify #pi-neural.in-aperture{position:absolute;inset:4%;z-index:6;overflow:auto;display:none;pointer-events:auto;border-radius:12px}",
    '#hud-aperture-cross[data-unify="neural"] .ap-unify #pi-neural.in-aperture{display:block!important}',
    "#hud-aperture-cross .ap-hit{pointer-events:none!important}",
    "#hud-aperture-cross.focus-arm .ap-hit{pointer-events:auto!important;cursor:crosshair;background:rgba(253,224,71,.04)}",
    "#hud-aperture-cross .ap-unify-btns{display:flex;flex-wrap:wrap;gap:4px;width:100%;margin-top:2px}",
    "#hud-aperture-cross .ap-unify-btns button{border:1px solid #334155;background:transparent;color:#94a3b8;border-radius:999px;padding:2px 8px;font:inherit;cursor:pointer}",
    "#hud-aperture-cross .ap-unify-btns button.on{color:#fde047;border-color:#fde047}",
    '#hud-aperture-cross .ap-unify-btns button[data-unify="arm"].on{color:#f97316;border-color:#f97316}',
    'html[data-unify-one="1"] #pi-compose.mode-rgb #pi-viz.in-aperture,html[data-unify-one="1"] #pi-compose.mode-rgb #pi-feel.in-aperture{display:block!important;visibility:visible!important}',
    'html[data-unify-one="1"] #pi-compose.mode-rgb .pi-seam,html[data-unify-one="1"] #pi-compose.mode-rgb #pi-null-sphere{display:none!important}',
    'html[data-unify-one="1"] #hud-rgb-host.aperture-mode{min-height:0;flex:1}',
    "#gaia-unify-hold{position:fixed;left:-9999px;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none}",
  ].join("");
  document.head.appendChild(s);
}

export function setView(root: HTMLElement | null, v: string | null): void {
  if (v === "arm") {
    state.focusArm = !state.focusArm;
    if (root) {
      root.classList.toggle("focus-arm", state.focusArm);
      root.querySelectorAll('.ap-unify-btns [data-unify="arm"]').forEach((b) => {
        (b as HTMLElement).classList.toggle("on", state.focusArm);
        (b as HTMLElement).textContent = state.focusArm ? "FOCUS ARM · on" : "FOCUS ARM";
      });
    }
    return;
  }
  state.view = v || "all";
  if (root) {
    root.setAttribute("data-unify", state.view);
    root.querySelectorAll(".ap-unify-btns [data-unify]").forEach((b) => {
      if ((b as HTMLElement).getAttribute("data-unify") === "arm") return;
      (b as HTMLElement).classList.toggle("on", (b as HTMLElement).getAttribute("data-unify") === state.view);
    });
  }
  document.documentElement.dataset.unifyView = state.view;
  try {
    window.dispatchEvent(new CustomEvent("gaia-unify-one", { detail: { view: state.view, law: LAW, at: Date.now() } }));
  } catch {
    /* ignore */
  }
}

function ensureChrome(box: HTMLElement): void {
  const chrome = box.querySelector(".ap-chrome");
  if (!chrome) return;
  let row = chrome.querySelector(".ap-unify-btns") as HTMLElement | null;
  if (!row) {
    row = document.createElement("div");
    row.className = "ap-unify-btns";
    row.setAttribute("aria-label", "unify ALL HUD views into one IMAGE");
    row.innerHTML =
      '<button type="button" data-unify="all" class="on" title="Earth + FootPrint + feel = ONE">ONE · ALL</button>' +
      '<button type="button" data-unify="earth" title="Earth / ouroboros / orthogonal">EARTH</button>' +
      '<button type="button" data-unify="fp" title="FootPrint GIS fill">FootPrint</button>' +
      '<button type="button" data-unify="feel" title="chipmunk membrane feel">FEEL</button>' +
      '<button type="button" data-unify="steam" title="local Steam library · funky relaunch">STEAM</button>' +
      '<button type="button" data-unify="neural" title="FULL Neural API + biomeOS NUCLEUS">NUCLEUS</button>' +
      '<button type="button" data-unify="colony" title="RimWorld colony chrome → HUD teacher">COLONY</button>' +
      '<button type="button" data-unify="body" title="BODY crosswire · IN nestgate.io · OUT primals.eco">BODY</button>' +
      '<button type="button" data-unify="arm" title="arm focus drag over views">FOCUS ARM</button>';
    const law = chrome.querySelector(".law");
    if (law && law.nextSibling) chrome.insertBefore(row, law.nextSibling);
    else chrome.insertBefore(row, chrome.firstChild);
    row.addEventListener("click", (ev) => {
      const t = (ev.target as HTMLElement).closest("[data-unify]") as HTMLElement | null;
      if (!t) return;
      setView(box, t.getAttribute("data-unify"));
    });
  }
  const b = chrome.querySelector("b");
  if (b && b.textContent && b.textContent.indexOf("UNIFY") < 0 && b.textContent.indexOf("DECLARE") >= 0) {
    b.textContent = "UNIFY ONE";
  }
}

function rehome(el: HTMLElement | null, into: HTMLElement | null): HTMLElement | null {
  if (!el || !into) return null;
  el.classList.add("in-aperture");
  if (el.parentNode !== into) into.appendChild(el);
  return el;
}

function ensureLayer(id: string, into: HTMLElement, html?: string): HTMLElement | null {
  let el = document.getElementById(id);
  if (!el) {
    const hold = document.getElementById("gaia-unify-hold");
    el = hold?.querySelector("#" + id) || null;
  }
  if (!el && html) {
    const wrap = document.createElement("div");
    wrap.innerHTML = html;
    el = wrap.firstElementChild as HTMLElement | null;
  }
  return rehome(el, into);
}

export function mountIntoAperture(box?: HTMLElement | null): HTMLElement | null {
  if (!box) box = document.getElementById("hud-aperture-cross");
  if (!box) return null;
  ensureCss();
  document.documentElement.dataset.unifyOne = "1";

  const image = box.querySelector("#ap-image") as HTMLElement | null;
  if (!image) return null;

  let unify = image.querySelector(".ap-unify") as HTMLElement | null;
  if (!unify) {
    unify = document.createElement("div");
    unify.className = "ap-unify";
    unify.setAttribute("data-law", LAW);
    image.insertBefore(unify, image.firstChild);
  }

  let fp =
    (image.querySelector("#ap-fp-frame") as HTMLIFrameElement | null) ||
    (document.getElementById("ap-fp-frame") as HTMLIFrameElement | null) ||
    (unify.querySelector(".ap-fp") as HTMLIFrameElement | null);
  if (fp) {
    fp.classList.add("ap-fp");
    if (fp.parentNode !== unify) unify.appendChild(fp);
    try {
      const Body = (window as unknown as { GaiaBodyOrigin?: { fpUrl?: () => string } }).GaiaBodyOrigin;
      const fpBase = Body?.fpUrl?.() || "http://192.168.4.248:3002/";
      const u = new URL(fp.src || fpBase, location.href);
      if (u.port === "3002" || /3002|footprint/i.test(u.href)) {
        u.searchParams.set("pane", "1");
        u.searchParams.set("suppressGuide", "1");
        u.searchParams.set("trueLocal", "1");
        u.searchParams.set("agent", "1");
        u.searchParams.set("embed", "1");
        u.searchParams.set("_unify", "2");
        if (fp.src !== u.toString() && !fp.dataset.unifySrc) {
          fp.dataset.unifySrc = "1";
          fp.src = u.toString();
        }
      }
    } catch {
      /* ignore */
    }
  } else {
    const ifr = document.createElement("iframe");
    ifr.id = "ap-fp-frame";
    ifr.className = "ap-fp";
    ifr.title = "FootPrint IMAGE";
    ifr.allow = "fullscreen";
    const Body = (window as unknown as { GaiaBodyOrigin?: { fpEmbed?: (o?: Record<string, string>) => string } }).GaiaBodyOrigin;
    ifr.src = Body?.fpEmbed
      ? Body.fpEmbed({ _unify: "2" })
      : "http://192.168.4.248:3002/?eye=center&pane=1&suppressGuide=1&trueLocal=1&agent=1&embed=1&_unify=2";
    unify.appendChild(ifr);
  }

  const viz = ensureLayer(
    "pi-viz",
    unify,
    '<section id="pi-viz" class="pi-layer in-aperture" aria-label="Earth viz">' +
      '<div class="pi-lab">EARTH · VIZ · IN IMAGE</div>' +
      '<iframe title="π visualization" src="/senses#ouroboros" allow="autoplay"></iframe></section>',
  );
  if (viz) {
    const vLab = viz.querySelector(".pi-lab");
    if (vLab) vLab.textContent = "EARTH · ORTHOGONAL · IN IMAGE";
    const vif = viz.querySelector("iframe") as HTMLIFrameElement | null;
    if (vif && !vif.src) vif.src = "/senses#ouroboros";
  }

  const feel = ensureLayer(
    "pi-feel",
    unify,
    '<section id="pi-feel" class="pi-layer in-aperture" aria-label="feel membrane">' +
      '<div class="pi-lab">FEEL · MEMBRANE · IN IMAGE</div>' +
      '<iframe title="π feel" src="/static/chipmunk-face.htm?in=pi-ide" allow="autoplay; microphone"></iframe></section>',
  );
  if (feel) {
    const fLab = feel.querySelector(".pi-lab");
    if (fLab) fLab.textContent = "FEEL · CHIPMUNK · IN IMAGE";
  }

  ensureChrome(box);
  setView(box, state.view);
  box.classList.toggle("focus-arm", state.focusArm);

  const w = window as unknown as {
    GaiaSteamLocal?: { mountIntoAperture?: (b: HTMLElement) => void };
    GaiaNeuralBiomeos?: { mountIntoAperture?: () => void };
    GaiaRimColony?: { mountIntoAperture?: (b: HTMLElement) => void };
    GaiaNestBody?: { mountIntoAperture?: (b: HTMLElement) => void };
    GaiaCrossWire?: { mount?: (b: HTMLElement) => void };
  };
  try {
    w.GaiaSteamLocal?.mountIntoAperture?.(box);
  } catch {
    /* ignore */
  }
  try {
    w.GaiaNeuralBiomeos?.mountIntoAperture?.();
  } catch {
    /* ignore */
  }
  try {
    w.GaiaRimColony?.mountIntoAperture?.(box);
  } catch {
    /* ignore */
  }
  try {
    w.GaiaNestBody?.mountIntoAperture?.(box);
  } catch {
    /* ignore */
  }
  try {
    w.GaiaCrossWire?.mount?.(box);
  } catch {
    /* ignore */
  }

  const hint = box.querySelector(".ap-hint");
  if (hint) {
    hint.textContent = "CROSSWIRE · IN nestgate.io · OUT primals.eco/primal.eco · HUD click → body area";
  }

  try {
    window.dispatchEvent(
      new CustomEvent("gaia-unify-one", {
        detail: { mounted: true, view: state.view, law: LAW, at: Date.now() },
      }),
    );
  } catch {
    /* ignore */
  }

  return box;
}

export function boot(): void {
  let n = 0;
  const t = setInterval(() => {
    const box = document.getElementById("hud-aperture-cross");
    if (box && box.querySelector("#ap-image")) {
      clearInterval(t);
      mountIntoAperture(box);
    } else if (++n > 80) clearInterval(t);
  }, 100);
  window.addEventListener("gaia-aperture-focus", () => {
    setTimeout(() => {
      mountIntoAperture();
    }, 50);
  });
  window.addEventListener("gaia-rgb-planes", ((ev: CustomEvent) => {
    if (ev.detail && ev.detail.on)
      setTimeout(() => {
        mountIntoAperture();
      }, 180);
  }) as EventListener);
}

const api = {
  v: 7,
  rna: true,
  law: LAW,
  state,
  mountIntoAperture,
  setView,
  boot,
  stack: STACK_LAW,
  legacyGlobal: "GaiaUnifyOne",
};
register("hud-unify-one", api);
(window as unknown as Record<string, unknown>).GaiaUnifyOne = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
export { api as hudUnifyOne };
