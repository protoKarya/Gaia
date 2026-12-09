/**
 * nestgate-shape-sort — Vitruvian self-sort on nestgate.io BODY.
 * TOTALITY = current SHAPE · toggles ? / ?? / ??? link to surfaces.
 * Protein: static/js/redox/emitted/nestgate-shape-sort.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

type Link = { id?: string; href: string; label: string; host?: string; ok_pages?: number };
type ShapeDoc = {
  sort?: Record<string, { name?: string; say?: string; links?: Link[]; reach?: Link[] }>;
};
type TotalityPin = {
  breadth_live_hosts?: number;
  width_ok_pages?: number;
  depth_avg_paths?: number;
  depth_max_paths?: number;
  faces?: Record<string, string>;
  top?: { host: string; ok_pages: number; paths?: string[] }[];
};

const LAW =
  "SHAPE = WAN TOTALITY · nestgate Vitruvian self-sort · ? surfaces · ?? width · ??? depth";

let depth: "?" | "??" | "???" = "?";
let shape: ShapeDoc | null = null;
let pin: TotalityPin | null = null;

function hostEl(): HTMLElement {
  let el = document.getElementById("sn-self-sort") as HTMLElement | null;
  if (!el) {
    el = document.createElement("div");
    el.id = "sn-self-sort";
    el.setAttribute("data-petal", "nestgate-shape-sort");
    el.setAttribute("data-law", LAW);
    const main =
      document.querySelector("main.sn-wrap") ||
      document.getElementById("ng-corona-stage")?.parentElement ||
      document.body;
    main.insertBefore(el, main.firstChild);
  }
  return el;
}

async function load(): Promise<void> {
  try {
    const [s, t] = await Promise.all([
      fetch("/api/shape-totality", { cache: "no-store" }).catch(() => null),
      fetch("/api/wan-totality", { cache: "no-store" }).catch(() => null),
    ]);
    if (s && s.ok) shape = (await s.json()) as ShapeDoc;
    if (t && t.ok) pin = (await t.json()) as TotalityPin;
  } catch {
    /* offline paint uses embeds */
  }
  if (!shape) {
    shape = {
      sort: {
        "?": {
          name: "surfaces",
          say: "seven faces · glance",
          links: Object.entries(pin?.faces || {
            land: "https://primals.eco/",
            hud: "https://hud.primals.eco/senses",
            body: "https://nestgate.io/",
            water: "https://water.primals.eco/",
            gis: "https://footprint.primals.eco/footprint/",
            outer: "https://outer.primals.eco/",
            ai: "https://ai.primals.eco/v1/models",
          }).map(([id, href]) => ({ id, href, label: id })),
        },
      },
    };
  }
}

function linksFor(): Link[] {
  if (depth === "?") {
    return (
      shape?.sort?.["?"]?.links ||
      Object.entries(pin?.faces || {}).map(([id, href]) => ({ id, href, label: id }))
    );
  }
  if (depth === "??") {
    const top = pin?.top || [];
    return top.map((h) => ({
      id: h.host,
      host: h.host,
      href: `https://${h.host}/`,
      label: h.host.replace(/\.(primals\.eco|nestgate\.io)$/, ""),
      ok_pages: h.ok_pages,
    }));
  }
  const reach = shape?.sort?.["???"]?.reach || [];
  return [
    {
      id: "stats",
      href: "/api/wan-totality",
      label: `SHAPE ${pin?.breadth_live_hosts ?? "?"} hosts · ${pin?.width_ok_pages ?? "?"} pages`,
    },
    { id: "catalog", href: "/api/wan-totality/catalog", label: "full catalog JSON" },
    ...reach,
  ];
}

function say(): string {
  if (depth === "?") return shape?.sort?.["?"]?.say || "surfaces · glance";
  if (depth === "??") return shape?.sort?.["??"]?.say || "top live hosts · width";
  return shape?.sort?.["???"]?.say || "full SHAPE · depth";
}

function paint(): void {
  const el = hostEl();
  document.documentElement.dataset.shapeDepth = depth;
  document.documentElement.dataset.shape = "totality";
  const links = linksFor();
  const stats = pin
    ? `B${pin.breadth_live_hosts ?? "—"} · W${pin.width_ok_pages ?? "—"} · D${pin.depth_avg_paths ?? "—"}`
    : "SHAPE …";
  el.innerHTML = `
    <div class="sn-box shape-sort" style="border-color:#fde04755;margin:8px 0 12px">
      <h3 style="display:flex;flex-wrap:wrap;gap:8px;align-items:center">
        <span>VITRUVIAN · SELF-SORT</span>
        <span class="sn-pill">SHAPE=TOTALITY</span>
        <span class="sn-pill" id="sn-shape-stats">${stats}</span>
      </h3>
      <p class="sn-kv">${LAW}</p>
      <div class="shape-depth-toggles" role="group" aria-label="shape depth" style="display:flex;gap:6px;flex-wrap:wrap;margin:8px 0">
        <button type="button" class="grx-vbtn${depth === "?" ? " active hot" : ""}" data-depth="?" title="surfaces">?</button>
        <button type="button" class="grx-vbtn${depth === "??" ? " active hot" : ""}" data-depth="??" title="width">??</button>
        <button type="button" class="grx-vbtn${depth === "???" ? " active hot" : ""}" data-depth="???" title="depth">???</button>
        <span class="sn-kv" style="align-self:center">${say()}</span>
      </div>
      <div class="shape-surfaces" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
        ${links
          .map(
            (l) =>
              `<a class="grx-vbtn" href="${l.href}" rel="noopener" data-surface="${l.id || ""}">${l.label}${
                l.ok_pages != null ? ` · ${l.ok_pages}` : ""
              }</a>`,
          )
          .join("")}
      </div>
      <p class="sn-kv" style="margin-top:8px">
        <a class="grx-vbtn" href="https://hud.primals.eco/senses#vitruvian">HUD Vitruvian LIVE</a>
        <a class="grx-vbtn" href="https://nestgate.io/play">PLAY</a>
        <a class="grx-vbtn" href="https://footprint.primals.eco/footprint/?view=globe">GIS</a>
      </p>
    </div>`;
  el.querySelectorAll("[data-depth]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const d = (btn as HTMLElement).getAttribute("data-depth");
      if (d === "?" || d === "??" || d === "???") {
        depth = d;
        try {
          history.replaceState(null, "", `#shape-${d.length}`);
        } catch {
          /* ignore */
        }
        paint();
      }
    });
  });
}

async function boot(): Promise<void> {
  const h = (location.hash || "").replace(/^#/, "");
  if (h === "shape-2" || h === "??") depth = "??";
  if (h === "shape-3" || h === "???") depth = "???";
  if (h === "shape-1" || h === "?") depth = "?";
  await load();
  paint();
}

const api = {
  v: 1,
  rna: true,
  boot,
  paint,
  setDepth: (d: "?" | "??" | "???") => {
    depth = d;
    paint();
  },
  law: LAW,
  stack: STACK_LAW,
  legacyGlobal: "GaiaShapeSort",
};

register("nestgate-shape-sort", api);
(window as unknown as Record<string, unknown>).GaiaShapeSort = api;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => void boot());
else void boot();

export { boot, paint };
