/**
 * fp-spatial — MEITOU RNA absorb · petal
 * Protein: emitted/fp-spatial.js · run-it-back execute 027 · 2026-12-11
 * Golgi: cellMembrane/ ≡ golgiBody
 */
// @ts-nocheck
import { register } from "../amalgam-bus";

/** Intrinsic boosts for categories without regional coverage scope. */
const INTRINSIC_CATEGORY_BOOSTS = {
    OpenStreetMap: 0.9,
    Property: 0.85,
    FEMA: 0.7,
    USGS: 0.8,
    Soils: 0.7,
    Infrastructure: 1.0,
};
const COVERAGE_BOOST_MIN = 0.4;
const COVERAGE_BOOST_RANGE = 0.2;
function coverageArea(bounds) {
    return Math.abs(bounds.north - bounds.south) * Math.abs(bounds.east - bounds.west);
}
/** Derive discovery relevance boosts from registered sources and manifest coverage. */
export function deriveCategoryBoosts(sources, manifests) {
    const boosts = { ...INTRINSIC_CATEGORY_BOOSTS };
    const manifestById = new Map(manifests.map((m) => [m.id, m]));
    const coverageByCategory = new Map();
    for (const [id, src] of Object.entries(sources)) {
        const coverage = manifestById.get(id)?.coverage;
        if (!coverage)
            continue;
        const existing = coverageByCategory.get(src.category);
        if (existing) {
            existing.push(coverage);
        }
        else {
            coverageByCategory.set(src.category, [coverage]);
        }
    }
    let maxArea = 0;
    for (const boundsList of coverageByCategory.values()) {
        for (const bounds of boundsList) {
            maxArea = Math.max(maxArea, coverageArea(bounds));
        }
    }
    for (const [category, boundsList] of coverageByCategory) {
        if (category in INTRINSIC_CATEGORY_BOOSTS)
            continue;
        const minArea = Math.min(...boundsList.map(coverageArea));
        const normalized = maxArea > 0 ? minArea / maxArea : 0;
        boosts[category] = COVERAGE_BOOST_MIN + COVERAGE_BOOST_RANGE * (1 - normalized);
    }
    return boosts;
}
//# sourceMappingURL=spatial.js.map

try { register("fp-spatial", { rna: true, v: 1, kind: "petal" }); } catch (e) { /* */ }