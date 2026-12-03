# LAN HUD exe · footPrint desk (eastGate) · begin live on the lot

**Date:** 2026-12-03  
**From:** northGate (right hand / Desktop Gaia)  
**Also for:** eastGate · swiftGate agents on LAN2  

## What we looked at

| Piece | Where | Notes |
|-------|--------|------|
| **HUD** | `primals/gaia-hud-rs` → `gaia-hud.exe` | Pure Rust · Host header selects face |
| **footPrint desk (eastGate)** | `gardens/proto/footPrint` · notes in `NOTES_FOR_NORTHGATE_GIS.md` | GIS CAD · Leaflet · reality GeoJSON pack |
| **Drink APIs** | `/api/footprint` · `/api/gis/mesh` · `/api/gis/local` | `protist_mesh` · `vis=lan` stays off public paint |
| **Petal** | `static/js/redox/emitted/footprint-live.js` | MEITOU stub mount · desk seat |
| **Reborn handoff** | `wateringHole/handoffs/REBORN_FOOTPRINT_LIVE_2026-11-30.md` | eastGate GIS → Dual Totality drink |

**Law:** each gate is its own local · inner maps LAN ⟂ WAN · WLAN / homestead WAN unpainted.

---

## LAN HUD as exe (begun)

**Binary (already built on northGate):**  
`primals/gaia-hud-rs/target/release/gaia-hud.exe`

**Start script:**  
`runtime/_lan_hud_start.ps1`

```powershell
powershell -File runtime/_lan_hud_start.ps1
# optional:
powershell -File runtime/_lan_hud_start.ps1 -Port 8795
```

**Default bind:** `0.0.0.0:8795` · `--repo` = Gaia root  

### Mouths (Host header = face)

| URL | Host | Face |
|-----|------|------|
| `http://127.0.0.1:8795/senses` | `hud.primals.eco` | main HUD |
| `http://192.168.4.147:8795/senses` | `hud.primals.eco` | same · LAN from eastGate/swiftGate |
| `http://192.168.4.147:8795/` | `footprint.primal.eco` | footPrint dist client |
| `http://192.168.4.147:8795/api/footprint` | any hud host | mesh + footPrint JSON |
| `http://192.168.4.147:8795/api/gis/mesh` | any hud host | same organ |
| `http://192.168.4.147:8795/api/campfire` | any hud host | campfire + ember when binary is current |

```bash
curl -sH "Host: hud.primals.eco" http://192.168.4.147:8795/api/footprint
curl -sH "Host: footprint.primal.eco" http://192.168.4.147:8795/ | head
```

---

## eastGate footPrint desk — how HUD drinks it

1. **Static CAD** served when `Host: footprint.primal.eco` →  
   `gardens/proto/footPrint/dist/client` (+ `public/`)  
2. **Mesh JSON** `/api/footprint` points mouth at footPrint + inner crust (MSU public · WLAN private)  
3. **Reality pack** under `gardens/proto/footPrint/public/data/reality/`  
   (gate-body · lan-wire-radio-tri · michigan CAD · parks · …)  
4. **Cross-inform** with Kenshi game GIS — see `NOTES_FOR_NORTHGATE_GIS.md`

Optional later: eastGate mesh sidecar (`gis_ext` · loopback :3002) for live stereo lock.

---

## Already on the lot (adjacent)

- **northGate** `192.168.4.147` — this LAN HUD  
- **eastGate** `192.168.4.248` — brain / footPrint CAD owner  
- **swiftGate** `192.168.4.100` — House 2 / Omada side (see ATT2 cutover handoff)  
- Something already on **:8080** = `runtime/gaia_gate.pi` (Python) talking to eastGate — leave it; HUD uses **:8795**

---

## Next (agent todos)

- [x] Confirm `gaia-hud.exe` exists + binds LAN  
- [x] Serve `/senses` + `/api/footprint` + footPrint Host face  
- [x] Start script + this handoff  
- [ ] Browser walk: Dual Totality drinks `/api/gis/mesh` every 4s on LAN  
- [ ] Rebuild exe when desk_book/local tree is clean (ember + mirror ear on LAN binary)  
- [ ] Optional: `GAIA_FACE=lan` / hosts file aliases for `hud.lan` → `.147`  
- [ ] eastGate: confirm footPrint reality GeoJSON freshness vs HUD drink  

---

## One-liner

> `gaia-hud.exe --bind 0.0.0.0 --port 8795 --repo Gaia` = LAN HUD. Host `footprint.primal.eco` = eastGate desk. Host `hud.primals.eco` = senses. vis=lan stays private.
