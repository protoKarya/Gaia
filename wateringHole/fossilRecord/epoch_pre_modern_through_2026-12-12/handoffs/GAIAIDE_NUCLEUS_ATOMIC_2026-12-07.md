# GaiaIDE · Nucleus ATOMIC stable · 2026-12-07

## Cause of “Ollama offline”
Workspace `.vscode/settings.json` pinned **Opilot → `:11435`** while fleet was down. User settings already said coliseum; workspace won.

## Nucleus (LIVE)
```
GaiaIDE (Continue / Opilot / MCP)
   → http://127.0.0.1:7780/v1     songBird ATOMIC (rust)
        → :11435 fleet proxy
             → biomegate COLISEUM .114:11434  (stable ollama)
squirrel.exe hub :11438 · gaia-hands + membrane-lens MCP
```

Prove: ATOMIC `/v1/models` **200** · fleet **200** · coliseum **200** · songbird+squirrel processes up.

## Bring-up
```powershell
.\IDE\bin\start-nucleus-atomic.ps1
# Reload GaiaIDE window
```

## Law
Own nucleus = **rust primals** (songBird + squirrel MCP). Ollama stays on biomegate. Cursor cloud = turbo only.
