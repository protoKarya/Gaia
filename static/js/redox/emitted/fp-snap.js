/* MEITOU protein · fp-snap twin */
// SPDX-License-Identifier: AGPL-3.0-or-later
import { DEFAULT_SNAP_DISTANCE, METERS_PER_FOOT, DEFAULT_GRID_SPACING_FT } from '../constants.js';
export const DEFAULT_SNAP_CONFIG = {
    enabled: true,
    snapDistance: DEFAULT_SNAP_DISTANCE,
    snapToGrid: false,
    snapToFeatures: true,
    snapToVertices: true,
    snapToMidpoints: true,
    gridSpacing: METERS_PER_FOOT * DEFAULT_GRID_SPACING_FT,
};
export function ftToMeters(ft) {
    return ft * METERS_PER_FOOT;
}
//# sourceMappingURL=snap.js.map