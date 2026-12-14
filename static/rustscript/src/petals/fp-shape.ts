/**
 * fp-shape — MEITOU RNA absorb · petal
 * Protein: emitted/fp-shape.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

// SPDX-License-Identifier: AGPL-3.0-or-later
export const SHAPE_STATUSES = ['planned', 'in-progress', 'complete'];
const SHAPE_STATUS_SET = new Set(SHAPE_STATUSES);
function optStr(v) {
    return typeof v === 'string' ? v : undefined;
}
/** GIS / engineering keys we fold into CAD meta for real-world specs. */
const GIS_SPEC_KEYS = [
    'address',
    'role',
    'osm_way',
    'area_sf',
    'acres',
    'length_ft',
    'setback_ft',
    'year_built',
    'floors',
    'power_mw',
    'type',
];
function packGisSpecs(r) {
    const lines = [];
    for (const k of GIS_SPEC_KEYS) {
        const v = r[k];
        if (v === undefined || v === null || v === '')
            continue;
        lines.push(`${k}: ${String(v)}`);
    }
    return lines.length > 0 ? lines.join('\n') : undefined;
}
/**
 * Parse untrusted JSON properties into a validated SerializedShapeProps.
 * GIS `name` → CAD `label`. Engineering fields packed into notes.
 */
export function parseSerializedShapeProps(raw) {
    if (!raw || typeof raw !== 'object')
        return {};
    const r = raw;
    const status = optStr(r['status']);
    const out = {};
    const label = optStr(r['label']) ?? optStr(r['name']);
    if (label !== undefined)
        out['label'] = label;
    const notesExisting = optStr(r['notes']);
    const specs = packGisSpecs(r);
    const notes = notesExisting && specs ? `${notesExisting}\n${specs}` : (notesExisting ?? specs);
    if (notes !== undefined)
        out['notes'] = notes;
    if (status && SHAPE_STATUS_SET.has(status))
        out['status'] = status;
    const color = optStr(r['color']);
    if (color !== undefined)
        out['color'] = color;
    const createdAt = optStr(r['createdAt']);
    if (createdAt !== undefined)
        out['createdAt'] = createdAt;
    const lid = optStr(r['layerId']);
    if (lid !== undefined)
        out['layerId'] = lid;
    const eid = optStr(r['_entityId']);
    if (eid !== undefined)
        out['_entityId'] = eid;
    if (r['_shapeType'] === 'circle') {
        out['_shapeType'] = 'circle';
        if (typeof r['_radius'] === 'number')
            out['_radius'] = r['_radius'];
    }
    // Preserve numeric engineering fields for round-trip / panel
    for (const k of ['area_sf', 'acres', 'length_ft', 'setback_ft']) {
        if (typeof r[k] === 'number')
            out[k] = r[k];
    }
    return out;
}
//# sourceMappingURL=shape.js.map

try { register("fp-shape", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }