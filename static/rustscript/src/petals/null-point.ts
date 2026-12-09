/**
 * null-point — ONE shared NULL / ORIGIN for every HUD + FootPrint eye (RNA).
 * Protein: emitted/null-point.js
 */
import { register } from "../amalgam-bus";
import { STACK_LAW } from "../types/common";

type NullState = {
  ok: boolean;
  id: string;
  label: string;
  addr: string;
  lat: number;
  lon: number;
  plumb: { lat: number; lon: number };
  gaia_null: string;
  tri: string;
  zoom: number;
  v: number;
};

const N: NullState = {
  ok: true,
  id: "surface-null",
  label: "SURFACE NULL",
  addr: "4422 Southgate Ave",
  lat: 42.6890292,
  lon: -84.5431238,
  plumb: { lat: 0, lon: -84.5431238 },
  gaia_null: "molten core of Terra",
  tri: "///tuebor.northgate.hearth",
  zoom: 13,
  v: 3,
};

let applying = false;
const HUD_CH = "gaia-origin-v1";
const FP_CH = "footprint-origin-v1";
let bcHud: BroadcastChannel | null = null;
let bcFp: BroadcastChannel | null = null;
try {
  if (typeof BroadcastChannel !== "undefined") bcHud = new BroadcastChannel(HUD_CH);
} catch {
  /* ignore */
}
try {
  if (typeof BroadcastChannel !== "undefined") bcFp = new BroadcastChannel(FP_CH);
} catch {
  /* ignore */
}

function stampDom(): void {
  const r = document.documentElement;
  r.dataset.nullLat = String(N.lat);
  r.dataset.nullLon = String(N.lon);
  r.dataset.nullId = N.id;
  r.dataset.sharedNull = "1";
  r.dataset.unifiedOver = "1";
  r.dataset.stack = String(STACK_LAW);
}

function lockOuro(): void {
  try {
    const am = (window as unknown as { GaiaEarthAmalgam?: { merge?: (xs: unknown[]) => void } })
      .GaiaEarthAmalgam;
    am?.merge?.([{ id: "surface-null", lat: N.lat, lon: N.lon, col: "#fde047", href: "/senses#null" }]);
  } catch {
    /* ignore */
  }
  try {
    const w = window as unknown as {
      __GaiaOuroState?: Record<string, unknown>;
      __GaiaOuroBase?: {
        state?: Record<string, unknown>;
        latToMercNorm?: (lat: number) => number;
        FLEET_CLOUDS?: Array<{ id?: string; organ?: string; lat?: number; lon?: number }>;
      };
      GaiaOuroborosHUD?: { kick?: () => void };
    };
    const g = w.__GaiaOuroState || w.__GaiaOuroBase?.state;
    if (g) {
      g.mercCenterLon = N.lon;
      g.activeBeacon = { id: N.id, lat: N.lat, lon: N.lon, label: N.label, tri: N.tri };
      if (w.__GaiaOuroBase?.latToMercNorm) g.mercCenterY = w.__GaiaOuroBase.latToMercNorm(N.lat);
      const fleet = w.__GaiaOuroBase?.FLEET_CLOUDS;
      if (fleet) {
        for (let i = 0; i < fleet.length; i++) {
          if (fleet[i].id === "surfaceNull" || fleet[i].organ === "null") {
            g.selectedIdx = i;
            fleet[i].lat = N.lat;
            fleet[i].lon = N.lon;
            break;
          }
        }
      }
    }
    w.GaiaOuroborosHUD?.kick?.();
  } catch {
    /* ignore */
  }
}

function lockStereo(): void {
  try {
    const c = (window as unknown as { GaiaChiasmCore?: { setFocus?: (x: unknown) => void } }).GaiaChiasmCore;
    c?.setFocus?.({ x: 0.5, y: 0.5, view: "null", organ: "null" });
  } catch {
    /* ignore */
  }
}

function originPayload(eye?: string): Record<string, unknown> {
  return {
    type: "origin",
    eye: eye || document.documentElement.dataset.rgbEye || "center",
    lat: N.lat,
    lon: N.lon,
    zoom: N.zoom || 13,
    id: N.id,
    label: N.label,
    tri: N.tri,
    at: Date.now(),
    source: "hud",
  };
}

function broadcast(fromRemote: boolean): void {
  const msg = {
    type: "gaia-null",
    null: { lat: N.lat, lon: N.lon, id: N.id, label: N.label, tri: N.tri, zoom: N.zoom },
  };
  try {
    window.dispatchEvent(new CustomEvent("gaia-null", { detail: msg.null }));
  } catch {
    /* ignore */
  }
  try {
    window.dispatchEvent(new CustomEvent("gaia-origin", { detail: originPayload() }));
  } catch {
    /* ignore */
  }
  try {
    document.querySelectorAll("iframe").forEach((f) => {
      try {
        (f as HTMLIFrameElement).contentWindow?.postMessage(msg, "*");
      } catch {
        /* ignore */
      }
      try {
        (f as HTMLIFrameElement).contentWindow?.postMessage(originPayload(), "*");
      } catch {
        /* ignore */
      }
    });
  } catch {
    /* ignore */
  }
  if (!fromRemote && !applying) {
    const o = originPayload();
    try {
      bcHud?.postMessage(o);
    } catch {
      /* ignore */
    }
    try {
      bcFp?.postMessage(o);
    } catch {
      /* ignore */
    }
  }
}

function paintPill(): void {
  if (!document.getElementById("gaia-null-pill")) {
    const p = document.createElement("div");
    p.id = "gaia-null-pill";
    p.style.cssText =
      "position:fixed;right:10px;bottom:48px;z-index:10040;padding:3px 9px;border-radius:999px;font:10px ui-monospace,monospace;color:#fde047;background:rgba(5,8,15,.88);border:1px solid rgba(250,204,21,.45);pointer-events:none";
    (document.body || document.documentElement).appendChild(p);
  }
  const el = document.getElementById("gaia-null-pill");
  if (el) {
    el.textContent = `NULL · ${N.lat.toFixed(4)} · ${N.lon.toFixed(4)}`;
    el.title = `${N.label} · UNIFIED OVER · 3 π-body eyes · ${N.addr || ""}`;
  }
  const over = document.getElementById("hud-over-origin");
  if (over) {
    over.textContent = `ORIGIN · ${N.lat.toFixed(6)} · ${N.lon.toFixed(6)}`;
    over.title = "same ORIGIN · R dawn · G noon · B dusk";
  }
}

function apply(j: Partial<NullState> & { lat?: number; lon?: number }, opts?: { force?: boolean; fromRemote?: boolean }): void {
  if (!j || typeof j.lat !== "number" || typeof j.lon !== "number") return;
  if (Math.abs(N.lat - j.lat) < 1e-7 && Math.abs(N.lon - j.lon) < 1e-7 && !(opts && opts.force)) return;
  N.lat = j.lat;
  N.lon = j.lon;
  if (j.label) N.label = j.label;
  if (j.addr) N.addr = j.addr;
  if (j.id) N.id = j.id;
  if (j.plumb) N.plumb = j.plumb;
  if (j.tri) N.tri = j.tri;
  if (typeof j.zoom === "number") N.zoom = j.zoom;
  stampDom();
  lockOuro();
  lockStereo();
  paintPill();
  broadcast(!!(opts && opts.fromRemote));
}

function ingestOrigin(m: Record<string, unknown>, fromRemote: boolean): void {
  if (!m) return;
  const nul = m.null as { lat?: number; lon?: number; lng?: number; id?: string; label?: string } | undefined;
  let lat = typeof m.lat === "number" ? m.lat : nul?.lat;
  let lon = typeof m.lon === "number" ? m.lon : nul && (nul.lon != null ? nul.lon : nul.lng);
  if (typeof lon !== "number" && typeof m.lng === "number") lon = m.lng as number;
  if (typeof lat !== "number" || typeof lon !== "number") return;
  applying = true;
  apply(
    {
      lat,
      lon,
      zoom: typeof m.zoom === "number" ? (m.zoom as number) : N.zoom,
      id: (m.id as string) || nul?.id || N.id,
      label: (m.label as string) || nul?.label || N.label,
      tri: (m.tri as string) || N.tri,
    },
    { fromRemote, force: true },
  );
  applying = false;
}

function lockAll(): void {
  stampDom();
  lockOuro();
  lockStereo();
  paintPill();
  broadcast(false);
}

function onBc(ev: MessageEvent): void {
  const m = ev && ev.data;
  if (!m) return;
  if (m.type !== "origin" && m.type !== "gaia-null") return;
  if (m.source === "hud" && m.at && Date.now() - m.at < 30) return;
  ingestOrigin(m.type === "gaia-null" ? m : m, true);
}

async function boot(): Promise<void> {
  stampDom();
  try {
    const r = await fetch("/static/null-point.json", { cache: "no-store" });
    if (r.ok) apply((await r.json()) as NullState, { force: true });
  } catch {
    /* ignore */
  }
  lockAll();
  if (bcHud) bcHud.onmessage = onBc;
  if (bcFp) bcFp.onmessage = onBc;
  window.addEventListener("message", (ev) => {
    const d = ev.data as Record<string, unknown> | null;
    if (!d) return;
    if (d.type === "gaia-null-ask") {
      try {
        (ev.source as Window | null)?.postMessage(
          { type: "gaia-null", null: { lat: N.lat, lon: N.lon, id: N.id, label: N.label, tri: N.tri, zoom: N.zoom } },
          "*",
        );
      } catch {
        /* ignore */
      }
      return;
    }
    if (d.type === "origin" || d.type === "gaia-null") ingestOrigin(d, true);
  });
  window.addEventListener("gaia-origin", ((ev: CustomEvent) => {
    if (applying) return;
    if (ev.detail) ingestOrigin(ev.detail as Record<string, unknown>, false);
  }) as EventListener);
  let n = 0;
  const t = window.setInterval(() => {
    lockOuro();
    if (++n > 20) window.clearInterval(t);
  }, 400);
}

const api = {
  get: () => ({
    lat: N.lat,
    lon: N.lon,
    id: N.id,
    label: N.label,
    addr: N.addr,
    plumb: N.plumb,
    tri: N.tri,
    zoom: N.zoom,
  }),
  apply: (j: Partial<NullState>) => apply(j, { force: true }),
  setOrigin: (lat: number, lon: number, extra?: Partial<NullState>) =>
    apply(Object.assign({ lat, lon }, extra || {}), { force: true }),
  lockAll,
  lockOuro,
  channels: { hud: HUD_CH, footprint: FP_CH },
  v: 3,
  rna: true,
  stack: STACK_LAW,
  legacyGlobal: "GaiaNull",
};
register("null-point", api);
const w = window as unknown as Record<string, unknown>;
w.GaiaNull = api;

try {
  if (!w.GaiaDeskEdge) {
    const s = document.createElement("script");
    s.src = "/static/js/redox/emitted/hud-desk-edge.js?v=1";
    s.async = true;
    (document.head || document.documentElement).appendChild(s);
  }
} catch {
  /* ignore */
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => {
  void boot();
});
else void boot();

export { api as nullPoint };
