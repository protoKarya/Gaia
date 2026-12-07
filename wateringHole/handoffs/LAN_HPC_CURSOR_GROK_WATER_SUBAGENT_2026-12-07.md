# LAN HPC · Cursor Grok over-agent · MY backend as subagents · 2026-12-07

## Verdict

**Yes — local Cursor with Grok can use MY AI backend as subagents.**  
Not via Cursor’s native Task/subagent model picker (custom OpenAI base URL is silently ignored there).  
**Via MCP `gaia_agent` → ATOMIC `:7780` → fleet → biomegate COLISEUM.** That *is* the LAN HPC worker.

## Live prove (this desk · now)

| Mouth | State |
|---|---|
| ATOMIC `127.0.0.1:7780/v1/models` | **200** · ~62 models |
| Fleet `127.0.0.1:11435/v1/models` | **200** · ~62 |
| biomegate COLISEUM `.114:11434` | **200** · ~12 tags / OpenAI `/v1` |
| MCP `gaia_agent` · `gaia-tissue-code:2026-12-07` | **answered** · identity = water hands, not over-agent |

## Stack (knit)

```
Kevin ↔ Cursor Agent (Grok / Auto / Ultra)     = OVER-AGENT · plan · decide · review
         │
         │  MCP tool call (not Task model=local)
         ▼
   user-gaia · gaia_agent                       = WATER SUBAGENT · FREE · 0 cloud $
         │
         ▼
   ATOMIC songBird :7780/v1                     = LAN HPC MOUTH
         │
         ├─ fleet :11435                        = east / biome / polaris union
         └─ biomegate COLISEUM :11434           = always-on heart (3090) · AI provider
```

House law already said this (`.cursor/rules/water-subagent-not-over.mdc` + `LAYERED_AI_PROVIDER_BIOMEGATE_LAW`).  
This redox **names it HPC**: biomegate+fleet = our datacenter; Cursor cloud = turbo only.

## What does NOT work (don’t chase)

| Temptation | Why no |
|---|---|
| Override OpenAI Base URL → `:7780` for house Cursor | Dead ferry / 503 · breaks over-agent |
| Task subagent “model = gaia-tissue-…” | Cursor ignores custom base URL on subagent spawn |
| Making local Gaia the *main* chat model | Over-agent must stay Cursor picker (Grok et al.) |
| New cron / new mushroom | 0 cron · 0 mushroom · knit existing mouths |

## How Kevin uses it day-to-day

1. Open Cursor Agent with **Grok** (or Auto) as over-agent.
2. Ask for bulk / local / search / draft / OSINT / “ask Gaia…” work.
3. Over-agent **must** call MCP **`gaia_agent`** (`user-gaia`) with:
   - `model=gaia-tissue-code:2026-12-07`
   - `oxidize=false` unless Kevin wants water to write
4. Grok keeps strategy + final answer; water burns LAN FLOPs.
5. If water down → `scripts/gaian/water_tower_interphase.ps1` — never flip Override.

## LAN as HPC / datacenter (redox map)

| Node | HPC role |
|---|---|
| **biomegate** `.114` | Always-on **COLISEUM heart** · provider for LAN + (soon) WAN tip |
| **ATOMIC** `:7780` | Mouth / scheduler · fleet failover |
| **Fleet** `:11435` | Union of gate Ollamas |
| **northGate** `.147` | Flagship forge (5090) · dogfood winners → heart |
| **ironGate** / **eastGate** | Extra VRAM/CPU workers on fleet |
| **Willis + `ai.primals.eco`** | WAN membrane to same heart (L3 — still next redox for JSON `/v1`) |

Twin compute: chair dogfoods · heart serves · see `TWIN_COMPUTE_NORTHGATE_BIOMEGATE_2026-12-07.md`.

## Next knit (ordered · no new cron)

1. **Cursor habit** — over-agent always prefers `gaia_agent` for subtasts (rule tightened).
2. **Heart drawbridge** — biomegate songBird `:7780` → local `:11434` if not already.
3. **L3 prove** — `https://ai.primals.eco/v1/models` → JSON (campus drink of same HPC).
4. **Optional** — second MCP tool `hpc_fanout` (read-only) that fans one task across coliseum + northGate; only if single `gaia_agent` saturates.
5. **GaiaIDE / Cline** stay direct ATOMIC drinkers for FREE-only desk (no Grok required).

## One line

**Grok orchestrates; biomegate COLISEUM works; MCP `gaia_agent` is the Cursor↔HPC subagent bridge — not Override, not Task model=local.**
