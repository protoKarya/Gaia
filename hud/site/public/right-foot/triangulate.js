/* Delaunay mesh for the corpus GIS. Vertices are catalog coordinates or context centroids. */
function gaiaTriangulate(points) {
  const verts = [];
  const seen = new Set();
  for (const p of points) {
    if (!Number.isFinite(p.lat) || !Number.isFinite(p.lon)) continue;
    const key = p.lat.toFixed(3) + "," + p.lon.toFixed(3);
    if (seen.has(key)) continue;
    seen.add(key);
    verts.push({ lat: p.lat, lon: p.lon, x: p.lon, y: p.lat });
  }
  if (verts.length < 3) return { vertices: verts, edges: [] };
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of verts) {
    minX = Math.min(minX, p.x); minY = Math.min(minY, p.y);
    maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y);
  }
  const span = Math.max(maxX - minX, maxY - minY, 1) * 32;
  const superPts = [
    { x: minX - span, y: minY - span },
    { x: minX + span * 2, y: minY - span },
    { x: (minX + maxX) / 2, y: maxY + span * 2 }
  ];
  const pts = superPts.concat(verts);
  function ccw(i, j, k) {
    const a = pts[i], b = pts[j], c = pts[k];
    const o = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    if (Math.abs(o) < 1e-12) return null;
    return o > 0 ? [i, j, k] : [i, k, j];
  }
  function inside(tri, d) {
    const a = pts[tri[0]], b = pts[tri[1]], c = pts[tri[2]], p = pts[d];
    const ax = a.x - p.x, ay = a.y - p.y;
    const bx = b.x - p.x, by = b.y - p.y;
    const cx = c.x - p.x, cy = c.y - p.y;
    const det = ax * (by * (cx * cx + cy * cy) - (bx * bx + by * by) * cy)
      - ay * (bx * (cx * cx + cy * cy) - (bx * bx + by * by) * cx)
      + (ax * ax + ay * ay) * (bx * cy - by * cx);
    return det > 1e-8;
  }
  let tris = [[0, 1, 2]];
  for (let n = 3; n < pts.length; n++) {
    const bad = [];
    for (const tri of tris) if (inside(tri, n)) bad.push(tri);
    const count = new Map();
    for (const tri of bad) {
      for (let e = 0; e < 3; e++) {
        const a = tri[e], b = tri[(e + 1) % 3];
        const key = a < b ? a + ":" + b : b + ":" + a;
        count.set(key, (count.get(key) || 0) + 1);
      }
    }
    tris = tris.filter(tri => !bad.includes(tri));
    for (const [key, used] of count) {
      if (used !== 1) continue;
      const pair = key.split(":").map(Number);
      const tri = ccw(pair[0], pair[1], n);
      if (tri) tris.push(tri);
    }
  }
  const edges = [];
  const faces = [];
  const used = new Set();
  for (const tri of tris) {
    if (tri.some(i => i < 3)) continue;
    faces.push(tri.map(i => i - 3));
    for (let e = 0; e < 3; e++) {
      const a = tri[e] - 3, b = tri[(e + 1) % 3] - 3;
      const key = a < b ? a + ":" + b : b + ":" + a;
      if (used.has(key)) continue;
      used.add(key);
      edges.push([Math.min(a, b), Math.max(a, b)]);
    }
  }
  return {
    vertices: verts.map(p => ({ lat: p.lat, lon: p.lon })),
    edges,
    faces
  };
}
if (typeof globalThis !== "undefined") globalThis.gaiaTriangulate = gaiaTriangulate;
