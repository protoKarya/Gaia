# SPDX-License-Identifier: AGPL-3.0-or-later
# Foreground, operator-only read of the Upper Willis producer. No scheduled credentials.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$Destination,
    [Parameter(Mandatory)][string]$IdentityFile,
    [string]$Workspace = 'N:\Gaia',
    [string]$Importer = (Join-Path $Workspace 'primals\petalTongue\target\release\examples\sync_hud.exe')
)
$ErrorActionPreference='Stop'
if ($Destination -notmatch '^[a-zA-Z0-9][a-zA-Z0-9_.@-]+$') { throw 'Expected a configured SSH destination' }
if (!(Test-Path -LiteralPath $Importer -PathType Leaf)) { throw 'Missing receipt importer' }
$read = @"
import collections,json
labs='anderson-lab gonzales ltee gps-molsearch gps-zenodo gps-rcl gps4drug lithium-bioinformatics lithium-suite lithium-thesis lithium-pages tideglass tideglass-human tideglass-dog tideglass-cat'.split()
out={lab:dict(total=0,desk=[],head=None) for lab in labs}
last={lab:collections.deque(maxlen=500) for lab in labs}
with open('/opt/Gaia/data/gut/experiment-runs.jsonl','rb') as f:
    size=f.seek(0,2)
    if not 0<size<=67108864: raise ValueError('unexpected ledger size')
    f.seek(0)
    while f.tell()<size:
        line=f.readline(min(size-f.tell(),1048576))
        if not line.endswith(b'\n'):raise ValueError('incomplete row')
        if not line.strip():continue
        row=json.loads(line)
        lab=row.get('lab')
        if lab not in out:continue
        rec=out[lab]
        rec['total']+=1
        rec['head']={'id':row['id'],'ts':row['ts']}
        desk=row.get('source')=='experiments-desk' and row.get('kind')=='human-run'
        last[lab].append(desk)
        if desk:rec['desk'].append(row)
for lab,rec in out.items():
    rec.update(count=len(rec['desk']),recent=sum(last[lab]))
text=json.dumps(dict(schema='willis-desk-v1',labs=out),ensure_ascii=True,allow_nan=False,separators=(',',':'))
if len(text)>2097150: raise ValueError('receipt budget exceeded')
print(text)
"@
$payload=$read | ssh -o BatchMode=yes -o IdentitiesOnly=yes -o ConnectTimeout=10 -i $IdentityFile $Destination 'python3 -'
if ($LASTEXITCODE -or !$payload) { throw 'Producer read failed' }
$payload | & $Importer $Workspace --producer-stdin
if ($LASTEXITCODE) { throw 'Snapshot failed native validation' }

