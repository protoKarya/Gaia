# FootPrint IDE · eastGate · full globe · 2026-12-05

## Law

**FootPrint is IDE.** eastGate’s TS CAD + `@protokarya/rustscript` is the shelf we use to further evolve the HUD.  
It **must** carry the **full globe overlay** (land · plates · biomes · hydrosphere).

## Live

| Face | State |
|------|-------|
| `https://footprint.primals.eco/?view=globe` | WAN IDE · Globe pack · CF → dromedary → gaia-hud serves `dist/client` |
| Packs | Local (1) · World (2) · **Globe (3)** |
| eastGate LAN | `192.168.4.248:3002` still reality/CAD pore |

## Wired this pass

1. `hud-body-origin` fallback → WAN `footprint.primals.eco` embed with `view=globe`
2. `footprint-live` petal → IDE/GLOBE law · globe embed defaults
3. `footprint-ide-bridge.js` · stamps IDE chrome · forces globe when `?view=globe`
4. `living_organs` footprint host injects HUD chrome + bridge scripts
5. Source `gardens/proto/footPrint/index.html` toolbar gains Local/World/Globe (parity with Willis dist)
6. `dromedary.vps.toml` lists `footprint.primals.eco` explicitly
7. Catalog `data/gut/footprint-ide-globe.json`

## Evolve path (TS/rustscript → HUD)

```
eastGate FootPrint (TS + rustscript)
  → view packs + globe surfaces
  → RNA petals (static/rustscript/src/petals)
  → emitted proteins on senses / dual-ide
  → HUD IDE chrome (persistent edges)
```

## Verify

```
https://footprint.primals.eco/?view=globe&suppressGuide=1
# toolbar: Local · World · Globe · press 3
# globe sources: land / plates / biomes / hydrosphere
https://hud.primals.eco/senses?unify=fp#earth
```
