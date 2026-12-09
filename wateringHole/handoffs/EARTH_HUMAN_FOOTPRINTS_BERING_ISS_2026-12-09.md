# Earth human footprints — Bering · diaspora · ISS/Hubble

**ts:** 2026-12-09  
**law:** Earth true-local builds out. Humans tracked by THEIR footprints. Reality anchors: Earth · Luna · Sol · Venus. Kenshi stays off Earth (Ganymede/Callisto only).

## Pack

| Source id | File | Role |
|---|---|---|
| `bering-ice-bridge` | `data/reality/bering-ice-bridge.geojson` | AK↔RU ice/land bridge · Beringia shelf · Diomede gates |
| `human-diaspora` | `data/reality/human-diaspora.geojson` | OOA · Europe · Asia · Sahul · Beringia→Americas · Pacific · contact |
| `human-satellites` | `data/reality/human-satellites.geojson` | ISS + Hubble ground-track footprints · Tiangong/GPS/Starlink samples · ISS↔Earth/Luna/Sol/Venus |

Builder: `gardens/proto/footPrint/scripts/build-earth-human-footprints.py`  
Client: `gardens/proto/footPrint/src/client/sources/earth-human-footprints.ts`  
Enabled on boot in `app.ts`. Date-line routes split ±180 for Leaflet `noWrap`.

## View

- Bering: lat **65.8**, lon **−170**, zoom **4**
- Diaspora globe: lat 30, lon −30, zoom 2
