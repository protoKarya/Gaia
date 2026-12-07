# Desk courier: merge experiment-runs between biomeGate HEART and Willis SHALLOW
$ErrorActionPreference = 'Stop'
$ssh = "$env:WINDIR\System32\OpenSSH\ssh.exe"
$scp = "$env:WINDIR\System32\OpenSSH\scp.exe"
$KEY = "$env:USERPROFILE\.ssh\id_ed25519_vps"
$ST = "c:\Users\mokke\Desktop\Gaia\runtime\_staging_experiments"
New-Item -ItemType Directory -Force -Path $ST | Out-Null
& $scp -o BatchMode=yes biomegate:/opt/Gaia/data/gut/experiment-runs.jsonl "$ST\biome.jsonl"
& $scp -i $KEY -o BatchMode=yes -o IdentitiesOnly=yes "root@170.64.190.68:/opt/Gaia/data/gut/experiment-runs.jsonl" "$ST\willis.jsonl"
python -c @"
import json
from pathlib import Path
st = Path(r'$ST')
seen, rows = set(), []
for name in ['biome.jsonl','willis.jsonl']:
  p = st/name
  if not p.exists(): continue
  for line in p.read_text(encoding='utf-8').splitlines():
    line=line.strip()
    if not line: continue
    try: o=json.loads(line)
    except Exception: continue
    rid=str(o.get('id') or '')
    if not rid or rid in seen: continue
    seen.add(rid); rows.append(o)
rows.sort(key=lambda r: int(r.get('ts') or 0))
out = st/'merged.jsonl'
out.write_text(''.join(json.dumps(r,separators=(',',':'))+'\n' for r in rows), encoding='utf-8')
print('merged', len(rows), '->', out)
"@
& $scp -o BatchMode=yes "$ST\merged.jsonl" biomegate:/opt/Gaia/data/gut/experiment-runs.jsonl
& $scp -i $KEY -o BatchMode=yes -o IdentitiesOnly=yes "$ST\merged.jsonl" "root@170.64.190.68:/opt/Gaia/data/gut/experiment-runs.jsonl"
& $ssh biomegate "chown biomegate:biomegate /opt/Gaia/data/gut/experiment-runs.jsonl 2>/dev/null; chmod 664 /opt/Gaia/data/gut/experiment-runs.jsonl; mkdir -p /opt/Gaia/thin/experiments; cp -a /opt/Gaia/data/gut/experiment-runs.jsonl /opt/Gaia/data/gut/live-labs.json /opt/Gaia/thin/experiments/; GAIA_GATE=biomeGate bash /opt/Gaia/runtime/cross_pull_experiments.sh"
& $ssh -i $KEY -o BatchMode=yes -o IdentitiesOnly=yes root@170.64.190.68 "chown gaia:gaia /opt/Gaia/data/gut/experiment-runs.jsonl; chmod 664 /opt/Gaia/data/gut/experiment-runs.jsonl; GAIA_GATE=Willis bash /opt/Gaia/runtime/cross_pull_experiments.sh"
Write-Host 'COURIER_OK'
