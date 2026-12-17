# sporeGarden/footPrint — desk review · biomegate · Willis

**When:** 2026-12-06  
**Canonical GitHub:** https://github.com/sporeGarden/footPrint  
**Live tip SHA:** `4ed4e54` — *Ingest Satisfactory CAD onto FootPrint — roads, cars, buildings.*

## Local review trees

| Path | Tip | Notes |
|------|-----|-------|
| `gardens/proto/footPrint` | `4ed4e54` sporeGarden `main` | desk review + vite build |
| `ingested/eastgate-footprint/github-tip` | `4ed4e54` | clone of sporeGarden |
| `ingested/eastgate-footprint/forgejo-tip` | `e4e104a` | east forgejo — **diverged history** (rustScript · SayWhere · petalTongue) |
| `ingested/eastgate-footprint/protists-work` | built dist from east protists | pre-`4ed4e54` runtime tree |

**Divergence:** forgejo `e4e104a` and sporeGarden `main` share **no merge-base** (rewritten / parallel lines). Forgejo unique: petalTongue WS bridge, rustScript extraction, SayWhere geocoding, CAS TCP JSON-RPC. sporeGarden unique: globe·orrery·galaxy unify, OSINT wells, Satisfactory CAD. biomegate keeps forgejo bak at `/opt/Gaia/gardens/proto/footPrint-forgejo-e4e104a.bak`.

## Hosted

| Mouth | Path / URL | SHA |
|-------|------------|-----|
| **biomegate LAN** | `:8096` → `/gardens/proto/footPrint/dist/client/` | `4ed4e54` |
| **Willis thin** | `http://170.64.190.68:8097/thin/FootPrint/client/` | `4ed4e54` |
| **Willis spore** | `http://170.64.190.68:8097/spore-store/FootPrint/client/` | `4ed4e54` |
| **Willis gardens** | `/opt/Gaia/gardens/proto/footPrint/dist/client` | `4ed4e54` |
| Stamp | `.sporegarden-sha` inside client | `4ed4e54` |

Org siblings also public: `tideGlass`, `kenshi.reborn`, `.github`.

## Courier notes

- biomegate has **no npm** — client built on desk (`npx vite build`), packed `runtime/_staging_sporegarden_fp/fp-client-4ed4e54.tgz`.
- Willis public root is `/opt/Gaia/thin-public` (`willis-thin-spore.service`), not `/opt/Gaia/thin`.
- Publish helper: `runtime/_willis_fp_publish.sh` + `runtime/_willis_fp_index.py`.

## Next (optional)

1. Reconcile forgejo-unique commits onto sporeGarden (or cherry-pick rustScript/SayWhere/petalTongue).
2. Point biomegate git remote permanently at `sporeGarden/footPrint` (already set where `.git` present).
3. WAN check `https://footprint.primals.eco/` against new asset hashes (`index-B3xQqc6L.js`).

## RR faces stamped
- FSN / ATL / VA ? 4ed4e54 (index-B3xQqc6L.js)
- NRT (108.160.128.29) SSH timeout � retry later

