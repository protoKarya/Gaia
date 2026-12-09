# Sovereign Cursor-class hunt · free · prefer GPL + Rust · 2026-12-07

**Desk law:** keep **Cline** on GaiaIDE (VS Code) until something clearly better + sovereign shows itself. Continue = FIM only.

## Ranking (out-of-box ≈ Cursor, run our mouth)

| Rank | Project | License | Metal | Local mouth | Ready? | Verdict for Gaia |
|---|---|---|---|---|---|---|
| **1** | **[Zed](https://zed.dev)** | **GPL-3** (+ Apache crates) | **Rust** native | Ollama / llama.cpp / LM Studio / OpenAI-compat | **YES** — Agent Panel ships | **Best watch / optional shell.** Point at ATOMIC or Ollama. Lose VS Code extensions (Cline/Kilo/rust-analyzer marketplace path). |
| **2** | **[Unaligned IDE](https://github.com/UnalignedSA/unaligned-ide)** | **GPL-3** | **Rust** (Zed fork) | Ollama / LM Studio / llama.cpp / OpenAI-compat | Pre-release · Win experimental | **GPL sovereign fork** — dogfood when Win build stable. Same metal as Zed. |
| **3** | GaiaIDE = **VS Code + Cline** | MIT shell + Apache Cline | Electron | ATOMIC `:7780` | **LIVE now** | **Stay here** until Zed/Unaligned beats Cline on local tool loops *and* we accept losing VS Code ext ecosystem. |
| **4** | **[LocalCode](https://github.com/Svetozar-Technologies/LocalCode)** | MIT (not GPL) | Tauri **Rust** + Monaco | Ollama / llama.cpp | Young | Interesting memory engine · skip GPL preference · watch. |
| **5** | Eclipse **Theia** + Theia AI | EPL-2 | TS | Ollama / OpenAI-compat + MCP | Configurable | Not Rust · setup-heavy · optional later. |
| ✗ | **Void** | Apache | VS Code fork | any | **ARCHIVED Jun 2026** | Do not bet / don’t fork. |
| ✗ | Copilot / Cursor binary | proprietary | — | cloud | — | Not sovereign. |

## What “better than Cline” must prove
1. Local OpenAI-compat tip (ATOMIC / coliseum) without account wall.
2. Agent edit + approval / diff review (not YOLO-only).
3. MCP or equivalent tool surface (or clear path to squirrel).
4. Prefer **GPL** + **Rust** (Zed / Unaligned win this).
5. Windows desk usable (chair is Win) — Unaligned still experimental here.
6. Net win over GaiaIDE ext stack (Cline+Kilo+Continue+MCP already paid the setup cost).

## Redox path (this chair)
```
.\IDE\bin\redox-gaiaide.ps1          # Cline + FIM + lean VS Code
.\IDE\bin\cut-vscode-unused.ps1      # already lean
.\IDE\bin\wire-gaiaide-agents.ps1    # agent wire
```

## EXECUTED mise 2026-12-07
- winget: `ZedIndustries.Zed` **1.31.0** → `%LOCALAPPDATA%\Programs\Zed\Zed.exe`
- settings: `%APPDATA%\Zed\settings.json` (seed `IDE/ready/zed.settings.json`)
  - `gaia_atomic` → `http://127.0.0.1:7780/v1` · tip + qwen3.8:27b
  - `gaia_coliseum` → `.114:11434/v1`
  - `ollama` → `127.0.0.1:11434` auto_discover
- launch: `.\IDE\bin\mise-zed.ps1 -Open` · shim `gaia-zed.cmd`
- tip: `IDE/ready/zed-atomic.txt` · receipt `data/gut/mise-zed-2026-12-07.json`
- **Cline still primary** on GaiaIDE until Zed wins a dogfood task.

## Anti-goals
- No Void resurrection
- No PATH3 gaiaCursor fork while PATH2 works
- No Copilot as “sovereign”
- No switching metal on a pre-release Windows build alone
