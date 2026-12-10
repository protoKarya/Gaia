# Desk courier: merge experiment-runs HEART (biomeGate) ↔ eastGate ↔ Willis SHALLOW
# Nest path: N:\Gaia (Polaris). eastGate = .248 execution seat.
$ErrorActionPreference = 'Stop'
$ssh = "$env:WINDIR\System32\OpenSSH\ssh.exe"
$scp = "$env:WINDIR\System32\OpenSSH\scp.exe"
$KEY = "$env:USERPROFILE\.ssh\id_ed25519_vps"
$NEST = if (Test-Path 'N:\Gaia') { 'N:\Gaia' } elseif (Test-Path 'c:\Users\mokke\Desktop\Gaia') { 'c:\Users\mokke\Desktop\Gaia' } else { (Resolve-Path '.').Path }
$ST = Join-Path $NEST 'runtime\_staging_experiments'
New-Item -ItemType Directory -Force -Path $ST | Out-Null

function Try-Scp($argsList, $label) {
  try {
    & $scp @argsList
    if ($LASTEXITCODE -eq 0) { Write-Host "ok $label"; return $true }
  } catch {}
  Write-Host "skip $label"
  return $false
}

Try-Scp @('-o','BatchMode=yes','-o','ConnectTimeout=8','biomegate:/opt/Gaia/data/gut/experiment-runs.jsonl',"$ST\biome.jsonl") 'biome'
Try-Scp @('-o','BatchMode=yes','-o','ConnectTimeout=8','eastgate:/opt/Gaia/data/gut/experiment-runs.jsonl',"$ST\east.jsonl") 'eastgate'
Try-Scp @('-i',$KEY,'-o','BatchMode=yes','-o','IdentitiesOnly=yes','-o','ConnectTimeout=12','root@170.64.190.68:/opt/Gaia/data/gut/experiment-runs.jsonl',"$ST\willis.jsonl") 'willis'

# also absorb nest local if present
if (Test-Path (Join-Path $NEST 'data\gut\experiment-runs.jsonl')) {
  Copy-Item -Force (Join-Path $NEST 'data\gut\experiment-runs.jsonl') "$ST\nest.jsonl"
  Write-Host 'ok nest-local'
}

python -c @"
import json
from pathlib import Path
st = Path(r'$ST')
seen, rows = set(), []
noise_lab = {'', 'unknown', '—'}
noise_kind = {'page-open','surface-open','science-footprint-open','gis-surface-open','ui-click','interaction'}
for name in ['biome.jsonl','east.jsonl','willis.jsonl','nest.jsonl']:
  p = st/name
  if not p.exists(): continue
  for line in p.read_text(encoding='utf-8', errors='ignore').splitlines():
    line=line.strip()
    if not line: continue
    try: o=json.loads(line)
    except Exception: continue
    lab=str(o.get('lab') or '').strip()
    kind=str(o.get('kind') or '').strip()
    if lab in noise_lab: continue
    # keep signal + redox-door / assays; drop pure meta when merging display seeds
    if kind in noise_kind and lab in {'tideglass','experiments','primals'}: continue
    rid=str(o.get('id') or '')
    if not rid or rid in seen: continue
    seen.add(rid); rows.append(o)
rows.sort(key=lambda r: int(r.get('ts') or 0))
out = st/'merged.jsonl'
out.write_text(''.join(json.dumps(r,separators=(',',':'))+'\n' for r in rows), encoding='utf-8')
print('merged', len(rows), '->', out)
"@

$merged = "$ST\merged.jsonl"
if (-not (Test-Path $merged)) { throw 'merge failed' }
Copy-Item -Force $merged (Join-Path $NEST 'data\gut\experiment-runs.jsonl')

Try-Scp @('-o','BatchMode=yes','-o','ConnectTimeout=8',$merged,'biomegate:/opt/Gaia/data/gut/experiment-runs.jsonl') 'push-biome'
Try-Scp @('-o','BatchMode=yes','-o','ConnectTimeout=8',$merged,'eastgate:/opt/Gaia/data/gut/experiment-runs.jsonl') 'push-east'
Try-Scp @('-i',$KEY,'-o','BatchMode=yes','-o','IdentitiesOnly=yes','-o','ConnectTimeout=12',$merged,'root@170.64.190.68:/opt/Gaia/data/gut/experiment-runs.jsonl') 'push-willis'

try {
  & $ssh -o BatchMode=yes -o ConnectTimeout=8 biomegate "chown biomegate:biomegate /opt/Gaia/data/gut/experiment-runs.jsonl 2>/dev/null; chmod 664 /opt/Gaia/data/gut/experiment-runs.jsonl; if [ -f /opt/Gaia/runtime/cross_pull_experiments.sh ]; then GAIA_GATE=biomeGate bash /opt/Gaia/runtime/cross_pull_experiments.sh; fi"
} catch { Write-Host 'skip biome chown' }
try {
  & $ssh -o BatchMode=yes -o ConnectTimeout=8 eastgate "chmod 664 /opt/Gaia/data/gut/experiment-runs.jsonl 2>/dev/null; true"
} catch { Write-Host 'skip east chown' }
try {
  & $ssh -i $KEY -o BatchMode=yes -o IdentitiesOnly=yes -o ConnectTimeout=12 root@170.64.190.68 "chown gaia:gaia /opt/Gaia/data/gut/experiment-runs.jsonl; chmod 664 /opt/Gaia/data/gut/experiment-runs.jsonl; if [ -f /opt/Gaia/runtime/cross_pull_experiments.sh ]; then GAIA_GATE=Willis bash /opt/Gaia/runtime/cross_pull_experiments.sh; fi"
} catch { Write-Host 'skip willis chown' }

Write-Host 'COURIER_OK'
