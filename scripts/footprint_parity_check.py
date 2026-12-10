#!/usr/bin/env python3
"""FootPrint Wave G parity — illustrative mean-longitude fixtures (not ephemeris)."""
from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FIX = ROOT / "gardens" / "proto" / "footPrint" / "parity" / "fixtures"
J2000_MS = 946_728_000_000
MS_DAY = 86_400_000


def mean_lon_deg(seed: float, period_d: float, t_ms: int) -> float:
    days = (t_ms - J2000_MS) / MS_DAY
    return (seed + 360.0 * days / max(period_d, 1e-6)) % 360.0


def phase_rad(seed: float, period_d: float, t_ms: int) -> float:
    return mean_lon_deg(seed, period_d, t_ms) * math.pi / 180.0


def heliocentric(r_deg: float, phase: float, sun_lat: float = 0.0, sun_lon: float = 0.0) -> tuple[float, float]:
    return sun_lat + r_deg * math.sin(phase), sun_lon + r_deg * math.cos(phase)


def check_solar(tol_deg: float, tol_rad: float, emit: bool) -> int:
    path = FIX / "solar-mean-longitude-j2000.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    fails = 0
    for c in data["cases"]:
        got_deg = mean_lon_deg(c["seed_deg"], c["period_d"], c["t_ms"])
        got_rad = phase_rad(c["seed_deg"], c["period_d"], c["t_ms"])
        if emit:
            c["expect_mean_deg"] = got_deg
            c["expect_phase_rad"] = got_rad
            print(f"EMIT {c['id']}: deg={got_deg} rad={got_rad}")
            continue
        ed, er = c["expect_mean_deg"], c["expect_phase_rad"]
        ok = abs(got_deg - ed) <= tol_deg and abs(got_rad - er) <= tol_rad
        print(("PASS" if ok else "FAIL"), c["id"], f"degΔ={got_deg - ed:.3e} radΔ={got_rad - er:.3e}")
        if not ok:
            fails += 1
    if emit:
        path.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    return fails


def check_geo(tol: float) -> int:
    path = FIX / "geo-latlon-identity.json"
    data = json.loads(path.read_text(encoding="utf-8"))
    fails = 0
    for c in data["cases"]:
        lat, lon = heliocentric(c["r_deg"], c["phase_rad"])
        ok = abs(lat - c["expect_lat"]) <= tol and abs(lon - c["expect_lon"]) <= tol
        print(("PASS" if ok else "FAIL"), c["id"], f"lat={lat:.9f} lon={lon:.9f}")
        if not ok:
            fails += 1
    return fails


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--emit", action="store_true", help="rewrite expect_* from formula")
    args = ap.parse_args()
    man = json.loads((FIX / "MANIFEST.json").read_text(encoding="utf-8"))
    tol = man["tolerances"]
    fails = 0
    fails += check_solar(tol["mean_lon_deg"], tol["phase_rad"], args.emit)
    if not args.emit:
        fails += check_geo(tol["latlon_deg"])
    print(f"summary fails={fails} class=illustrative-mean-longitude")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
