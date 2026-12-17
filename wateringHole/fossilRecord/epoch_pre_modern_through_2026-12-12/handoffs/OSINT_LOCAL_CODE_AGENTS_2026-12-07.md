# OSINT · hobbyist local → full code agents · 2026-12-07

Water-lock pour: Reddit / LocalLLaMA / harness blogs. What others solved that GaiaIDE can steal.

## Landscape (late 2026)

| Piece | What hobbyists converged on | Gaia note |
|---|---|---|
| **Mouth** | One local OpenAI-compat tip (Ollama / llama.cpp / LM Studio) | We have ATOMIC `:7780` → fleet → COLISEUM — keep this |
| **Agent (IDE)** | **Cline** (active) · Continue **frozen** (joined Cursor / read-only) | Prefer **Cline + Kilo** as agent; Continue = autocomplete/chat until break |
| **Autocomplete** | Separate small FIM model (1.5B–7B coder) | Split: 14b/tissue chat · small FIM complete |
| **Terminal agent** | **OpenCode** (hot) · **Aider** (diff-based, small-GPU friendly) | Wire OpenCode + Aider to ATOMIC tip |
| **Fork editors** | Void archived · Zed native AI · don’t bet on forks | Stay VS Code shell → GaiaIDE brand |
| **Roo** | Shut down May 2026 | Don’t deepen Roo |

## Patterns that actually work

1. **Split roles** — chat/agent ≠ autocomplete ≠ embed. One big model for agent; tiny FIM for tabs.
2. **Compact prompts** — Cline “Compact Prompt” ~90% smaller system prompt so local 14B can tool-call.
3. **Approval gate** — Plan → Act → diff checkpoints (Cline). Don’t full-auto local models.
4. **Diff edits > tool spam for small models** — Aider’s text diff beats native tools on weak GPUs.
5. **Context discipline** — short tasks; new chat when window fills; `num_ctx` 16k–32k for tools.
6. **Harness ≠ model** — Cursor/Claude quality is harness loop + gate + tools; local wins privacy, loses planning unless harness is tight.
7. **MCP** — OpenCode/Cline path: tools rebuilt per turn; don’t dump whole MCP zoo into every prompt.
8. **Stable tip** — everyone fights “wrong port / dead ollama”; one drawbridge (our ATOMIC) is the right answer.

## Steal for GaiaIDE redox — EXECUTED 2026-12-07

1. **Agent primary = Cline** → tip card `IDE/ready/cline-roo-atomic.txt` (OpenAI-compat `:7780/v1` · Compact ON)
2. **Continue = FIM only** · `qwen2.5-coder:1.5b` (7b fallback) via ATOMIC
3. **Kilo** secondary (installed)
4. **Aider** wrapper `%\LOCALAPPDATA%\Gaia\bin\gaia-aider.cmd`
5. **OpenCode** 1.19.6 installed · `~/.config/opencode/opencode.json` → ATOMIC
6. **Copilot OFF** in user + workspace settings
7. **FIM 1.5b** pulled on coliseum · forge tissue also live

Re-run: `.\IDE\bin\wire-gaiaide-agents.ps1`  
Nucleus: `.\IDE\bin\start-nucleus-atomic.ps1`

## Sources
- https://runitlocal.io/learn/local-coding-assistant-in-vs-code
- https://awesomeosai.com/self-hosted/coding-assistant
- https://llmconfigurator.com/en/blog/best-agent-harness-for-local-llms
- https://loams.dev/blog/coding-agent-harnesses
- https://www.reddit.com/r/LocalLLaMA/comments/1tmhypf/best_ai_agent_for_coding_locally/
- https://safeguard.sh/resources/blog/continue-dev-alternatives
