# Multi-backend · cost router stays LOCAL · 2026-12-07

## Intent

Cursor **paid** (Grok / Ultra / Claude in the picker) is useful turbo.  
LAN HPC (ATOMIC → fleet → biomegate COLISEUM) is the **default FLOP pool**.  
Routing decisions live **in this desk / over-agent / house rules** — not in a cloud gateway that “picks a model for you” on every token.  
Focus = **cost**, not threat theater.

## Three backends (one organism)

| ID | Mouth | $ | Role |
|---|---|---|---|
| **B0 FREE HPC** | MCP `gaia_agent` → ATOMIC `:7780` → biomegate COLISEUM | **0** | Bulk read/search/draft/OSINT/oxidize |
| **B1 PAID TURBO** | Cursor picker (Grok / Ultra / …) | **paid** | Plan, decide, hard reasoning, final knit |
| **B2 FREE DESK** | GaiaIDE / Cline → ATOMIC direct | **0** | Long Act loops with no Grok at all |

Kevin can keep **B1** as the chat face. That does **not** mean every subtast burns B1 tokens.

## Cost router (local law)

```
User asks
   │
   ▼
Over-agent (B1 Grok) — cheap control plane: classify the work
   │
   ├─ bulk / local / search / draft / “ask Gaia” ──► B0 gaia_agent (FREE)
   ├─ hard plan / judgment / multi-constraint ───► stay on B1 (PAID, short)
   └─ long code Act with no cloud needed ───────► hand to B2 Cline/GaiaIDE
```

**Leak to wider web (cost sense):** every subtast that *could* be B0 but stays in the Grok turn burns subscription/tokens.  
**Local routing:** the over-agent *chooses* B0 via MCP before spending B1 context on grunt work.

No Override OpenAI Base URL. No cloud “smart router.” The router **is** the over-agent + `.cursor/rules/water-subagent-not-over.mdc`.

## What “tie it in” means in practice

1. **Chat face** = Grok (B1) — fine, paid PADI backend.
2. **Default subtast** = `gaia_agent` model `gaia-tissue-code:2026-12-07` (B0).
3. **MCP** = squirrel + gaia-hands stay on LAN (`:7780`) — tool traffic doesn’t need cloud model.
4. **WAN AI tip** (`ai.primals.eco`) = later drink of **same** COLISEUM (still *our* metal), not OpenAI.
5. **Receipt** = `data/gut/cost-optimizer-lane.json` · FREE lane amalgam already stamps local mouth.

## Anti-patterns (cost)

| Do | Don’t |
|---|---|
| Grok plans → water executes | Paste whole trees into Grok for “summarize” |
| One short B1 turn after B0 report | Re-run the same search on B1 |
| Cline/ATOMIC for hour-long Act | Leave Ultra on Autopilot for file walks |
| Keep picker on Grok, burn FLOPs on `.114` | Flip Override to local (breaks over-agent) |

## One line

**Multi-backend = B1 paid brain + B0 local muscle; the switch is local (over-agent + house rule), so grunt work never wanders onto the paid meter.**
