# MISE EN PLACE · LOCAL-ONLY AI coding IDE · OSINT → amalgam · 2026-12-05

**Question:** Others have solved LOCAL ONLY IDE for AI coding — learn + amalgam with **squirrel MCP** + **Tower ATOMIC** (`:7780`).  
**Law:** LOCAL dogfood first · Cursor Ultra = BIG BROTHER · left foot 7780 · right foot 80 · loca.lt ≠ foot.

---

## 1. OSINT · who already solved “local AI in the editor”

| Project | License / shape | How LOCAL works | Steal / skip |
|---|---|---|---|
| **Continue.dev** | Apache-2.0 · VS Code + JetBrains ext | OpenAI-compat → Ollama/vLLM (`apiBase` + model) | **Steal** config shape · drop-in on our VS Code / gaia-ide host |
| **Cline / Roo Code** | OSS VS Code agents | Custom OpenAI base URL + tools | Steal agent-loop patterns · heavier than we need day-1 |
| **Aider** | Apache-2.0 · CLI | `OPENAI_API_BASE` → local · git-aware edits | Steal for terminal lane · pairs with squirrel |
| **TabbyML** | Apache-2.0 · self-host server | Completions server beside IDE | Optional later · not required if Ollama+fleet exists |
| **Void** | OSS Cursor-class fork | Local models first-class | Watch / learn UX · **don’t fork Cursor today** |
| **Zed** | OSS native editor | Can point at local OpenAI-compat | Optional shell · not our metal path |
| **LM Studio / Ollama desktop** | apps | Expose `/v1` · any client | We already have biomeGate+fleet |
| **Cody / Copilot local** | vendor | Mixed local/cloud | Skip as house — vendor leash |
| **Gaia openIDE (our fossil)** | wave 222 | PATH2 = Code OSS + Continue · PATH3 = gaiaCursor fork · MCP squirrel | **Already our roadmap** — execute PATH2 now, PATH3 later |

**Pattern everyone converges on:**  
`Editor shell` + `OpenAI-compatible /v1` + `optional MCP tools` — **not** “replace Cursor’s Override UI.”

---

## 2. Our ingredients (already on the lot)

| Piece | Where | Role |
|---|---|---|
| **LEFT foot ATOMIC** | `http://127.0.0.1:7780/v1` | songBird drawbridge → fleet → biomeGate |
| **Fleet** | `:11435` | multi-gate roster |
| **HEART** | `.114:11434` | tissues `gaia-tissue-*:DATE` |
| **gaia-ide** | `:3142` · `Local\Gaia\bin\gaia-ide.exe` | OUR desk (i0) |
| **HUD** | `:8795/senses` | organism window |
| **squirrel MCP** | `membrane-lens.py` in `.cursor/mcp.json` | membrane / neutron / arena tools |
| **gaia-hands MCP** | `gaia-hands.exe mcp` | file/tools agent surface |
| **VS Code** | installed | host for Continue (PATH2) |
| **Cursor** | installed | BIG BROTHER turbo only |

**Gap:** squirrel + gaia MCP still env’d to `:11434` (desk/heart direct), not left foot `:7780`. Continue not installed (no `~/.continue` yet).

---

## 3. Amalgam diagram (LOCAL ONLY)

```
┌─────────────────────────────────────────────────────────┐
│  SHELLS (pick one or both)                              │
│   gaia-ide :3142     VS Code + Continue.dev             │
│   HUD :8795          (see / prove · not primary edit)   │
└─────────────┬───────────────────────────┬───────────────┘
              │ OpenAI /v1                │ MCP stdio
              ▼                           ▼
     LEFT FOOT :7780              squirrel + gaia-hands
     songBird drawbridge          LOCAL_AI_ENDPOINT=:7780
              │
              ▼
         fleet :11435
              │
              ▼
      biomeGate HEART :11434
         gaia-tissue-*:DATE

Cursor Ultra ──(optional)──► cloud BIG BROTHER  (useOpenAIKey=false)
```

---

## 4. Mise en place checklist

### A. Tower (done / keep green)
- [x] `water_tower_interphase.ps1 -NoNanowire` → ATOMIC `:7780`
- [x] Prove `LOCAL_ONLY_OK` / `ATOMIC_STABLE`
- [ ] Sibling: keep fleet from wedging

### B. Retarget MCP → left foot (next execute)
Point both MCP servers at Tower ATOMIC:
```
LOCAL_AI_ENDPOINT=http://127.0.0.1:7780
OPENAI_BASE_URL=http://127.0.0.1:7780/v1
OPENAI_API_KEY=ollama
GAIA_MODEL=gaia-tissue-code:2026-12-05
```
Files: `~/.cursor/mcp.json` · `Gaia/.cursor/mcp.json`  
(Keep OpenRouter key file for *online* squirrel lane — dogfood local first.)

### C. Continue.dev on VS Code (PATH2 — learn from others)
1. VS Code → install extension **Continue**
2. Config `~/.continue/config.json` (seed below) → `apiBase: http://127.0.0.1:7780/v1`
3. Model: `gaia-tissue-code:2026-12-05`
4. Optional: add MCP to Continue when their MCP support matches squirrel

### D. gaia-ide :3142
- Wire any OpenAI-compat / chat setting to same `:7780/v1` (parity with Continue)
- Don’t force Cursor Override

### E. Cursor = BIG BROTHER only
- [x] `useOpenAIKey=false` restamped
- Ultra models when stuck · house work in gaia-ide / Continue / CLI aider

### F. Later (not today)
- `ai.primals.eco/v1` when dromedary origin serves drawbridge JSON (right foot → left foot)
- Void / gaiaCursor PATH3 only if PATH2 + MCP feel too small
- Tabby if we want dedicated completion server beside Ollama

---

## 5. Seed · Continue config (PATH2)

`runtime/continue-gaia-atomic.config.json` → copy to `%USERPROFILE%\.continue\config.json`:

```json
{
  "models": [{
    "title": "Gaia Tower ATOMIC",
    "provider": "openai",
    "model": "gaia-tissue-code:2026-12-05",
    "apiBase": "http://127.0.0.1:7780/v1",
    "apiKey": "ollama"
  }],
  "tabAutocompleteModel": {
    "title": "Gaia Heart complete",
    "provider": "openai",
    "model": "gaia-tissue-code:2026-12-05",
    "apiBase": "http://127.0.0.1:7780/v1",
    "apiKey": "ollama"
  }
}
```

---

## 6. One-liner

> Others solved LOCAL IDE AI with **OpenAI-compat + editor extension/CLI** (Continue/Aider/Cline). We amalgam **that pattern** onto **left foot :7780** + **squirrel/gaia MCP**, keep **gaia-ide**, leave **Cursor as BIG BROTHER** — no Override fight, no fake-Cursor fork today.
