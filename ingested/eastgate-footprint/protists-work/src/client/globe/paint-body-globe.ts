// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * Body globe paint — Sol · Luna · 9 planets · Ganymede/Callisto seats.
 * Earth keeps drawEarth (true land). Other bodies get stylized spheres
 * until their true-local land packs catch up.
 */
import { drawFullSkyField } from './paint-celestial.js';
import { lonLatToVec, project, toView } from './math.js';
import { getFocusedBody, planetBody, type PlanetBodyMeta } from './planet-bodies.js';
import type { GlobePaintBag } from './paint-types.js';

type SurfacePin = { lon: number; lat: number; name: string; color: string };

let surfaceCache: Map<string, SurfacePin[]> | null = null;

async function loadSurfacePins(): Promise<Map<string, SurfacePin[]>> {
  if (surfaceCache) return surfaceCache;
  const map = new Map<string, SurfacePin[]>();
  const urls = [
    '/data/reality/planet-surfaces.geojson',
    '/footprint/data/reality/planet-surfaces.geojson',
  ];
  for (const url of urls) {
    try {
      const r = await fetch(url, { cache: 'no-store' });
      if (!r.ok) continue;
      const doc = (await r.json()) as GeoJSON.FeatureCollection;
      for (const f of doc.features ?? []) {
        if (f.geometry?.type !== 'Point') continue;
        const p = (f.properties ?? {}) as Record<string, unknown>;
        const body = String(p['body'] ?? '');
        if (!body || body === 'triad') continue;
        const [lon, lat] = f.geometry.coordinates as [number, number];
        const pin: SurfacePin = {
          lon,
          lat,
          name: String(p['name'] ?? p['id'] ?? ''),
          color: typeof p['color'] === 'string' ? p['color'] : '#f5c542',
        };
        const list = map.get(body) ?? [];
        list.push(pin);
        map.set(body, list);
      }
      surfaceCache = map;
      return map;
    } catch {
      /* next */
    }
  }
  surfaceCache = map;
  return map;
}

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const v = parseInt(n, 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}

function shade(hex: string, mul: number): string {
  const [r, g, b] = hexToRgb(hex);
  return `rgb(${Math.round(r * mul)},${Math.round(g * mul)},${Math.round(b * mul)})`;
}

function drawGrid(
  ctx: CanvasRenderingContext2D,
  lon0: number,
  lat0: number,
  cx: number,
  cy: number,
  r: number,
  stroke: string,
): void {
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1;
  for (let lat = -60; lat <= 60; lat += 30) {
    ctx.beginPath();
    let started = false;
    for (let lon = -180; lon <= 180; lon += 8) {
      const p = project(toView(lonLatToVec(lon, lat), lon0, lat0), cx, cy, r);
      if (!p.front) {
        started = false;
        continue;
      }
      if (!started) {
        ctx.moveTo(p.sx, p.sy);
        started = true;
      } else ctx.lineTo(p.sx, p.sy);
    }
    ctx.stroke();
  }
  for (let lon = -150; lon < 180; lon += 30) {
    ctx.beginPath();
    let started = false;
    for (let lat = -80; lat <= 80; lat += 6) {
      const p = project(toView(lonLatToVec(lon, lat), lon0, lat0), cx, cy, r);
      if (!p.front) {
        started = false;
        continue;
      }
      if (!started) {
        ctx.moveTo(p.sx, p.sy);
        started = true;
      } else ctx.lineTo(p.sx, p.sy);
    }
    ctx.stroke();
  }
}

function drawSaturnRings(
  ctx: CanvasRenderingContext2D,
  lon0: number,
  lat0: number,
  cx: number,
  cy: number,
  r: number,
): void {
  // Pedagogical ring ellipse in view space
  const tilt = ((lat0 * Math.PI) / 180) * 0.35;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(tilt);
  ctx.scale(1, 0.28);
  for (const [rr, a] of [
    [r * 1.35, 0.35],
    [r * 1.55, 0.22],
    [r * 1.75, 0.15],
  ] as const) {
    ctx.beginPath();
    ctx.arc(0, 0, rr, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(224,208,144,${a})`;
    ctx.lineWidth = Math.max(2, r * 0.04);
    ctx.stroke();
  }
  ctx.restore();
  void lon0;
}

export function drawBodyGlobe(
  g: GlobePaintBag,
  meta: PlanetBodyMeta,
  lon0: number,
  lat0: number,
  pins: readonly SurfacePin[] = [],
): void {
  const ctx = g.ctx;
  if (!ctx) return;
  const { canvas } = g;
  const W = canvas.width;
  const H = canvas.height;
  const cx = W / 2;
  const cy = H / 2;
  const r = Math.min(W, H) * (meta.id === 'sun' ? 0.4 : 0.36);
  const rOuter = Math.min(W, H) * 0.48;

  ctx.clearRect(0, 0, W, H);
  drawFullSkyField(g, lon0, lat0, cx, cy, rOuter, r, { backInvert: true });

  const base = meta.color || '#888888';
  const grad = ctx.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.08, cx, cy, r);
  if (meta.id === 'sun') {
    grad.addColorStop(0, '#fff4c0');
    grad.addColorStop(0.45, '#f5c542');
    grad.addColorStop(1, '#a65a10');
  } else {
    grad.addColorStop(0, shade(base, 1.35));
    grad.addColorStop(0.55, base);
    grad.addColorStop(1, shade(base, 0.35));
  }
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  // terminator
  const shadeGrad = ctx.createLinearGradient(cx - r, cy, cx + r, cy);
  shadeGrad.addColorStop(0, 'rgba(0,0,0,0.35)');
  shadeGrad.addColorStop(0.45, 'rgba(0,0,0,0)');
  shadeGrad.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = shadeGrad;
  ctx.fill();

  drawGrid(ctx, lon0, lat0, cx, cy, r, 'rgba(255,255,255,0.14)');

  if (meta.id === 'saturn') drawSaturnRings(ctx, lon0, lat0, cx, cy, r);

  // limb
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (const pin of pins) {
    const p = project(toView(lonLatToVec(pin.lon, pin.lat), lon0, lat0), cx, cy, r);
    if (!p.front) continue;
    ctx.beginPath();
    ctx.arc(p.sx, p.sy, Math.max(2.5, r * 0.018), 0, Math.PI * 2);
    ctx.fillStyle = pin.color;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // title plate
  ctx.fillStyle = 'rgba(8,10,14,0.72)';
  ctx.fillRect(cx - r * 0.55, cy + r * 0.72, r * 1.1, r * 0.22);
  ctx.fillStyle = '#f0ebe3';
  ctx.font = `${Math.max(12, Math.round(r * 0.08))}px ui-monospace,monospace`;
  ctx.textAlign = 'center';
  ctx.fillText(`${meta.glyph} ${meta.name}`, cx, cy + r * 0.84);
  ctx.fillStyle = '#8a857e';
  ctx.font = `${Math.max(10, Math.round(r * 0.05))}px ui-monospace,monospace`;
  ctx.fillText(meta.crs, cx, cy + r * 0.92);
}

/** Paint focused body globe (or null → caller keeps Earth). */
export function drawFocusedBodyGlobe(g: GlobePaintBag, lon0: number, lat0: number): boolean {
  const id = getFocusedBody();
  if (!id || id === 'earth') return false;
  const meta = planetBody(id);
  if (!meta) return false;
  const pins = surfaceCache?.get(id) ?? [];
  drawBodyGlobe(g, meta, lon0, lat0, pins);
  // kick async hydrate once — then ask trackball to repaint
  if (!surfaceCache) {
    void loadSurfacePins().then(() => {
      window.dispatchEvent(new CustomEvent('footprint:body-globe-hydrated'));
    });
  }
  return true;
}

export function hydrateBodyGlobeSurfaces(): Promise<void> {
  return loadSurfacePins().then(() => undefined);
}

export function bodyGlobeSurfacePins(bodyId: string): readonly SurfacePin[] {
  return surfaceCache?.get(bodyId) ?? [];
}
