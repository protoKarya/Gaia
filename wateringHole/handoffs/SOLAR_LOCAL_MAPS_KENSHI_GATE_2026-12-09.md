# Solar local maps · line lock · Kenshi gate

**2026-12-09**

## Law

1. Local maps for **all planets + major moons** in our solar system  
2. Every body **cross-anchors to Earth** (Lansing / eastGate hub)  
3. **Cannot see Kenshi from Earth** — must seat on **Ganymede or Callisto**  
4. Zoom-out lines stay **locked** — `worldCopyJump: false`, tiles `noWrap`, maxBounds ±180

## FootPrint

| Piece | Path |
|---|---|
| Atlas | `data/reality/solar-system-local.geojson` |
| Builder | `gardens/proto/footPrint/scripts/build-solar-system-local.py` |
| Source | `solar-system-local` |
| Gate | `src/client/kenshi-gate.ts` |
| Nav | Solar panel · Earth / Luna / Mars / Jupiter / moons |

## Fix (screenshot Long −479)

Duplicate world strips unlocked cross-anchor / tidal lines. Disabled wrap; minZoom 2; viscosity bounds.
