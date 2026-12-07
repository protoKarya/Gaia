/* MEITOU protein · fp-entity twin */
import { entityId } from '../types/brands.js';
export { entityId, entityIdUnchecked as entityIdFrom } from '../types/brands.js';
export const ENTITY_KINDS = ['shape', 'layer', 'dimension', 'constraint', 'annotation'];
export const CONSTRAINT_TYPES = [
    'fixed-distance',
    'parallel',
    'perpendicular',
    'point-on-line',
    'coincident',
    'horizontal',
    'vertical',
    'tangent',
    'symmetric',
    'setback',
];
function isObj(v) {
    return typeof v === 'object' && v !== null && !Array.isArray(v);
}
const SHAPE_TYPES = new Set([
    'polygon',
    'polyline',
    'rectangle',
    'circle',
    'marker',
    'circlemarker',
]);
/**
 * Runtime check that a value is a plausible component for the given key.
 * Validates top-level field types; does NOT deep-clone.
 */
export function isValidComponentValue(key, value) {
    if (!isObj(value))
        return false;
    switch (key) {
        case 'geometry':
            return isObj(value['geojson']) && typeof value['shapeType'] === 'string' && SHAPE_TYPES.has(value['shapeType']);
        case 'style':
            return typeof value['color'] === 'string' && typeof value['weight'] === 'number';
        case 'meta':
            return typeof value['label'] === 'string' && typeof value['status'] === 'string';
        case 'layer':
            return typeof value['layerName'] === 'string' && typeof value['visible'] === 'boolean';
        case 'dimension':
            return typeof value['targetEntityId'] === 'string' && typeof value['value'] === 'number';
        case 'constraint':
            return typeof value['type'] === 'string' && Array.isArray(value['entityIds']);
        case 'elevation':
            return Array.isArray(value['vertices']) && typeof value['min'] === 'number';
        default:
            return false;
    }
}
export function createEntity(kind, parentId = null) {
    return {
        id: entityId(),
        kind,
        parentId,
        children: new Set(),
        components: {},
    };
}
//# sourceMappingURL=entity.js.map