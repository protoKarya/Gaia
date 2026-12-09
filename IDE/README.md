# Gaia IDE pack · GaiaIDE (VS Code) · ready/bin · any-gate inject

**LOCAL cook** · **GaiaIDE** = VS Code + Continue + MCP as Cursor-class shell  
**Mouth** = biomegate **COLISEUM** `http://192.168.4.114:11434/v1` · model `gaia-tissue-code:2026-12-07`  
Cursor Ultra = optional turbo only · dead `:7780` tip retired when coliseum is up

```
IDE/
  modules/   GaiaIDE modular mouth · continue · vscode workspace/settings
  ready/     mouths + Continue + Opilot + coding-agent card
  bin/       redox-gaiaide.ps1 · gaia-ide.exe · inject/start scripts
  MANIFEST.json
  SOURCE.md  → primals/biomeOS/crates/gaia-ide (ingest)
```

## GaiaIDE redox (this chair)

```powershell
.\IDE\bin\redox-gaiaide.ps1 -Open
# Reload VS Code · Continue → GaiaIDE Code (coliseum)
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

## Mouths · Tower dissolves transport

**ONE mouth:** songBird **Tower ATOMIC** `http://127.0.0.1:7780`  
songBird picks **UDS** (unix IPC) or **TCP :9901** (Windows) underneath. Clients never choose.

| client | mouth |
|---|---|
| **Continue / aider / MCP** | `http://127.0.0.1:7780/v1` |
| **Opilot / gaia-ide** | `http://127.0.0.1:7780` (`/api` via drawbridge) |
| **gaia-ide UI** | `:3142` · `GAIA_TOWER_ATOMIC=1` · `BRAIN=engine` |
| **raw fleet / squirrel TCP** | **behind tower only** — not a client dial |

## Shells · primals ∪ outer

```
PRIMALS                         OUTER (developed now)
────────                        ─────────────────────
gaia-ide :3142                  VS Code + Continue → :7780/v1
squirrel.exe mcp / membrane     VS Code + Opilot  → :11435 native
gaia-hands mcp                  Cursor Ultra = BIG BROTHER
        \________ same mouths + same MCP ________/
                 ATOMIC :7780 · fleet :11435
```

1. **gaia-ide** — OUR desk (Monaco/xterm vendored · engine=fleet · roots=`Desktop\Gaia`)
2. **VS Code + Continue** — outer OpenAI shell → left foot
3. **VS Code / GaiaIDE** — Cline+Kilo agents · Continue FIM · Opilot CUT
4. **squirrel MCP** — primal tools into VS Code *and* Cursor (`IDE/bin/wire-vscode-amalgam.ps1`)
5. **Cursor** — BIG BROTHER only (do not fight Override)

```powershell
.\IDE\bin\wire-vscode-amalgam.ps1   # MCP squirrel+gaia+squirrel-hub → Code\User\mcp.json
.\IDE\bin\start-ide.ps1             # GAIA_IDE_OLLAMA=fleet · vendor · Gaia roots
```

## Prove

```powershell
.\IDE\bin\start-squirrel-atomic.ps1   # tcp:127.0.0.1:11438 → ATOMIC/fleet
.\IDE\bin\start-ide.ps1
Invoke-RestMethod http://127.0.0.1:3142/api/status
# expect: terminal=true terminal_kind=win-pipe squirrel=tcp:127.0.0.1:11438 ollama=…:11435
Invoke-RestMethod http://127.0.0.1:11435/api/tags | Select -Expand models | Select -First 3 name
Invoke-RestMethod http://127.0.0.1:7780/v1/models -Headers @{Authorization='Bearer ollama'}
```

## Remaining (honest)

| issue | state |
|---|---|
| Windows terminal | **win-pipe** live · ConPTY later |
| squirrel on Win | **TCP :11438** live · unix `.sock` on Linux |
| peer `primals_detected` | empty until biomeOS sockets on Win |
| WAN faces | advertise-only |
| FootPrint JSON | HOLD |
