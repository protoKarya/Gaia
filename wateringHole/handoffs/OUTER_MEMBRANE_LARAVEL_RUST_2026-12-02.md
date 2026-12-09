# outerMembrane execute · Laravel Rust · 2026-12-02

**Path:** `C:\DEVELOPMENT\FORGE\ecoPrimals\outerMembrane`  
**Upstream:** `laravel/rust` (remote `laravel-upstream`) · crate `laravel-rust` 0.1.4  
**Role:** Outer layer between **HUD ↔ GitHub visit** and **Willis ↔ CF probe**

## Topology (lawful)

```
GitHub Pages (visit) ←── /visit ── outerMembrane :8105 ── /live ──→ hud.primals.eco (Fool)
                              │
                              ├── /api/outer/chiasm  (Pages vs live)
                              └── /api/outer/willis  (loopback :8095)

CF Flexible ──→ dromedary ──→ gaia-hud :8095     ← HUD home (unchanged)
CF (later)   ──→ outer.primals.eco grey A ──→ :8105  ← named shelf only
```

**Does not** replace `hud.primals.eco`, dromedary, or gaia-hud. No Pages orange CNAME.

## Doors

| Path | Job |
|------|-----|
| `/` | desk |
| `/visit` | → `ecoprimals.github.io/hud/` |
| `/live` | → `hud.primals.eco` |
| `/dual` | → Dual IDE |
| `/api/outer/law` | JSON law |
| `/api/outer/chiasm` | visit/live/dual probe |
| `/api/outer/willis` | loopback gaia-hud |
| `/up` | health |

## Run

```bash
cd FORGE/ecoPrimals/outerMembrane
cargo run -- serve --host 127.0.0.1 --port 8105
```

Willis deploy (next): rsync tree → `/opt/FORGE/ecoPrimals/outerMembrane`, systemd `outer-membrane` on `127.0.0.1:8105`, DNS `outer.primals.eco` grey A when stamped.

## Status

- Local desk: http://127.0.0.1:8105 (dev serve)
- Willis: systemd outer-membrane on 127.0.0.1:8105 · **live**
- dromedary: `outer.primals.eco` → `:8105` · **stamped 2026-12-04**
- DNS outer.primals.eco grey A/AAAA → Willis · **GREY (proxied=false) 2026-12-04** — pushes CF off this mouth
- See `OUTER_INTRA_PUSH_CF_AWAY_2026-12-04.md`

