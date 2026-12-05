# Optional INTERNAL squirrel hub (TCP on Windows). Clients do NOT dial this —
# they use songBird Tower ATOMIC :7780 (dissolves UDS vs TCP). Keep for MCP
# `squirrel.exe mcp` / primal peers behind the drawbridge only.
param(
  [int]$Port = 11438,
  [string]$Repo = $(Join-Path $env:USERPROFILE 'Desktop\Gaia')
)
$ErrorActionPreference = 'Stop'
$exe = Join-Path $env:LOCALAPPDATA 'Gaia\bin\squirrel.exe'
if (-not (Test-Path $exe)) { throw "missing $exe" }

Get-Process -Name squirrel -EA SilentlyContinue | Stop-Process -Force
Start-Sleep 1

$env:GAIA_ROOT = $Repo
# OpenAI-compat drawbridge for clients that want /v1
$env:OPENAI_BASE_URL = 'http://127.0.0.1:7780/v1'
$env:OPENAI_API_KEY = 'ollama'
# Native Ollama for squirrel's local engine probe (/api/tags) — fleet union
$env:LOCAL_AI_ENDPOINT = 'http://127.0.0.1:11435'
$env:GAIA_MODEL = 'gaia-tissue-code:2026-12-05'
$env:SQUIRREL_PORT = "$Port"
$env:SQUIRREL_BIND = '127.0.0.1'

Start-Process -FilePath $exe -ArgumentList @('server','--port',"$Port",'--bind','127.0.0.1') `
  -WorkingDirectory $Repo -WindowStyle Hidden

$ipc = Join-Path $Repo 'runtime\squirrel-ipc-port'
"tcp:127.0.0.1:$Port" | Set-Content $ipc -Encoding ascii -NoNewline
# listener needs a beat after AI router init
Start-Sleep 4

# prove
$req = '{"jsonrpc":"2.0","id":1,"method":"health","params":{}}' + "`n"
$c = New-Object System.Net.Sockets.TcpClient('127.0.0.1', $Port)
$s = $c.GetStream()
$b = [Text.Encoding]::UTF8.GetBytes($req)
$s.Write($b,0,$b.Length)
Start-Sleep -Milliseconds 300
$buf = New-Object byte[] 8192
$n = $s.Read($buf,0,$buf.Length)
$ans = [Text.Encoding]::UTF8.GetString($buf,0,$n)
$c.Close()
Write-Host "squirrel ATOMIC tcp:127.0.0.1:$Port · $ans"
Write-Host "ipc → $ipc"
