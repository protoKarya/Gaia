# HANDOFF — Wave L remaining blockers executed · 2026-12-13

## Results

| Blocker | Result |
|---|---|
| **P2 soak** | **DONE** · 25 rounds · worst p95 **55.7 ms** (`/api/manifest`) · evidence `data/gut/wave-l-soak.json` · API `/api/soak` |
| **Syd dromedary RSS** | **ROOT CAUSE** · **~30k FDs / ~30k established TCP** (anon dirty) · restart reclaim **30k→37 FD** · AI→:11435 commented (secondary) · watch `_syd_conn_watch.sh` |
| **Public FASTQ fetch** | **GATED** · `scripts/gaian/wave_l_fastq_fetch_staged.py` · requires `GAIA_FETCH_FASTQ=1` · no auto-download |
| **wetSpring UniBin build** | **BLOCKED on Windows** · dep graph patched (package renames + junctions) · then **835 compile errors** in `wetspring-barracuda` · build on Linux seat next |
| **Mercor application** | **Kevin** · registration complete · apply still pending · `paid_work_established=false` |

## Syd action taken

- Commented `ai.primals.eco` → `127.0.0.1:11435` block (thin-mouth leftover)
- `systemctl restart gaia-dromedary`
- Backup: `/opt/Gaia/runtime/dromedary.vps.toml.bak.wave-l-20261213T221447Z`
- Script: `scripts/gaian/_syd_thin_ai_mouth.sh`

**Honesty:** commenting AI alone did not stop climb. After restart, **45s** grew FDs **69→3539** / estab **82→3553**, mostly **:443**. Connection accept/leak on HTTPS — dromedary needs connection limits / idle close.

## wetSpring next (Linux seat)

```bash
cd gardens/springs/wetSpring
# ensure gardens/primals → ../../primals junction (or fix paths)
cargo build --release -p wetspring-barracuda --features guidestone --bin wetspring
./target/release/wetspring validate --list
```

## APIs

`/api/soak` · `/api/syd-rss` · `/api/blockers` · `/api/fastq-capped` · `/api/fastq-harvest`

## Still open

1. Syd dromedary growth root-cause (not just AI mouth)  
2. wetSpring UniBin on Linux  
3. `GAIA_FETCH_FASTQ=1` when disk OK  
4. Kevin Mercor apply  
