# Gaia IDE pack · ready/bin · any-gate inject

**LOCAL cook** · Cursor Ultra = BIG BROTHER · left foot `:7780` · fleet `:11435` · heart `.114:11434` · desk `:3142`

```
IDE/
  ready/     mouths + Continue + Opilot + coding-agent card
  bin/       gaia-ide.exe + inject/start scripts
  MANIFEST.json
  SOURCE.md  → primals/biomeOS/crates/gaia-ide (ingest)
```

## Inject on any gate

**Windows (this metal / LAN peer):**
```powershell
.\IDE\bin\inject.ps1 -PolarisIp 192.168.4.147 -StartIde
# off-polaris forces LAN mouths even if IP matches:
.\IDE\bin\inject.ps1 -PolarisIp 192.168.4.147 -ForceLan -StartIde
```

**Linux / Pi:**
```bash
chmod +x IDE/bin/*.sh
./IDE/bin/inject.sh --polaris 192.168.4.147 --start
# unix binary: build once with
#   primals/biomeOS/crates/gaia-ide/scripts/install.sh
# or drop a musl `gaia-ide` next to inject.sh
```

## Mouths

| client | mouth |
|---|---|
| **Continue / aider / MCP** | OpenAI `…:7780/v1` (ATOMIC) or `:11435/v1` |
| **Opilot** | native Ollama `…:11435` (**not** `:7780`) |
| **gaia-ide** | `GAIA_IDE_OLLAMA=http://…:11435` · UI `:3142` |

## Shells

1. **gaia-ide** — our desk (`bin/gaia-ide.exe` → `%LOCALAPPDATA%\Gaia\bin`)
2. **VS Code + Continue** — PATH2 amalgam
3. **VS Code + Opilot** — Copilot Chat → fleet native
4. **Cursor** — BIG BROTHER only (do not fight Override)

## Prove

```powershell
Invoke-RestMethod http://127.0.0.1:3142/ -EA SilentlyContinue
Invoke-RestMethod http://127.0.0.1:11435/api/tags | Select -Expand models | Select -First 3 name
Invoke-RestMethod http://127.0.0.1:7780/v1/models -Headers @{Authorization='Bearer ollama'}
```
