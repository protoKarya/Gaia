// SPDX-License-Identifier: AGPL-3.0-or-later
/**
 * Wave E — pure globe/orrery math surface for petalTongue / primals dogfood.
 * Re-exports tip projection helpers (no new JS jelly).
 */
import { orreryAt, type OrreryBody } from './orrery.js';

export {
  clampLat,
  deg,
  fovHalfDeg,
  lonLatToVec,
  project,
  rad,
  slerpArc,
  toView,
  wrapLon,
  type Vec3,
} from './math.js';

export { mapAuRadius, orreryAt, type OrreryBody, type PlanetId } from './orrery.js';

/** Scene grammar for nucleus / petalTongue — Schlyter bodies as nodes. */
export function orreryNucleusScene(at: Date = new Date(), bodies?: OrreryBody[]) {
  const list = bodies ?? orreryAt(at);
  return {
    id: 'footprint-orrery',
    kind: 'orrery',
    title: 'FootPrint · Schlyter ☉ · 9 planets · ☾',
    epoch: at.toISOString(),
    owner: 'footprint-tip',
    law: 'pure math in tip TS · GIS paint in FootPrint · petalTongue dogfood via nucleus',
    nodes: list.map((b) => ({
      id: b.id,
      role: b.id === 'sun' ? 'star' : b.id === 'moon' ? 'moon' : 'planet',
      name: b.name,
      glyph: b.glyph,
      au: b.au,
      lonDeg: b.lonDeg,
      xAu: b.xAu,
      yAu: b.yAu,
      zAu: b.zAu,
    })),
    edges: list
      .filter((b) => b.id !== 'sun')
      .map((b) => ({
        from: b.id === 'moon' ? 'earth' : 'sun',
        to: b.id,
        kind: 'orbit' as const,
      })),
  };
}
