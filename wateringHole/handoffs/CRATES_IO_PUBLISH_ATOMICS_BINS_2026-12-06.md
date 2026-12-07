# crates.io publish + atomic↔bin law · 2026-12-06

## Law (EXECUTE confirmed)
**Tower / Node / Nest atomics are composed of primal BINS**, not separate crates:

| Atomic | Bins |
|--------|------|
| **Tower Atomic** | `beardog` + `songbird` (+ optional `skunkbat`) |
| **Node Atomic** | Tower + `toadstool` |
| **Nest Atomic** | Tower + `nestgate` |
| **Full NUCLEUS** | + `squirrel` + `biomeos` |

Graphs: `tower_atomic_bootstrap.toml` · `node_atomic_compute.toml` · `nest_deploy.toml`  
Bins live in Willis thin (`:8097/thin/tower-bin/`) + biomegate spore-store.  
Stamp: `gates/biomegate/ATOMICS.json` · Willis `thin/INDEX.json` → `atomics`.

## crates.io (ecoPrimal) — this wave
Published from **eastGate** (`~/.cargo/credentials.toml`):

| Crate | Ver | Role |
|-------|-----|------|
| `gaia-hands` | 0.1.0 | squirrel organ |
| `gaia-bubble` | 0.1.0 | squirrel organ |
| `gaia-pin` | 0.1.0 | squirrel organ |
| `beardog-errors` | 0.9.0 | Tower lib |
| `beardog-config` | 0.9.0 | Tower lib |
| `songbird-process-env` | 0.2.1 | Nest/Tower lib ✅ |

### Already owned (prior)
`membrane-lens` · `litho-core` · `cellmembrane-types` · `primal-sourdough{,-core,-genomebin}`

## Name collisions (do not reclaim)
- `songbird` → Discord voice (use `songbird-*`)
- `squirrel` → unrelated 2016 crate (use `gaia-*` / `membrane-lens`)
- `dromedary` → breezy-team (ours stays private / rename later)

## Next ladder
1. `beardog-types` → `beardog-tower-atomic` → `beardog-crypto`
2. `songbird-types` → `songbird-quic` → `songbird-discovery`
3. Document `cargo add beardog-errors` / `gaia-hands` on sporePrint 116
4. Provision `CARGO_REGISTRY_TOKEN` on Willis for CI (token still eastGate-only)

## Dogfood
```bash
cargo add gaia-hands gaia-bubble gaia-pin membrane-lens
cargo add beardog-errors beardog-config
# bins for atomics:
curl -fsSL http://170.64.190.68:8097/thin/INDEX.json  # atomics key
```
