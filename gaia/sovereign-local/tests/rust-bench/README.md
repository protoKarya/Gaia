# Rust agent benchmark (bounded)

**Law:** same local model · same isolated worktree · same acceptance tests · **zero** external inference.

## Fixture

- Worktree: copy or `git worktree add` under this folder only — never whole mesh.  
- Task: fix deliberate failing unit test in `fixture/` (small feature / bug).  
- Model: `gaia-tissue-code:2026-12-07` via Fleet `http://127.0.0.1:11435/v1`.  
- Agents: Aider 0.86.x · OpenCode 1.19.x · same prompt file `PROMPT.md`.

## Metrics to record (`results/rust-bench-002.json`)

| Metric | |
|---|---|
| Prompt processing latency | |
| Tokens / sec | |
| Tool-call success / invalid | |
| `cargo test` result | |
| Patch scope (files / LOC) | |
| Human interventions | |
| Peak memory | |
| Time to green | |
| External inference requests | **must be 0** |

## Status

Scaffold only this stamp — run when Kevin schedules a quiet GPU window (avoid gaming contention; or use biomeGate via fleet prio1).
