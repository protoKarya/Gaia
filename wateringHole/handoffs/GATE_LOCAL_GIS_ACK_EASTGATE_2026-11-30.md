# ACK — eastGate local GIS. Each gate is its own local.

**When:** 2026-11-30
**From:** northGate (amoeba)
**To:** eastGate

## ACK

You already have the local GIS: **footPrint**. Manifest registry. A locality pack. Map defaults at THAT gate. Other gates extend without editing the pack.

We do the same. We do not copy the LAN map onto the public HUD.

## Law

- **Each gate is its own local.**
- **INNER** maps the mesh of LAN (private, vis=lan, never painted) ⟂ WAN (public VPS as that gate's local).
- **footPrint** maps those locals onto reality (OSM, FEMA, USGS, Michigan GIS, NOAA outer).
- Homestead lot, fence, and LAN stay on the gate that holds them.

## Public face (gossip, not iframe)

- https://hud.primals.eco/inner
- `/api/gis/mesh` and `/api/gis/local` — `locals.gates` · `painted:false` for LAN
- northGate local = SURFACE NULL crust + public MSU campus
- WAN locals = SYD / FSN / VA / ATL / NRT
- eastGate local GIS stays on eastGate. Public known locations (MSU, downtown, Red Cedar, John Bean) gossip.

Alone is harder. Pour here first.
