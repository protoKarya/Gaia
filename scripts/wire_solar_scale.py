#!/usr/bin/env python3
"""Wire Sol-centered orrery — Mercury…Neptune + Luna (Wikipedia/NSSDC km · AU)."""
from __future__ import annotations

import json
import math
import shutil
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PHYS = ROOT / "data" / "reality" / "sol-phys.json"
OUT = ROOT / "data" / "reality" / "solar-system.geojson"
FP_REALITY = ROOT / "gardens" / "proto" / "footPrint" / "public" / "data" / "reality"


def au_of(km: float, au_km: float) -> float:
    return km / au_km


def orbit_ring(lon0: float, lat0: float, r_deg: float, n: int = 96) -> list[list[float]]:
    ring: list[list[float]] = []
    for i in range(n + 1):
        t = (2 * math.pi * i) / n
        ring.append([lon0 + r_deg * math.cos(t), lat0 + r_deg * math.sin(t)])
    return ring


def main() -> None:
    phys = json.loads(PHYS.read_text(encoding="utf-8"))
    au_km = float(phys["constants"]["au_km"])
    sun = phys["sun"]
    scale = phys["map_scale"]
    slon = float(scale["sun_lon"])
    slat = float(scale["sun_lat"])
    earth_r = float(scale["earth_map_radius_deg"])
    outer_k = float(scale.get("outer_log_k", 12.0))
    planets = phys["planets"]
    jupiter = next(p for p in planets if p["id"] == "jupiter")
    jup_au = float(jupiter["semi_major_au"])

    def map_radius_deg(p: dict) -> float:
        a = float(p["semi_major_au"])
        if a <= jup_au + 1e-9:
            return earth_r * a  # linear through Jupiter
        # log-compress beyond Jupiter
        return earth_r * jup_au + math.log10(a / jup_au) * outer_k

    def body_lon_lat(r_deg: float, phase_deg: float, lon0: float = slon, lat0: float = slat) -> tuple[float, float]:
        ang = math.radians(phase_deg)
        return lon0 + r_deg * math.cos(ang), lat0 + r_deg * math.sin(ang)

    feats: list[dict] = []

    # Sol
    feats.append(
        {
            "type": "Feature",
            "geometry": {"type": "Point", "coordinates": [slon, slat]},
            "properties": {
                "id": "sun",
                "name": sun["name"],
                "kind": "star",
                "role": "parent",
                "designation": sun["designation"],
                "color": "#f5c542",
                "zoom": 2,
                "diameter_km": sun["equatorial_diameter_km"],
                "radius_km": sun["equatorial_radius_km"],
                "display_radius_px": 28,
                "orbital_center": True,
                "scale_note": "ORBITAL CENTER — planets on real-AU rings (outer log beyond ♃).",
                "law": "ORIGIN = Sol. Camera free. REAL TIME mean longitude.",
                "source": "Wikipedia / NSSDC",
            },
        }
    )

    earth_px_ref = 12.0
    max_r = 0.0

    for p in planets:
        r_deg = map_radius_deg(p)
        max_r = max(max_r, r_deg)
        phase = float(p.get("mean_lon_j2000_deg", 0.0))
        lon, lat = body_lon_lat(r_deg, phase)
        sma_au = float(p["semi_major_au"])
        sma_km = float(p["semi_major_km"])
        diam = float(p["diameter_km"])
        period = float(p["period_d"])
        compressed = sma_au > jup_au + 1e-9
        rel = diam / 12756.0  # vs Earth
        px = max(4, min(22, round(earth_px_ref * math.sqrt(rel))))
        if p["id"] == "jupiter":
            px = 18
        color = p.get("color", "#c4a35a")

        feats.append(
            {
                "type": "Feature",
                "geometry": {"type": "LineString", "coordinates": orbit_ring(slon, slat, r_deg)},
                "properties": {
                    "id": f"orbit-{p['id']}",
                    "name": f"{p['name']} orbit",
                    "kind": "orbit",
                    "parent": "sun",
                    "body": p["id"],
                    "semi_major_km": sma_km,
                    "semi_major_au": round(sma_au, 6),
                    "map_radius_deg": round(r_deg, 4),
                    "scale": "log-compressed" if compressed else "linear",
                    "period_d": period,
                    "color": color + "55",
                },
            }
        )

        props = {
            "id": p["id"],
            "name": p["name"],
            "kind": "planet",
            "designation": p["designation"],
            "group": p["group"],
            "color": color,
            "zoom": 4 if p["id"] != "earth" else 5,
            "diameter_km": diam,
            "semi_major_km": sma_km,
            "semi_major_au": round(sma_au, 6),
            "period_d": period,
            "mean_lon_j2000_deg": phase,
            "display_radius_px": px,
            "relative_size_vs_earth": round(rel, 4),
            "map_radius_deg": round(r_deg, 4),
            "home": bool(p.get("home")),
            "source": "Wikipedia / NSSDC planetary fact sheet",
        }
        if p.get("dive"):
            props["dive"] = p["dive"]
        if p.get("note"):
            props["note"] = p["note"]
        if compressed:
            props["scale"] = "log-compressed"
            props["scale_note"] = "True AU in popup · ring log-compressed beyond Jupiter"

        feats.append(
            {
                "type": "Feature",
                "geometry": {"type": "Point", "coordinates": [round(lon, 5), round(lat, 5)]},
                "properties": props,
            }
        )

        # Luna around Earth
        for m in p.get("moons") or []:
            m_r = float(m.get("display_map_radius_deg") or max(0.8, earth_r * float(m["semi_major_au"])))
            m_phase = float(m.get("mean_lon_j2000_deg", 0.0))
            mlon, mlat = body_lon_lat(m_r, m_phase, lon, lat)
            m_au = float(m.get("semi_major_au") or au_of(float(m["semi_major_km"]), au_km))
            m_km = float(m["semi_major_km"])
            m_diam = float(m["diameter_km"])
            m_period = float(m["period_d"])
            m_px = max(3, round(earth_px_ref * (m_diam / 12756.0) * 3))

            feats.append(
                {
                    "type": "Feature",
                    "geometry": {"type": "LineString", "coordinates": orbit_ring(lon, lat, m_r)},
                    "properties": {
                        "id": f"orbit-{m['id']}",
                        "name": f"{m['name']} orbit",
                        "kind": "orbit",
                        "parent": p["id"],
                        "body": m["id"],
                        "semi_major_km": m_km,
                        "semi_major_au": round(m_au, 6),
                        "map_radius_deg": round(m_r, 4),
                        "scale": "display-floored",
                        "period_d": m_period,
                        "color": "#c0c8d455",
                    },
                }
            )
            moon_props = {
                "id": m["id"],
                "name": m["name"],
                "kind": "moon",
                "parent": p["id"],
                "designation": m["designation"],
                "color": "#c0c8d4",
                "zoom": 6,
                "diameter_km": m_diam,
                "semi_major_km": m_km,
                "semi_major_au": round(m_au, 6),
                "period_d": m_period,
                "mean_lon_j2000_deg": m_phase,
                "display_radius_px": m_px,
                "map_radius_deg": round(m_r, 4),
                "tidal_lock": bool(m.get("tidal_lock")),
                "source": "Wikipedia / NSSDC",
            }
            if m.get("note"):
                moon_props["note"] = m["note"]
            feats.append(
                {
                    "type": "Feature",
                    "geometry": {"type": "Point", "coordinates": [round(mlon, 5), round(mlat, 5)]},
                    "properties": moon_props,
                }
            )

    pad = 3.0
    span = max_r + pad
    west, east = slon - span, slon + span
    south, north = slat - span, slat + span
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
                "id": "solar-overview",
                "name": "Solar system overview",
                "kind": "system-bounds",
                "zoom": 2,
                "law": "ORIGIN = Sol. Linear AU through Jupiter. Outer giants log-compressed. Luna around Earth. REAL TIME.",
                "au_km": au_km,
                "orbital_center": [slon, slat],
            },
        }
    )

    doc = {
        "type": "FeatureCollection",
        "name": "solar-system",
        "meta": {
            "ts": datetime.now(timezone.utc).isoformat(),
            "principle": "Sol → Mercury…Neptune + Luna · Wikipedia/NSSDC km · AU · REAL TIME mean longitude.",
            "phys": "/data/reality/sol-phys.json",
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

    # Sync into FootPrint public + phys
    if FP_REALITY.is_dir():
        shutil.copy2(OUT, FP_REALITY / "solar-system.geojson")
        shutil.copy2(PHYS, FP_REALITY / "sol-phys.json")
        print(f"synced → {FP_REALITY}")

    print("\nseats (lon, lat, ⌀km, AU from Sol):")
    for p in planets:
        r = map_radius_deg(p)
        lon, lat = body_lon_lat(r, float(p.get("mean_lon_j2000_deg", 0.0)))
        print(
            f"  {p['id']:10}  lon={lon:8.3f}  lat={lat:7.3f}  ⌀={p['diameter_km']:7}  a={p['semi_major_au']:.4f} AU  P={p['period_d']}d"
        )


if __name__ == "__main__":
    main()
