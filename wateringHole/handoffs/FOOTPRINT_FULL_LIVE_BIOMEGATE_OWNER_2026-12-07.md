# FootPrint FULL LIVE · biomegate owns · eastGate artifact · 2026-12-07

## Law
```
Canonical git:  github.com/sporeGarden/footPrint   (NOT protoKarya / forgejo fork)
Owner mouth:    biomegate LAN  :8096/footprint/
WAN face:       https://footprint.primals.eco/footprint/  (Willis thin mirror)
eastGate:       ARTIFACT only — gardens copy for absorb, never SoT
```

## Unify status
| Copy | Tip | Role |
|---|---|---|
| sporeGarden/footPrint | `4ed4e54` | **CANONICAL** |
| desk `gardens/proto/footPrint` | `4ed4e54` | build + courier |
| forgejo / protoKarya tip | `e4e104a` | **diverged** — bak only; cherry-pick later |
| eastGate `/opt/Gaia/gardens/...` | artifact | stamped `EASTGATE_ARTIFACT.md` |
| biomegate `footprint-www` | owner | GIS LAN |
| Willis `thin-public/footprint` | WAN mirror | dromedary host |

## Bugs found (pre-fix)
1. WAN `/footprint/css/app.css` → **text/html** (SPA catch-all / bad link) while `/thin/FootPrint/client/css/app.css` is real CSS.
2. WAN `.sporegarden-sha` said `eastgate-up` — east leak into WAN (wrong).
3. Live JS tip `index-CU7vWO8X.js` ≠ desk spore tip `index-B3xQqc6L.js`.
4. `/ext/` 404 — GIS API (:3002) not up on Willis (next).
5. Desk SSH: eastGate OK; biomegate/Willis need hop keys from east (or Kevin unlock).

## EXECUTED 2026-12-07 (partial)
```
python runtime/_fp_east_courier.py
python runtime/_fp_willis_reinject.py
```
| Mouth | Result |
|---|---|
| **eastGate artifact** | `4ed4e54` · `index-B3xQqc6L.js` · `EASTGATE_ARTIFACT.md` |
| **Willis WAN mirror** | tip reinjected · SHA `4ed4e54` · `/footprint` symlink real · CSS `text/css` on origin |
| **WAN** `footprint.primals.eco/footprint/` | JS tip live · SHA live · CSS OK (CF may need `?v=` once) |
| **biomegate owner** | **BLOCKED** — SSH hop denied; still serving old `index-CU7vWO8X.js` |

## Unlock biomegate (Kevin)
Give desk/east a biomegate login (pubkey preferred), then:
```
# from east with hop, or direct
bash inject-biome.sh 4ed4e54   # runtime/_staging_fp_live/
# prove: http://192.168.4.114:8096/footprint/assets/index-B3xQqc6L.js
```

## Next after owner inject
- Bring `/ext` GIS API on biomegate → Willis :3002
- Cherry-pick forgejo `e4e104a` uniques onto sporeGarden
- Purge CF cache for `/footprint/css/*` if stale HTML returns
- Keep eastGate systemd as artifact/rsync-only (never SoT)
