# HUD local-agent map

**Basalt tip:** `http://127.0.0.1:18080/v1` · model `openai/qwen3.6`  
**Aider:** `gaia/sovereign-local/scripts/local-agent-basalt.ps1` from `primals/gaia-hud-rs` with `--subtree-only`  
**Live face:** https://hud.primals.eco/  
**Sources:** `living_shells.rs` · `living_organs.rs` · `self_walk.rs`

## Orientation

`hud.primals.eco` root **DISSOLVES** into a Klein fold: face above the horizon, **π BODY** below (SELF FootPrint GIS + bingoCube). Gaia is the flyBrain; this HUD is the compound eye; **nestgate.io** is the fly BODY. SELF FootPrint is organism GIS — not World Earth (`footprint.primals.eco`).

## Explore paths (primary)

| Where | Shell / route | Kevin sees |
|---|---|---|
| https://hud.primals.eco/ | `dissolve` | Klein fold · land/water links · SELF FP below |
| `/senses` (aliases: hud, neural, …) | `senses` | Compound eye · BRAIN/EYE/BODY · ommatidia tabs |
| `/flybrain` | `flybrain` | NPU / Animat flyBrain desk |
| `/bingo` | `bingo` | bingoCube gaze |
| https://nestgate.io/ | body tip | THROUGH · rooms under `/play` |
| https://primals.eco/ | land (organ JSON) | Landing above water |
| https://water.primals.eco/ | water | Intake / below land |
| `/university` | `university` | FOREHEAD campus |
| `/detroit` · tuebor tips | `detroit` / `tuebor` | Wide body · tail |

Other core shells (from `render_core_shell`): `paintings`, `play`, `nestgate`, `signal`, `atlas`, `tube`, `anchor`, `mirror`, `404`, …

## Host aliases that matter

| Host / path | Maps to |
|---|---|
| `hud.primals.eco` empty | `dissolve` |
| `hud.home.*` empty | `senses` |
| `primals.eco` empty | `primals` |
| `nestgate.io` `/play` | `play` |
| Many GIS/desk paths | collapse → `senses` |

## Recommended 5-stop walk

1. **land** — https://primals.eco/  
2. **dissolve** — https://hud.primals.eco/ (fold Klein ↓)  
3. **eye** — https://hud.primals.eco/senses (EYE LIVE tab)  
4. **body** — https://nestgate.io/ then `/play`  
5. **SELF FP** — dissolve lower pane or `/senses#self-fp` (not World Earth)
6. **Left foot corpus GIS** — desk `http://127.0.0.1:8097/left-foot/`
7. **Right foot globe GIS** — `https://footprint.primals.eco/footprint/?view=globe` or desk `http://127.0.0.1:8097/footprint/?view=globe`
8. **Clutch graph** — desk `http://127.0.0.1:8097/clutch/` · JSON `http://127.0.0.1:8097/graph.json`
9. **Page clutch** — desk `http://127.0.0.1:8097/page-clutch/` · JSON `http://127.0.0.1:8097/api/pages.json`
10. **Local walk pack** — `http://127.0.0.1:8097/walk.json`

## Files to open when coding chrome

| Job | File |
|---|---|
| Shell HTML / slug match | `src/living_shells.rs` |
| Host → slug routing | `src/living_organs.rs` |
| SELF walker nodes | `src/self_walk.rs` |
| Desk JS (emitted) | `static/js/redox/emitted/*` (klein-fold, self-footprint, petal-tongue-hud) |

## Agent notes

- Prefer **subtree** `primals/gaia-hud-rs` — do not map whole Gaia monorepo.  
- Do **not** paste shell HTML into chat; `living_shells.rs` is huge.  
- Basalt default context was 8192 — raise `max-context` in `basalt_config.json` for multi-file HUD work.  
- Use `--no-browser` and avoid embedding live HUD URLs in prompts to prevent scraping when context is tight.
