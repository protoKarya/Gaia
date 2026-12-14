/* MEITOU protein · emitted from RNA petals/fp-spatial.ts · do not hand-edit */
"use strict";
(() => {
  // shim:amalgam-shim
  function register(id, api) {
    const w = window;
    if (!w.GaiaAmalgam || !w.GaiaAmalgam.register) {
      console.warn("[emit] GaiaAmalgam missing for", id);
      return { ok: false, err: "no-bus" };
    }
    api.rna = true;
    api.emit = true;
    return w.GaiaAmalgam.register(id, api);
  }

  // src/petals/fp-spatial.ts
  var INTRINSIC_CATEGORY_BOOSTS = {
    OpenStreetMap: 0.9,
    Property: 0.85,
    FEMA: 0.7,
    USGS: 0.8,
    Soils: 0.7,
    Infrastructure: 1
  };
  var COVERAGE_BOOST_MIN = 0.4;
  var COVERAGE_BOOST_RANGE = 0.2;
  function coverageArea(bounds) {
    return Math.abs(bounds.north - bounds.south) * Math.abs(bounds.east - bounds.west);
  }
  function deriveCategoryBoosts(sources, manifests) {
    const boosts = { ...INTRINSIC_CATEGORY_BOOSTS };
    const manifestById = new Map(manifests.map((m) => [m.id, m]));
    const coverageByCategory = /* @__PURE__ */ new Map();
    for (const [id, src] of Object.entries(sources)) {
      const coverage = manifestById.get(id)?.coverage;
      if (!coverage)
        continue;
      const existing = coverageByCategory.get(src.category);
      if (existing) {
        existing.push(coverage);
      } else {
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
  try {
    register("fp-spatial", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
