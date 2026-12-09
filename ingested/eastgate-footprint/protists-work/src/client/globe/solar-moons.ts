// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * Solar moons — thin loader. Catalog lives in solar-moons-catalog.json
 * (data, not code). LUNA first · Ganymede = Kenshi.Reborn.
 */
import catalog from './solar-moons-catalog.json';

export type MoonParent = 'earth' | 'mars' | 'jupiter' | 'saturn' | 'uranus' | 'neptune' | 'pluto';

export type SolarMoon = {
  id: string;
  name: string;
  parent: MoonParent;
  radiusKm: number;
  orbitKm: number;
  color: string;
  walkable: boolean;
  crs: string;
  walk?: { lat: number; lon: number; zoom: number };
  alias?: string;
  note?: string;
  designation?: string;
};

type CatalogDoc = {
  name?: string;
  moons: SolarMoon[];
};

const doc = catalog as CatalogDoc;

export const SOLAR_MOONS: readonly SolarMoon[] = Object.freeze(
  (doc.moons ?? []).map((m) => Object.freeze({ ...m })) as SolarMoon[],
);

const byId = new Map(SOLAR_MOONS.map((m) => [m.id, m]));

export function solarMoon(id: string): SolarMoon | undefined {
  return byId.get(id);
}

export function moonsOf(parent: MoonParent): SolarMoon[] {
  return SOLAR_MOONS.filter((m) => m.parent === parent);
}

export function walkableMoons(): SolarMoon[] {
  return SOLAR_MOONS.filter((m) => m.walkable);
}

export function isSolarMoonId(id: string): boolean {
  return byId.has(id);
}

export function moonCountByParent(): Record<MoonParent, number> {
  const out: Record<MoonParent, number> = {
    earth: 0,
    mars: 0,
    jupiter: 0,
    saturn: 0,
    uranus: 0,
    neptune: 0,
    pluto: 0,
  };
  for (const m of SOLAR_MOONS) out[m.parent] += 1;
  return out;
}

/** Pedagogical orrery angle for a moon pin. */
export function moonAngle(id: string, tMs: number): number {
  const m = byId.get(id);
  if (!m) return 0;
  const period = Math.max(1, Math.sqrt(m.orbitKm) / 80);
  return ((tMs / 1000) / period) % (Math.PI * 2);
}

/** Ring radius scale on log-AU stage (exaggerated brood visibility). */
export function moonRingScale(orbitKm: number, parent: MoonParent): number {
  const base =
    parent === 'jupiter' ? 0.22 : parent === 'saturn' ? 0.2 : parent === 'earth' ? 0.12 : 0.16;
  return base + Math.min(0.35, Math.log10(Math.max(1000, orbitKm)) / 40);
}
