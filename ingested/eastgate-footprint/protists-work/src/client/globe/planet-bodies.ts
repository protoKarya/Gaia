// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * Focusable / walkable bodies — planets + ALL solar moons (Luna first,
 * Ganymede = Kenshi.Reborn, then the full named brood).
 */
import type { OrreryBody } from './orrery.js';
import {
  isSolarMoonId,
  solarMoon,
  walkableMoons,
  type SolarMoon,
} from './solar-moons.js';

/** Classic 9 + Sol + Luna home moon. */
export type PlanetWalkId =
  | 'sun'
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'moon'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'
  | 'pluto';

export type WalkBodyId = string; // planet walk ids + solar moon ids

export type PlanetBodyMeta = {
  id: WalkBodyId;
  name: string;
  glyph: string;
  color: string;
  crs: string;
  radiusKm: number;
  walk: { lat: number; lon: number; zoom: number };
  walkable: boolean;
  note: string;
  alias?: string;
  parent?: string;
  kind: 'planet' | 'moon' | 'star';
  /** Body has (or will have) its own globe sphere paint */
  hasGlobe?: boolean;
};

const PLANET_CORE: readonly PlanetBodyMeta[] = [
  {
    id: 'sun',
    name: 'Sun',
    glyph: '☉',
    color: '#f5c542',
    crs: 'heliographic',
    radiusKm: 695700,
    walk: { lat: 0, lon: 0, zoom: 3 },
    walkable: true,
    note: 'Photosphere · Skellig sun-dancer',
    kind: 'star',
    hasGlobe: true,
  },
  {
    id: 'mercury',
    name: 'Mercury',
    glyph: '☿',
    color: '#b0b8c0',
    crs: 'hermographic',
    radiusKm: 2439.7,
    walk: { lat: 30, lon: -170, zoom: 4 },
    walkable: true,
    note: 'Caloris · scarps',
    kind: 'planet',
    hasGlobe: true,
  },
  {
    id: 'venus',
    name: 'Venus',
    glyph: '♀',
    color: '#e8c87a',
    crs: 'planetocentric',
    radiusKm: 6051.8,
    walk: { lat: 65, lon: -160, zoom: 4 },
    walkable: true,
    note: 'Maxwell · Aphrodite · Atla',
    kind: 'planet',
    hasGlobe: true,
  },
  {
    id: 'earth',
    name: 'Earth',
    glyph: '♁',
    color: '#4a9fd4',
    crs: 'geodetic WGS84',
    radiusKm: 6371,
    walk: { lat: 42.73, lon: -84.48, zoom: 6 },
    walkable: true,
    note: 'TRUE local · land/hydro/biomes globe',
    kind: 'planet',
    hasGlobe: true,
  },
  {
    id: 'moon',
    name: 'Luna',
    glyph: '☾',
    color: '#c0c8d4',
    crs: 'selenographic',
    radiusKm: 1737.4,
    walk: { lat: 0.67, lon: 23.47, zoom: 5 },
    walkable: true,
    note: 'LUNA — first moon · Apollo walk',
    alias: 'The Moon',
    parent: 'earth',
    kind: 'moon',
    hasGlobe: true,
  },
  {
    id: 'mars',
    name: 'Mars',
    glyph: '♂',
    color: '#e74c3c',
    crs: 'areocentric',
    radiusKm: 3389.5,
    walk: { lat: 18.44, lon: 77.45, zoom: 5 },
    walkable: true,
    note: 'Olympus · Valles · Jezero',
    kind: 'planet',
    hasGlobe: true,
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    glyph: '♃',
    color: '#c4a35a',
    crs: 'jovigraphic (atm)',
    radiusKm: 69911,
    walk: { lat: 22, lon: -43, zoom: 3 },
    walkable: true,
    note: 'Great Red Spot · parent of Kenshi',
    kind: 'planet',
    hasGlobe: true,
  },
  {
    id: 'saturn',
    name: 'Saturn',
    glyph: '♄',
    color: '#e0d090',
    crs: 'saturnographic',
    radiusKm: 58232,
    walk: { lat: 0, lon: 0, zoom: 3 },
    walkable: true,
    note: 'Rings · water ice glass',
    kind: 'planet',
    hasGlobe: true,
  },
  {
    id: 'uranus',
    name: 'Uranus',
    glyph: '♅',
    color: '#7ec8e3',
    crs: 'uranographic',
    radiusKm: 25362,
    walk: { lat: 0, lon: 0, zoom: 3 },
    walkable: true,
    note: 'Ice giant · tipped pole',
    kind: 'planet',
    hasGlobe: true,
  },
  {
    id: 'neptune',
    name: 'Neptune',
    glyph: '♆',
    color: '#4169e1',
    crs: 'neptunographic (atm · teaching)',
    radiusKm: 24622,
    walk: { lat: -20, lon: 0, zoom: 3 },
    walkable: true,
    note: 'Dark Spot · Triton brood',
    kind: 'planet',
    hasGlobe: true,
  },
  {
    id: 'pluto',
    name: 'Pluto',
    glyph: '♇',
    color: '#c8b8a8',
    crs: 'plutocentric',
    radiusKm: 1188.3,
    walk: { lat: 0, lon: 180, zoom: 4 },
    walkable: true,
    note: 'Sputnik Planitia · Charon lock',
    kind: 'planet',
    hasGlobe: true,
  },
];

function moonToMeta(m: SolarMoon): PlanetBodyMeta {
  return {
    id: m.id,
    name: m.alias ? `${m.name} · ${m.alias}` : m.name,
    glyph: m.id === 'moon' ? '☾' : m.id === 'ganymede' ? '♃Ⅲ' : m.id === 'callisto' ? '♃Ⅳ' : '◦',
    color: m.color,
    crs: m.crs,
    radiusKm: m.radiusKm,
    walk: m.walk ?? { lat: 0, lon: 0, zoom: 3 },
    walkable: m.walkable,
    note: m.note ?? `${m.designation ?? m.name} · ${m.parent}`,
    alias: m.alias,
    parent: m.parent,
    kind: 'moon',
    hasGlobe: m.walkable,
  };
}

/** Planets + walkable moons (Luna deduped once). */
export const PLANET_BODIES: readonly PlanetBodyMeta[] = (() => {
  const moons = walkableMoons()
    .filter((m) => m.id !== 'moon')
    .map(moonToMeta);
  return [...PLANET_CORE, ...moons];
})();

export const WALK_BODY_IDS: readonly WalkBodyId[] = PLANET_BODIES.map((b) => b.id);

const byId = new Map<string, PlanetBodyMeta>();
for (const b of PLANET_BODIES) byId.set(b.id, b);
// also allow focus of non-walkable moons (pin only → still dive to plate center)
for (const m of walkableMoons()) {
  if (!byId.has(m.id)) byId.set(m.id, moonToMeta(m));
}

export function planetBody(id: string): PlanetBodyMeta | undefined {
  return byId.get(id) ?? (isSolarMoonId(id) ? moonToMeta(solarMoon(id)!) : undefined);
}

export function isWalkBody(id: string): boolean {
  const b = planetBody(id);
  return !!b?.walkable;
}

/** Accept any registered moon or planet walk id for focus. */
export function isFocusBody(id: string): boolean {
  return byId.has(id) || isSolarMoonId(id);
}

/** Skellig Michael — Earth sun-dancer of Skellige. */
export const SKELLIG_SUN_DANCER = {
  id: 'skellig-sun-dancer',
  name: 'Skellig · sun dancer',
  lat: 51.7707,
  lon: -10.5386,
  note: 'WE ARE NOW THE SUN DANCER OF SKELLIGE',
} as const;

const FOCUS_KEY = 'footprint_orrery_focus_v1';
let focused: WalkBodyId | null = null;
const listeners = new Set<() => void>();

export function getFocusedBody(): WalkBodyId | null {
  return focused;
}

export function setFocusedBody(id: WalkBodyId | null): void {
  focused = id;
  try {
    if (id) localStorage.setItem(FOCUS_KEY, id);
    else localStorage.removeItem(FOCUS_KEY);
  } catch {
    /* ignore */
  }
  for (const fn of listeners) fn();
}

export function loadFocusedBody(): WalkBodyId | null {
  try {
    const v = localStorage.getItem(FOCUS_KEY);
    if (v && isFocusBody(v)) {
      focused = v;
      return v;
    }
  } catch {
    /* ignore */
  }
  return focused;
}

export function onFocusedBodyChange(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Hit-test — walkable pins in screen space (planets + moons). */
export function nearestWalkBody(
  _bodies: readonly OrreryBody[],
  screen: ReadonlyMap<string, { x: number; y: number; r: number }>,
  x: number,
  y: number,
  pad = 14,
): WalkBodyId | null {
  let best: WalkBodyId | null = null;
  let bestD = Infinity;
  for (const [id, p] of screen) {
    if (!isWalkBody(id) && !isSolarMoonId(id)) continue;
    // prefer walkable; still allow moon tap to focus
    const d = Math.hypot(x - p.x, y - p.y) - p.r;
    if (d < pad && d < bestD) {
      bestD = d;
      best = id;
    }
  }
  return best;
}
