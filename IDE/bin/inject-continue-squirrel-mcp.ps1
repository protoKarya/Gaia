# Redox + inject squirrel MCP into Continue + VS Code (Tower ATOMIC mouths)
$ErrorActionPreference = 'Stop'
$Repo = Join-Path $env:USERPROFILE 'Desktop\Gaia'
$Model = 'gaia-tissue-code:2026-12-07'
$Atomic = 'http://127.0.0.1:7780'
$AtomicV1 = 'http://127.0.0.1:7780/v1'
$SqLens = Join-Path $Repo 'primals\squirrel\membrane-lens.py'
$Hands = Join-Path $Repo 'primals\squirrel\target\release\gaia-hands.exe'
$SqExe = Join-Path $env:LOCALAPPDATA 'Gaia\bin\squirrel.exe'
$Py = $null
foreach ($n in @('python', 'py')) {
  $c = Get-Command $n -EA SilentlyContinue
  if ($c) { $Py = $c.Source; break }
}
if (-not $Py) { throw 'python not on PATH for membrane-lens MCP' }
if (-not (Test-Path $SqLens)) { throw "missing $SqLens" }
if (-not (Test-Path $Hands)) { throw "missing $Hands" }

$cont = Join-Path $env:USERPROFILE '.continue'
$mcpDir = Join-Path $cont 'mcpServers'
New-Item -ItemType Directory -Force -Path $mcpDir | Out-Null

$commonEnv = @"
    GAIA_ROOT: "$($Repo -replace '\\','/')"
    LOCAL_AI_ENDPOINT: "$Atomic"
    OPENAI_BASE_URL: "$AtomicV1"
    OPENAI_API_KEY: ollama
    GAIA_MODEL: $Model
"@

# Continue 2.x per-server YAML blocks
@"
name: squirrel
version: 0.0.1
schema: v1
mcpServers:
  - name: squirrel
    command: $Py
    args:
      - "$($SqLens -replace '\\','/')"
    env:
$commonEnv
      SQUIRREL_DOGFOOD: "1"
      MEMBRANE_LOCAL: "https://ecoprimals.github.io/nestgate.io"
      MEMBRANE_URL: "https://ecoprimals.github.io/nestgate.io"
      SIGNAL_URL: "https://ecoprimals.github.io/nestgate.io"
      NEUTRON_URL: "https://ecoprimals.github.io/nestgate.io"
"@ | Set-Content (Join-Path $mcpDir 'squirrel.yaml') -Encoding UTF8

@"
name: gaia
version: 0.0.1
schema: v1
mcpServers:
  - name: gaia
    command: $($Hands -replace '\\','/')
    args:
      - mcp
    env:
$commonEnv
"@ | Set-Content (Join-Path $mcpDir 'gaia.yaml') -Encoding UTF8

if (Test-Path $SqExe) {
@"
name: squirrel-hub
version: 0.0.1
schema: v1
mcpServers:
  - name: squirrel-hub
    command: $($SqExe -replace '\\','/')
    args:
      - mcp
    env:
$commonEnv
"@ | Set-Content (Join-Path $mcpDir 'squirrel-hub.yaml') -Encoding UTF8
}

# Continue config.yaml — ATOMIC models + mcpServers inline
@"
name: Gaia LOCAL Tower ATOMIC
version: 1.0.0
schema: v1
models:
  - name: Gaia Tower ATOMIC
    provider: openai
    model: $Model
    apiBase: $AtomicV1
    apiKey: ollama
tabAutocompleteModel:
  name: Gaia ATOMIC complete
  provider: openai
  model: $Model
  apiBase: $AtomicV1
  apiKey: ollama
mcpServers:
  - name: squirrel
    command: $Py
    args:
      - "$($SqLens -replace '\\','/')"
    env:
      GAIA_ROOT: "$($Repo -replace '\\','/')"
      LOCAL_AI_ENDPOINT: "$Atomic"
      OPENAI_BASE_URL: "$AtomicV1"
      OPENAI_API_KEY: ollama
      GAIA_MODEL: $Model
      SQUIRREL_DOGFOOD: "1"
  - name: gaia
    command: $($Hands -replace '\\','/')
    args:
      - mcp
    env:
      GAIA_ROOT: "$($Repo -replace '\\','/')"
      LOCAL_AI_ENDPOINT: "$Atomic"
      OPENAI_BASE_URL: "$AtomicV1"
      OPENAI_API_KEY: ollama
      GAIA_MODEL: $Model
"@ | Set-Content (Join-Path $cont 'config.yaml') -Encoding UTF8

# legacy config.json + experimental MCP transport (older Continue)
$cfgJson = [pscustomobject]@{
  models = @(
    [pscustomobject]@{
      title = 'Gaia Tower ATOMIC'
      provider = 'openai'
      model = $Model
      apiBase = $AtomicV1
      apiKey = 'ollama'
    }
  )
  tabAutocompleteModel = [pscustomobject]@{
    title = 'Gaia ATOMIC complete'
    provider = 'openai'
    model = $Model
    apiBase = $AtomicV1
    apiKey = 'ollama'
  }
  allowAnonymousTelemetry = $false
  experimental = [pscustomobject]@{
    modelContextProtocolServers = @(
      [pscustomobject]@{
        transport = [pscustomobject]@{
          type = 'stdio'
          command = $Py
          args = @($SqLens)
          env = [pscustomobject]@{
            GAIA_ROOT = $Repo
            LOCAL_AI_ENDPOINT = $Atomic
            OPENAI_BASE_URL = $AtomicV1
            OPENAI_API_KEY = 'ollama'
            GAIA_MODEL = $Model
            SQUIRREL_DOGFOOD = '1'
          }
        }
      }
      [pscustomobject]@{
        transport = [pscustomobject]@{
          type = 'stdio'
          command = $Hands
          args = @('mcp')
          env = [pscustomobject]@{
            GAIA_ROOT = $Repo
            LOCAL_AI_ENDPOINT = $Atomic
            OPENAI_BASE_URL = $AtomicV1
            OPENAI_API_KEY = 'ollama'
            GAIA_MODEL = $Model
          }
        }
      }
    )
  }
}
$utf8 = New-Object System.Text.UTF8Encoding $false
[IO.File]::WriteAllText((Join-Path $cont 'config.json'), ($cfgJson | ConvertTo-Json -Depth 12), $utf8)

# VS Code + Cursor mcp (same mouths)
$wire = Join-Path $Repo 'IDE\bin\wire-vscode-amalgam.ps1'
if (Test-Path $wire) { & $wire }

# seed into IDE pack
$ready = Join-Path $Repo 'IDE\ready'
Copy-Item -Force (Join-Path $cont 'config.yaml') (Join-Path $ready 'continue.config.yaml')
Copy-Item -Force (Join-Path $mcpDir 'squirrel.yaml') (Join-Path $ready 'continue-mcp-squirrel.yaml')

Write-Host 'CONTINUE + squirrel MCP injected · Tower ATOMIC :7780'
Write-Host "  $cont\config.yaml"
Write-Host "  $mcpDir\*.yaml"
Write-Host 'Reload Continue / VS Code window · enable tools in agent mode'
