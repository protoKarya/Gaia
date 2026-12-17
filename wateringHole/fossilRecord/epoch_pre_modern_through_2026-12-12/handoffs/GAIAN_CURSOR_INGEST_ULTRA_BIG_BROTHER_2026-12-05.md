# GAIAN CURSOR ingest · Ultra BIG BROTHER

**Law:** Eat/wrap Cursor (not just VS Code). House = tissue. Ultra = turbo while Gaia aims for parity.

## Lanes
- HOUSE: `gaia-tissue-code:2026-11-13` via `openAIBaseUrl=http://127.0.0.1:11434/v1`
- TURBO: Claude Opus / Sonnet / Grok on Ultra plan (cloud) for bg-composer + plan-execution

## Reload
- Keybind: `Ctrl+Alt+Shift+R` → `workbench.action.reloadWindow`
- Palette: type `Reload Window` (Cursor often hides the Developer: prefix)

## Wire
```powershell
python runtime/_gaian_cursor_wire_db.py
powershell -File runtime/_gaian_cursor_roll.ps1
```

Note: while Cursor is open it can flush in-memory state over `state.vscdb` — reload immediately after wire.
