# HANDOFF — protoKarya/LiTHIUM · 2026-12-13

## Established

- Nest path: `protoKarya/LiTHIUM`
- GitHub: `https://github.com/protoKarya/LiTHIUM` (exact capitalization)
- License: AGPL-3.0-or-later
- Identity: applied protoKarya package — **not** a primal/Spring/Gaia/HUD

## Acceptance

| # | Criterion | Evidence |
|---|---|---|
| 1 | Repo established | protoKarya/LiTHIUM |
| 2 | Springs discovered | carries Wave J harvest via HUD `/api/spring-capabilities` |
| 3 | One working package | `packages/bioinformatics` |
| 4 | Local AI-assisted | optional qwen3:8b report |
| 5 | Cross-gate composition | `/api/capability-place` when HUD up |
| 6 | Reference validation | Shannon ln(4) · `cargo test` + runner |
| 7 | Reproducible deliverable | `validation/out/*` |
| 8 | HUD discovery | `/api/lithium` |
| 9 | Resource accounting | `elapsed_s` in results |
| 10 | Workspace isolation | client artifacts stay under Gaia client-workspaces when copied |
| 11 | Blockers | below |

## Blockers

- Full wetSpring DADA2/FASTQ not in v0.1 runner
- primalSpring tree still missing under gardens/springs
- `$/kWh` / wall power unresolved
- No autonomous Mercor/Kolabtree submit (by law)
- LiTHIUM may live inside Gaia nest mirror until standalone clone workflows settle

## Run

```bash
cd protoKarya/LiTHIUM
cargo test
cargo run -- run
```
