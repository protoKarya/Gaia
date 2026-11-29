"""FOSSIL RECIPE. Living atlas is static/atlas-earth.json. Pack NE 110m land as lon/lat hundredths."""
import json, os, urllib.request

REPO = os.environ.get("GAIA_REPO", ".")
OUT = os.path.join(REPO, "static", "atlas-earth.json")
URL = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_land.geojson"

def rings(geom):
    t, c = geom["type"], geom["coordinates"]
    if t == "Polygon":
        return [c[0]]
    if t == "MultiPolygon":
        return [p[0] for p in c]
    return []

def thin(ring, step=0.35):
    out = [ring[0]]
    for p in ring[1:-1]:
        if abs(p[0] - out[-1][0]) >= step or abs(p[1] - out[-1][1]) >= step:
            out.append(p)
    out.append(ring[-1])
    return out

def pack(ring):
    flat = []
    for p in ring:
        flat += [round(p[0] * 100), round(p[1] * 100)]
    return flat

req = urllib.request.Request(URL, headers={"User-Agent": "gaia-atlas-fossil"})
with urllib.request.urlopen(req, timeout=40) as r:
    geo = json.loads(r.read().decode("utf-8"))
land = []
for f in geo["features"]:
    for ring in rings(f["geometry"]):
        if len(ring) < 4:
            continue
        land.append(pack(thin(ring)))
earth = {"note": "Natural Earth 110m land, public domain. lon,lat hundredths.", "land": land, "lakes": [], "states": [], "borders": []}
os.makedirs(os.path.dirname(OUT), exist_ok=True)
with open(OUT, "w", encoding="utf-8") as f:
    json.dump(earth, f, separators=(",", ":"))
print("land rings", len(land), "KB", os.path.getsize(OUT) // 1024)
