# Local agentic proof first · gaps · Cursor-class OSINT · 2026-12-09

**Law:** Cursor = **capstone**. Finish **proof of agentic tasks on local** before wiring Cursor as over-agent consumer.

## Stack we already have

| Layer | Piece | State |
|---|---|---|
| Mouth (OpenAI) | ATOMIC `:7780/v1` | UP · 65 models |
| Mouth (Ollama tools) | Fleet `:11435` / Polaris `:11434` | UP · `/api/chat` answers |
| Hands | `gaia-hands.exe` (`gaia_agent` MCP + CLI `agent`) | Binary on nest |
| Senses | squirrel / membrane-lens MCP | Configured |
| Media | Comfy + Sulphur | Proven (π-body stills+video) |
| Shell (messy) | VS Code / GaiaIDE + Cline | LIVE but heavy |
| Capstone | Cursor → MCP `gaia_agent` | MCP retargeted; needs reload + proof |

## What we still need (gaps)

1. **Green proof harness** — one scripted task: list/read/report → exit 0 with filenames (no empty model reply).
2. **Reliable tool-calling tongue** — `gaia-tissue-code:*` / some qwen paths return empty visible content; pin a model that finishes agent loops (`qwen3:8b` or `hermes4:14b` once proven).
3. **gaia-hands → Fleet only** — done in `.cursor/mcp.json` (`OLLAMA_HOST=:11435`); keep ATOMIC for OpenAI drinkers only.
4. **MCP green in Cursor** — Settings → MCP reload `gaia` (capstone after #1–2).
5. **Non-messy local shell** — out-of-box Cursor-like UX without VS Code sprawl (see OSINT below).
6. **Optional:** ACP bridge so Zed/OpenCode drink same ATOMIC tip; not blocking proof.

## Proof order (do this before Cursor habit)

```
1. Fleet /api/chat says hello with pinned model
2. gaia-hands.exe agent "list …" → real filenames
3. gaia-hands.exe agent oxidize=false "read X summarize"
4. Then Cursor MCP gaia_agent same task
```

### EXECUTED 2026-12-09

| Try | Result |
|---|---|
| Fleet `:11435` + `qwen3:8b` | **FAIL** · `fleet route failed: timed out` |
| Polaris `:11434` + `hermes4:14b` | **PASS** · `list_dir` → both `gaia_3body_*.mp4` (~19s) |

Pin for now: `OLLAMA_HOST=http://127.0.0.1:11434` · `GAIA_MODEL=hermes4:14b` (mcp.json updated). Stamp: `data/gut/local-agentic-proof-2026-12-09.json`.

## OSINT · out-of-box like Cursor, designed for local AI

VS Code is messy because the **shell is VS Code** and the **agent is a plugin**. Hobbyist/community better fits:

| Rank | Project | Why for Gaia | Trade |
|---|---|---|---|
| **1** | **[Zed](https://zed.dev)** (GPL-3 · Rust) | Already winged + ATOMIC settings on desk. Native Agent Panel · Ollama / OpenAI-compat. Cleanest “editor that is the product.” | Fewer VS Code extensions |
| **1b** | **[Unaligned IDE](https://github.com/UnalignedSA/unaligned-ide)** | GPL Zed fork · sovereign posture | Win still experimental |
| **2** | **[OpenCursor](https://github.com/noah-thing/open-cursor)** | Code-OSS fork that *feels* like Cursor (Cmd+K/L, Tab, agent, MCP, checkpoints) · first-class Ollama / OpenAI-compat / “run model on this computer” | Young · still Electron/VS Code DNA |
| **3** | **[Goose](https://block.github.io/goose/)** (Apache) | Desktop+CLI agent · Ollama/LM Studio · not VS Code | Not a full IDE |
| **4** | **OpenCode** (MIT) | Terminal/desktop agent · ACP into Zed · local providers | Terminal-first |
| **5** | **Aider** | Git-aware terminal agent · proven local | No IDE chrome |
| **6** | **Cline** (current) | Best *in* VS Code for local OpenAI tip | Keeps VS Code mess |
| **7** | **SideCar** | VS Code ext tuned for weak local tool-call repair | Still VS Code |
| ✗ | Void | Archived | Skip |
| ✗ | Continue | Repo read-only / Cursor-acquired | FIM fossil only |
| watch | CortexIDE · LocalCode | Young Cursor-alikes | License/maturity TBD |

### Steal pattern (everyone converges)

`Editor or TUI` + `OpenAI-compat or Ollama /api/chat` + `agent loop with diffs` + `optional MCP`  
— not “make Cursor Override point at localhost.”

### Gaia recommendation

| Phase | Shell | Agent brain |
|---|---|---|
| **Now (proof)** | Terminal: `gaia-hands agent` + Aider/OpenCode | Fleet `:11435` |
| **Local daily** | **Zed** (already installed) or OpenCursor if dogfood wins | ATOMIC `:7780` + Fleet |
| **Capstone** | Cursor over-agent | MCP `gaia_agent` → same Fleet |

Do **not** expand VS Code plugins to chase Cursor feel. Expand **Zed / OpenCursor / gaia-hands proof**.

## One line

**Prove gaia-hands on Fleet first; then Zed/OpenCursor as local Cursor-class shell; Cursor last as over-agent capstone.**
