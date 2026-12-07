# Desk → biomegate: pack gaps into mise stage and run next_mise_willis_reach.sh
$ErrorActionPreference = 'Stop'
$ssh = "$env:WINDIR\System32\OpenSSH\ssh.exe"
$scp = "$env:WINDIR\System32\OpenSSH\scp.exe"
$KEY = "$env:USERPROFILE\.ssh\id_ed25519_vps"
$ROOT = "c:\Users\mokke\Desktop\Gaia"
$ST = "$ROOT\runtime\mise_en_place_biomegate\stage"
New-Item -ItemType Directory -Force -Path $ST | Out-Null

Write-Host '[DESK] pack gaia-hud-rs src'
tar -czf "$ST\gaia-hud-rs-src.tgz" -C "$ROOT\primals\gaia-hud-rs" `
  --exclude=target --exclude=node_modules `
  src Cargo.toml Cargo.lock 2>$null
if (-not (Test-Path "$ST\gaia-hud-rs-src.tgz")) {
  tar -czf "$ST\gaia-hud-rs-src.tgz" -C "$ROOT\primals\gaia-hud-rs" src Cargo.toml
}

# prefer freshly built willis binary if present
$bin = "$ROOT\runtime\_staging_sporegarden_fp\gaia-hud-exp"
if (Test-Path $bin) { Copy-Item $bin "$ST\gaia-hud" -Force }
Copy-Item "$ROOT\data\gut\live-labs.json" "$ST\" -Force
Copy-Item "$ROOT\data\gut\experiment-runs.jsonl" "$ST\" -Force -ErrorAction SilentlyContinue
Copy-Item "$ROOT\static\js\redox\emitted\experiment-run-bridge.js" "$ST\" -Force
Copy-Item "$ROOT\runtime\mise_en_place_biomegate\next_mise_willis_reach.sh" "$ST\" -Force
Copy-Item "$ROOT\runtime\mise_en_place_biomegate\audit_self_build_gaps.sh" "$ST\" -Force

# LF scripts
python -c @"
from pathlib import Path
for p in Path(r'$ST').glob('*.sh'):
  t=p.read_bytes().replace(b'\r\n',b'\n').replace(b'\r',b'\n'); p.write_bytes(t)
"@

Write-Host '[DESK] courier stage → biomegate'
& $ssh biomegate "mkdir -p /opt/Gaia/runtime/mise_en_place_stage /opt/Gaia/runtime/mise_en_place_biomegate"
& $scp -o BatchMode=yes `
  "$ST\gaia-hud-rs-src.tgz" `
  "$ST\gaia-hud" `
  "$ST\live-labs.json" `
  "$ST\experiment-runs.jsonl" `
  "$ST\experiment-run-bridge.js" `
  "$ST\next_mise_willis_reach.sh" `
  "$ST\audit_self_build_gaps.sh" `
  biomegate:/opt/Gaia/runtime/mise_en_place_stage/

& $ssh biomegate "cp /opt/Gaia/runtime/mise_en_place_stage/next_mise_willis_reach.sh /opt/Gaia/runtime/mise_en_place_biomegate/; cp /opt/Gaia/runtime/mise_en_place_stage/audit_self_build_gaps.sh /opt/Gaia/runtime/mise_en_place_biomegate/; sed -i 's/\r`$//' /opt/Gaia/runtime/mise_en_place_biomegate/*.sh /opt/Gaia/runtime/mise_en_place_stage/next_mise_willis_reach.sh; bash /opt/Gaia/runtime/mise_en_place_biomegate/next_mise_willis_reach.sh /opt/Gaia/runtime/mise_en_place_stage"
Write-Host '[DESK] NEXT MISE COMPLETE'
