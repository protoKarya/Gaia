# Kenshi ocean-blue + tidal-lock law · 2026-12-09

## Color remap

`biomemap.png` (backed up as `biomemap-src-green-water.png`):

| Was | Meaning | Now |
|---|---|---|
| neon green `(0,255,0)` | water | ocean blue `(28,78,156)` |
| pure blue `(0,0,255)` | land (Crater etc.) | terrestrial green `(46,140,58)` |
| cyan `(0,255,255)` | Vain/artery | teal-green `(32,170,110)` |

Wire: `python scripts/remap_kenshi_biomemap_colors.py`

## Cosmology

1. **Jupiter** is the orbital center — Ganymede circles Jupiter.
2. **Tidally locked** — same face always toward Jupiter.
3. **Kenshi** = that Jupiter-facing face (dark side from Jupiter’s view).
4. Residents know Jupiter mainly via **eclipse / shadow reflection**.
5. World **does not spin** for day/night — day/night from the **Sun** as Ganymede orbits (~7.155 d).
6. **Sky planets** = other moons of Jupiter (Io, Europa, Callisto, …).

Encoded in `data/reality/jovian-phys.json` → `cosmology`.
