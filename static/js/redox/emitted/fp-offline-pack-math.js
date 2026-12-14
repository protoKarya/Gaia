/* MEITOU protein · emitted from RNA petals/fp-offline-pack-math.ts · do not hand-edit */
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

  // src/petals/fp-offline-pack-math.ts
  var HOME_PACK_BBOX = {
    west: -84.555,
    south: 42.68,
    east: -84.53,
    north: 42.698
  };
  var HOME_CORE_BBOX = {
    west: -84.548,
    south: 42.6865,
    east: -84.538,
    north: 42.6915
  };
  var HOME_PACK_ZOOMS_WIDE = [12, 13, 14, 15, 16];
  var HOME_PACK_ZOOMS_CORE = [17, 18];
  function lonToTileX(lon, z) {
    const n = 2 ** z;
    return Math.floor((lon + 180) / 360 * n);
  }
  function latToTileY(lat, z) {
    const n = 2 ** z;
    const rad = lat * Math.PI / 180;
    const y = (1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * n;
    return Math.floor(y);
  }
  function tileRangeForBBox(bbox, z) {
    const x0 = lonToTileX(bbox.west, z);
    const x1 = lonToTileX(bbox.east, z);
    const y0 = latToTileY(bbox.north, z);
    const y1 = latToTileY(bbox.south, z);
    const max = 2 ** z - 1;
    return {
      x0: Math.max(0, Math.min(x0, x1)),
      x1: Math.min(max, Math.max(x0, x1)),
      y0: Math.max(0, Math.min(y0, y1)),
      y1: Math.min(max, Math.max(y0, y1))
    };
  }
  function countTiles(bbox, zooms) {
    let n = 0;
    for (const z of zooms) {
      const r = tileRangeForBBox(bbox, z);
      n += (r.x1 - r.x0 + 1) * (r.y1 - r.y0 + 1);
    }
    return n;
  }
  function listTileCoords(bbox, zooms) {
    const out = [];
    for (const z of zooms) {
      const r = tileRangeForBBox(bbox, z);
      for (let x = r.x0; x <= r.x1; x++) {
        for (let y = r.y0; y <= r.y1; y++) {
          out.push({ z, x, y });
        }
      }
    }
    return out;
  }
  function homePackTilePlan() {
    const wide = listTileCoords(HOME_PACK_BBOX, HOME_PACK_ZOOMS_WIDE).map((t) => ({ ...t, scope: "wide" }));
    const core = listTileCoords(HOME_CORE_BBOX, HOME_PACK_ZOOMS_CORE).map((t) => ({ ...t, scope: "core" }));
    return [...wide, ...core];
  }
  function expandTileUrl(template, z, x, y, subdomain = "a") {
    return template.replace(/\{s\}/g, subdomain).replace(/\{z\}/g, String(z)).replace(/\{x\}/g, String(x)).replace(/\{y\}/g, String(y));
  }
  try {
    register("fp-offline-pack-math", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
