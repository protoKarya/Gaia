/* MEITOU protein · emitted from RNA petals/fp-shape.ts · do not hand-edit */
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

  // src/petals/fp-shape.ts
  var SHAPE_STATUSES = ["planned", "in-progress", "complete"];
  var SHAPE_STATUS_SET = new Set(SHAPE_STATUSES);
  function optStr(v) {
    return typeof v === "string" ? v : void 0;
  }
  var GIS_SPEC_KEYS = [
    "address",
    "role",
    "osm_way",
    "area_sf",
    "acres",
    "length_ft",
    "setback_ft",
    "year_built",
    "floors",
    "power_mw",
    "type"
  ];
  function packGisSpecs(r) {
    const lines = [];
    for (const k of GIS_SPEC_KEYS) {
      const v = r[k];
      if (v === void 0 || v === null || v === "")
        continue;
      lines.push(`${k}: ${String(v)}`);
    }
    return lines.length > 0 ? lines.join("\n") : void 0;
  }
  function parseSerializedShapeProps(raw) {
    if (!raw || typeof raw !== "object")
      return {};
    const r = raw;
    const status = optStr(r["status"]);
    const out = {};
    const label = optStr(r["label"]) ?? optStr(r["name"]);
    if (label !== void 0)
      out["label"] = label;
    const notesExisting = optStr(r["notes"]);
    const specs = packGisSpecs(r);
    const notes = notesExisting && specs ? `${notesExisting}
${specs}` : notesExisting ?? specs;
    if (notes !== void 0)
      out["notes"] = notes;
    if (status && SHAPE_STATUS_SET.has(status))
      out["status"] = status;
    const color = optStr(r["color"]);
    if (color !== void 0)
      out["color"] = color;
    const createdAt = optStr(r["createdAt"]);
    if (createdAt !== void 0)
      out["createdAt"] = createdAt;
    const lid = optStr(r["layerId"]);
    if (lid !== void 0)
      out["layerId"] = lid;
    const eid = optStr(r["_entityId"]);
    if (eid !== void 0)
      out["_entityId"] = eid;
    if (r["_shapeType"] === "circle") {
      out["_shapeType"] = "circle";
      if (typeof r["_radius"] === "number")
        out["_radius"] = r["_radius"];
    }
    for (const k of ["area_sf", "acres", "length_ft", "setback_ft"]) {
      if (typeof r[k] === "number")
        out[k] = r[k];
    }
    return out;
  }
  try {
    register("fp-shape", { rna: true, v: 1, kind: "petal" });
  } catch (e) {
  }
})();
