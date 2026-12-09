#!/usr/bin/env python3
"""Wire Jovian orrery to Wikipedia/JPL sizes + distances (km · AU)."""
from __future__ import annotations

import json
import math
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PHYS = ROOT / "data" / "reality" / "jovian-phys.json"
OUT = ROOT / "data" / "reality" / "jovian-system.geojson"
SKY = ROOT / "data" / "reality" / "jovian-kenshi-sky.json"


def au_of(km: float, au_km: float) -> float:
    return km / au_km


def orbit_ring(lon0: float, lat0: float, r_deg: float, n: int = 72) -> list[list[float]]:
    ring: list[list[float]] = []
    for i in range(n + 1):
        t = (2 * math.pi * i) / n
        # lon stretch ~ cos(lat) ignored — local pad is flat schematic
        ring.append([lon0 + r_deg * math.cos(t), lat0 + r_deg * math.sin(t)])
    return ring


def main() -> None:
    phys = json.loads(PHYS.read_text(encoding="utf-8"))
    au_km = float(phys["constants"]["au_km"])
    jup = phys["jupiter"]
    scale = phys["map_scale"]
    jlon = float(scale["jupiter_lon"])
    jlat = float(scale["jupiter_lat"])
    g_r = float(scale["ganymede_map_radius_deg"])
    moons = phys["moons"]
    gan = next(m for m in moons if m["id"] == "ganymede")
    gan_sma = float(gan["semi_major_km"])
    callisto = next(m for m in moons if m["id"] == "callisto")
    callisto_r = g_r * (float(callisto["semi_major_km"]) / gan_sma)

    # True-anomaly seats around Jupiter (deg). Ganymede at 0° = east (Kenshi ray).
    ORBIT_PHASE_DEG = {
        "amalthea": 50.0,
        "io": 105.0,
        "europa": 160.0,
        "ganymede": 0.0,
        "callisto": 230.0,
        "himalia": 300.0,
    }

    def map_radius_deg(m: dict) -> float:
        sma = float(m["semi_major_km"])
        if m["group"] == "irregular":
            # log compress beyond Callisto so Himalia fits the pad
            ratio = sma / float(callisto["semi_major_km"])
            return callisto_r + math.log10(max(ratio, 1.0)) * 6.0
        return g_r * (sma / gan_sma)

    def body_lon_lat(m: dict) -> tuple[float, float]:
        """Place moon ON its real-AU orbit ring around Jupiter (center)."""
        r = map_radius_deg(m)
        ang = math.radians(ORBIT_PHASE_DEG.get(m["id"], 0.0))
        # +lon = east of Jupiter; rings are full circles centered on Jupiter
        lon = jlon + r * math.cos(ang)
        lat = jlat + r * math.sin(ang)
        return lon, lat

    feats: list[dict] = []

    # Jupiter
    j_au = float(jup["semi_major_au"])
    feats.append(
        {
            "type": "Feature",
            "geometry": {"type": "Point", "coordinates": [jlon, jlat]},
            "properties": {
                "id": "jupiter",
                "name": "Jupiter",
                "kind": "planet",
                "role": "parent",
                "designation": jup["designation"],
                "color": "#c4a35a",
                "zoom": 4,
                "diameter_km": jup["equatorial_diameter_km"],
                "radius_km": jup["equatorial_radius_km"],
                "semi_major_au": j_au,
                "semi_major_km": jup["semi_major_km"],
                "display_radius_px": 42,
                "orbital_center": True,
                "scale_note": "ORBITAL CENTER — moons on real-AU rings. Marker display-compressed vs true ⌀.",
                "law": "Jupiter is the center. All moons orbit here. Kenshi = Ganymede on its ring.",
                "source": "Wikipedia Jupiter / NSSDC",
            },
        }
    )

    # Orbit rings + moons
    for m in moons:
        lon, lat = body_lon_lat(m)
        r_deg = map_radius_deg(m)
        sma_km = float(m["semi_major_km"])
        diam = float(m["diameter_km"])
        sma_au = float(m["semi_major_au"]) if "semi_major_au" in m else au_of(sma_km, au_km)
        # relative marker size vs Ganymede (px)
        rel = diam / float(gan["diameter_km"])
        px = max(3, round(14 * rel)) if m["group"] != "irregular" else max(3, round(14 * rel * 4))

        ring = orbit_ring(jlon, jlat, r_deg)
        feats.append(
            {
                "type": "Feature",
                "geometry": {"type": "LineString", "coordinates": ring},
                "properties": {
                    "id": f"orbit-{m['id']}",
                    "name": f"{m['name']} orbit",
                    "kind": "orbit",
                    "parent": "jupiter",
                    "moon": m["id"],
                    "semi_major_km": sma_km,
                    "semi_major_au": round(sma_au, 6),
                    "semi_major_rj": m.get("semi_major_rj"),
                    "map_radius_deg": round(r_deg, 4),
                    "scale": "linear" if m["group"] != "irregular" else "log-compressed",
                    "period_d": m.get("period_d"),
                    "color": "#f2c85a55",
                },
            }
        )

        props = {
            "id": m["id"],
            "name": m["name"],
            "kind": "moon",
            "designation": m["designation"],
            "group": m["group"],
            "color": "#f2c85a" if m["id"] == "ganymede" else "#c4a35a",
            "zoom": 6 if m["group"] == "galilean" else 7,
            "diameter_km": diam,
            "semi_major_km": sma_km,
            "semi_major_au": round(sma_au, 6),
            "semi_major_rj": m.get("semi_major_rj"),
            "period_d": m.get("period_d"),
            "inclination_deg": m.get("inclination_deg"),
            "display_radius_px": px,
            "relative_size_vs_ganymede": round(rel, 4),
            "map_radius_deg": round(r_deg, 4),
            "kenshi_sky": m.get("kenshi_sky"),
            "source": "Wikipedia / NSSDC Jovian fact sheet",
        }
        if m.get("alias"):
            props["alias"] = m["alias"]
        if m.get("tidal_lock"):
            props["tidal_lock"] = True
            props["dive"] = "kenshi-world"
            props["law"] = "HOME globe — day=FULL Kenshi map · dark=ocean→Jupiter"
        if m.get("untaken"):
            props["untaken"] = True
            props["note"] = "Outer Galilean · untaken plate · in Kenshi sky"
        if m.get("map_note"):
            props["map_note"] = m["map_note"]
            props["scale"] = "log-compressed"
        if m["id"] == "io":
            props["note"] = "Seen in Kenshi sky as the innermost wanderer"
        if m["id"] == "europa":
            props["note"] = "Bright ice face in the Kenshi sky"

        feats.append(
            {
                "type": "Feature",
                "geometry": {"type": "Point", "coordinates": [round(lon, 5), round(lat, 5)]},
                "properties": props,
            }
        )

    # System bounds — Jupiter CENTERED (all rings fit)
    him = next(m for m in moons if m["id"] == "himalia")
    him_r = map_radius_deg(him)
    pad = 2.0
    span = him_r + pad
    west = jlon - span
    east = jlon + span
    south = jlat - span
    north = jlat + span
    feats.append(
        {
            "type": "Feature",
            "geometry": {
                "type": "Polygon",
                "coordinates": [
                    [
                        [west, south],
                        [east, south],
                        [east, north],
                        [west, north],
                        [west, south],
                    ]
                ],
            },
            "properties": {
                "id": "jovian-overview",
                "name": "Jovian system overview",
                "kind": "system-bounds",
                "zoom": 4,
                "law": "Jupiter CENTER. Moons on real-AU rings (Wikipedia km). Himalia log-compressed. Sizes ∝ diameter_km.",
                "au_km": au_km,
                "orbital_center": [jlon, jlat],
            },
        }
    )

    # Radial spokes Jupiter → each moon (true a)
    for m in moons:
        lon, lat = body_lon_lat(m)
        sma_km = float(m["semi_major_km"])
        feats.append(
            {
                "type": "Feature",
                "geometry": {
                    "type": "LineString",
                    "coordinates": [[jlon, jlat], [lon, lat]],
                },
                "properties": {
                    "id": f"spoke-{m['id']}",
                    "name": f"Jupiter → {m['name'].split('·')[0].strip()}",
                    "kind": "tidal-lock" if m["id"] == "ganymede" else "orbit-spoke",
                    "moon": m["id"],
                    "distance_km": sma_km,
                    "distance_au": round(au_of(sma_km, au_km), 6),
                    "law": (
                        "Ganymede always faces Jupiter · egg tip / ocean pull"
                        if m["id"] == "ganymede"
                        else f"a = {sma_km:,.0f} km · {au_of(sma_km, au_km):.5f} AU"
                    ),
                },
            }
        )

    doc = {
        "type": "FeatureCollection",
        "name": "jovian-system",
        "meta": {
            "ts": datetime.now(timezone.utc).isoformat(),
            "principle": "Solar → Jupiter → moons scaled to Wikipedia/JPL km · AU. Kenshi=Ganymede.",
            "phys": "/data/reality/jovian-phys.json",
            "au_km": au_km,
            "map_scale": scale,
            "overview": {
                "west": round(west, 3),
                "east": round(east, 3),
                "south": round(south, 3),
                "north": round(north, 3),
            },
        },
        "features": feats,
    }
    OUT.write_text(json.dumps(doc, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {OUT} · {len(feats)} features")

    # Sky catalog with real km/AU
    sky_bodies = []
    for m in moons:
        if m["id"] == "ganymede":
            continue
        sma_km = float(m["semi_major_km"])
        sky_bodies.append(
            {
                "kenshi_saw": (
                    "Mercury"
                    if m["id"] == "io"
                    else "Venus"
                    if m["id"] == "europa"
                    else "Earth"
                    if m["id"] == "callisto"
                    else "Mars"
                    if m["id"] == "amalthea"
                    else "outer wanderer"
                ),
                "is": m["name"].split("·")[0].strip(),
                "designation": m["designation"],
                "diameter_km": m["diameter_km"],
                "semi_major_km": sma_km,
                "semi_major_au": round(au_of(sma_km, au_km), 6),
                "period_d": m.get("period_d"),
            }
        )
    sky_doc = {
        "ts": datetime.now(timezone.utc).date().isoformat(),
        "law": "Planetary bodies seen in the Kenshi sky ARE moons of Jupiter. Distances/sizes = Wikipedia/JPL.",
        "home": {
            "moon": "Ganymede",
            "designation": "Jupiter III",
            "alias": "Kenshi.Reborn",
            "tidal_lock": True,
            "diameter_km": gan["diameter_km"],
            "semi_major_km": gan_sma,
            "semi_major_au": round(au_of(gan_sma, au_km), 6),
            "day_face": "FULL Kenshi map",
            "dark_face": "ocean pointing at Jupiter",
        },
        "sky": sky_bodies,
        "parent": {
            "name": "Jupiter",
            "face": "dark-ocean limb of Ganymede",
            "lon": jlon,
            "lat": jlat,
            "semi_major_au": j_au,
            "equatorial_diameter_km": jup["equatorial_diameter_km"],
        },
        "phys": "/data/reality/jovian-phys.json",
    }
    SKY.write_text(json.dumps(sky_doc, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {SKY}")

    # Print seat table for FootPrint
    print("\nseats (lon, lat, ⌀km, AU from Jupiter):")
    for m in moons:
        lon, lat = body_lon_lat(m)
        sma_au = au_of(float(m["semi_major_km"]), au_km)
        print(f"  {m['id']:10}  lon={lon:8.3f}  lat={lat:7.3f}  ⌀={m['diameter_km']:5}  a={sma_au:.5f} AU")


if __name__ == "__main__":
    main()
