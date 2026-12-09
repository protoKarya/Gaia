#!/usr/bin/env python3
"""Remap Kenshi biomemap: green water → blue ocean; blue/cyan land → green."""
from __future__ import annotations

import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "data" / "game" / "biomemap.png"
BAK = ROOT / "data" / "game" / "biomemap-src-green-water.png"
PUB = ROOT / "gardens" / "proto" / "footPrint" / "public" / "data" / "game" / "biomemap.png"
PUB_BAK = ROOT / "gardens" / "proto" / "footPrint" / "public" / "data" / "game" / "biomemap-src-green-water.png"


def near(a: tuple[int, int, int], b: tuple[int, int, int], tol: int = 8) -> bool:
    return abs(a[0] - b[0]) <= tol and abs(a[1] - b[1]) <= tol and abs(a[2] - b[2]) <= tol


def main() -> None:
    if not BAK.exists():
        shutil.copy2(SRC, BAK)
        print("backed up", BAK)

    im = Image.open(BAK).convert("RGBA")
    px = im.load()
    assert px is not None
    w, h = im.size

    water_out = (28, 78, 156)
    blue_out = (46, 140, 58)
    cyan_out = (32, 170, 110)

    n_water = n_blue = n_cyan = n_greenish = 0
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            c = (r, g, b)
            if near(c, (0, 255, 0), 12) or (g >= 245 and r <= 40 and b <= 40):
                px[x, y] = (*water_out, a)
                n_water += 1
            elif near(c, (0, 0, 255), 12) or (b >= 245 and r <= 40 and g <= 40):
                px[x, y] = (*blue_out, a)
                n_blue += 1
            elif near(c, (0, 255, 255), 12) or (g >= 245 and b >= 245 and r <= 40):
                px[x, y] = (*cyan_out, a)
                n_cyan += 1
            elif g > 200 and g > r + 50 and g > b + 50 and b < 80:
                px[x, y] = (water_out[0], water_out[1], min(180, water_out[2] + (g - 200) // 2), a)
                n_greenish += 1

    im.save(SRC)
    if PUB.parent.exists():
        shutil.copy2(SRC, PUB)
        if not PUB_BAK.exists():
            shutil.copy2(BAK, PUB_BAK)
    print(f"remapped water={n_water} blue_land={n_blue} cyan={n_cyan} greenish={n_greenish}")
    print("wrote", SRC)


if __name__ == "__main__":
    main()
