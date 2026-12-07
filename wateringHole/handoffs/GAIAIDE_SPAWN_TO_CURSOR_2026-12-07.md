# GaiaIDE · spawn-to-cursor · 2026-12-07

## Proof (all local, all 200)
| Mouth | Probe | Result |
|---|---|---|
| :7780 songBird ATOMIC | GET `http://127.0.0.1:7780/v1/models` | **200** · fleet union (`gaia-tissue-*`, qwen2.5-coder:14b, mistral-nemo:12b) · pid 15792 LISTEN |
| :11435 fleet proxy | GET `http://127.0.0.1:11435/v1/models` | **200** · owned gaia-fleet (eastGate/biomeGate/polarisLocal) |
| .114:11434 biomegate COLISEUM | GET `http://192.168.4.114:11434/v1/models` + `/api/tags` | **200/200** · `gaia-tissue-code:2026-12-07` pinned (never latest) |

MCP: `squirrel.exe` present (`%LOCALAPPDATA%\Gaia\bin`) · `gaia-hands.exe` **running (pid 31116)** · squirrel hub `127.0.0.1:11438` via `IDE/bin/start-squirrel-atomic.ps1`.

## Cursor sibling (spawned)
- `%APPDATA%\Cursor\User\settings.json` **present** + `globalStorage/state.vscdb` **present** → FREE-lane amalgam executed (`IDE/bin/amalgam-cursor-vscode.ps1 -Lane free`): `cursor.local.ollamaUrl=127.0.0.1:7780` · `localOnly=true` · `useOpenAIKey=false` · receipt → `runtime/gaia-lane-receipt.json` + `data/gut/cost-optimizer-lane.json`.
- Stamp: `data/gut/gaiaide-spawn-to-cursor.json`.

## 5 next edits — make VS Code feel like Cursor
1. **Agent sidebar always on** — wire VS Code's AI Chat panel (Opilot/Continue) to `127.0.0.1:7780/v1` with agentic tool-loop enabled (`chat.agent.enabled` + `chat.mcp.enabled` already set in FREE lane) so chat can read/search/edit files without leaving the pane — the Cursor composer feel.
2. **Edit/Apply loop** — add a *Gaia Apply* command + gutter diff accept/reject that takes any agent edit block and applies it as a reviewable inline diff (Cline/Continue `edit` action + `gitlens` stage), so the model edits, human approves, nothing auto-commits.
3. **MCP always-on** — `squirrel membrane-lens` + `gaia-hands` registered in `.vscode/mcp.json` and `.cursor/mcp.json`, auto-connected at window start with a status-bar dot; squirrel hub (11438) kept as the internal hub — no per-session toggling, no cloud MCP defaults.
4. **Local-only guarantee** — pin all `gaia.*` bases to `127.0.0.1`/LAN, telemetry off, `gaia.localOnly=true` + `free-only-law.json` enforced: any non-127.0.0.1 endpoint gets a status-bar warning badge (paid/cloud = deprecated per house law).
5. **Rules + lane parity** — sync `.cursor/rules/*.mdc` ↔ `.agents` so VS Code gets the same identity/ecosystem rules, and point `IDE/bin/gaia_lane_selector.ps1` + `start-squirrel-atomic.ps1` at **`gaia-tissue-code:2026-12-07`** (they still hardcode `:2026-12-05`) so both shells pick the same pinned tag.

## Law
House = FREE local: ATOMIC :7780 → fleet :11435 → coliseum .114:11434 · dated tissue tag · MCP squirrel + gaia-hands · Cursor = BIG BROTHER optional (turbo lane only), never default.