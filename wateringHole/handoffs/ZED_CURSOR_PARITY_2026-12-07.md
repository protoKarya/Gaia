# Zed Cursor/VS Code parity · 2026-12-07

## Bug (your screenshot)
`Invalid user settings file` · `missing field 'parallel_tool_calls'`  
Cause: partial `capabilities` on qwen / coliseum models — Zed requires the full set when `capabilities` is present.

**Fixed** in `%APPDATA%\Zed\settings.json` + seed `IDE/ready/zed.settings.json`.

## Parity packed now
| Cursor/VS Code feel | Zed |
|---|---|
| VS Code keybindings | `base_keymap: VSCode` |
| Explorer left | `project_panel.dock: left` |
| Local mouth | `gaia_atomic` → `:7780/v1` |
| MCP squirrel + gaia-hands | `context_servers` |
| No cloud telemetry | `telemetry.*: false` |
| Tip tissue | `gaia-tissue-code:2026-12-07` |

## Still open (next redox)
1. Confirm Agent accepts key `ollama` + one tool call (MCP green)
2. Map edit-prediction / inline assist to small FIM if Zed allows OpenAI-compat
3. Dogfood multi-file edit vs Cline — only then promote Zed
4. Optional: Zed rust/python language extensions

Law: **Cline primary** on GaiaIDE until Zed wins.
Tip: `IDE/ready/zed-parity.txt`
