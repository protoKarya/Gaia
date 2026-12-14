# HANDOFF — Wave K execute · 2026-12-13

Kevin handles Mercor registration/apply. Over-agent executed the rest per Basalt Wave K review.

## Done

| Item | Evidence |
|---|---|
| Syd thin-mouth | tower + Ollama stopped/disabled; keep dromedary+hud+tend+smtp · `data/gut/syd-thin-mouth-*.json` on Willis |
| Fossil `:8795` | masked sentinel unit |
| Peer reduce-to-1 | `willis_tend.py` Syd-only; peers `# HOLD_7D` · backup + `willis-peer-reduce-hold.json` |
| LiTHIUM topology | `protoKarya/LiTHIUM/TOPOLOGY.md` |
| primalSpring | **PRESENT** `N:\Gaia\primalSpring` (not recreated) |
| Spring dry-probe | 8 springs · 292 methods · `validation/out/spring_surface_probe.json` |
| Isolation negatives | 3/3 deny · `data/gut/lithium-isolation-negatives.json` |
| Capped E2E | bioinformatics `cargo run -- run` · `ref_ok` · FASTQ/DADA2 **blocked** |
| HUD suite | `/api/lithium` `suite=full` · 4 `lithium-*` labs in `live-labs.json` · experiment run posted |
| Version honesty | `/api/version` includes `catalog_sha16` + `lithium_suite` (local + Willis) |

## Still true / next

- Syd RAM still dominated by **dromedary ~2.2 GiB** — thin-mouth law kept the door; further dromedary slim is a separate window.
- FASTQ/DADA2: evolve **wetSpring**, never duplicate in LiTHIUM.
- `$/kWh` unknown.
- Observe peer HOLD ≥7 days before any peer destroy.
- Kevin: Mercor apply when ready (scope note already written).

## Commands

```bash
python protoKarya/LiTHIUM/scripts/spring_surface_probe.py
python protoKarya/LiTHIUM/scripts/isolation_negative_tests.py
cargo run --manifest-path protoKarya/LiTHIUM/Cargo.toml -- run
curl -s http://127.0.0.1:8095/api/lithium
curl -s http://127.0.0.1:8095/api/experiments
```
