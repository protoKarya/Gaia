#!/usr/bin/env python3
"""Sync CR3BP / connectome / NPU status plate into FootPrint + HUD reality trees."""
from __future__ import annotations

import shutil
from pathlib import Path

NEST = Path(__file__).resolve().parents[1]
SRC = NEST / "data" / "reality" / "cr3bp-connectome.geojson"
GUT = NEST / "data" / "gut" / "npu-threebody-connectome-pivot.json"
DESTS = [
    NEST / "gardens" / "proto" / "footPrint" / "public" / "data" / "reality" / "cr3bp-connectome.geojson",
    NEST / "infra" / "hud" / "site" / "public" / "data" / "reality" / "cr3bp-connectome.geojson",
]
GUT_DEST = NEST / "infra" / "hud" / "site" / "public" / "data" / "gut" / "npu-threebody-connectome-pivot.json"


def main() -> None:
    if not SRC.is_file():
        raise SystemExit(f"missing {SRC}")
    for d in DESTS:
        d.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(SRC, d)
        print(f"wrote {d}")
    if GUT.is_file():
        GUT_DEST.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(GUT, GUT_DEST)
        print(f"wrote {GUT_DEST}")


if __name__ == "__main__":
    main()
