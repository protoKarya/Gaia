#!/usr/bin/env bash
set -euo pipefail
cd /home/eastgate/gaia-inject
rm -rf mise-en-place-004
mkdir -p mise-en-place-004
tar -xzf mise-en-place-004.tgz -C mise-en-place-004
MUSL=/home/eastgate/Development/ecoPrimals/infra/plasmidBin/primals/x86_64-unknown-linux-musl
DEST=/home/eastgate/gaia-inject/mise-en-place-004/staging/primals-linux
LOCAL=/home/eastgate/.local/gaia/primals
mkdir -p "$DEST" "$LOCAL" /home/eastgate/.local/gaia/logs

for p in biomeos songbird beardog nestgate petaltongue sweetgrass rhizocrypt toadstool barracuda coralreef loamspine squirrel skunkbat sourdough swarmvine bingocube; do
  if [[ -f "$MUSL/$p" ]]; then
    cp -f "$MUSL/$p" "$DEST/$p"
    cp -f "$MUSL/$p" "$LOCAL/$p"
    echo "synced_$p"
  fi
done
if [[ -f /opt/Gaia/bin/dromedary ]]; then
  cp -f /opt/Gaia/bin/dromedary "$DEST/dromedary"
  cp -f /opt/Gaia/bin/dromedary "$LOCAL/dromedary"
  echo synced_dromedary
fi
chmod +x "$LOCAL"/* "$DEST"/* 2>/dev/null || true

python3 <<'PY'
import os, json, subprocess, time
musl='/home/eastgate/Development/ecoPrimals/infra/plasmidBin/primals/x86_64-unknown-linux-musl'
names=['biomeos','songbird','beardog','nestgate','petaltongue','sweetgrass','rhizocrypt','toadstool','barracuda','coralreef','loamspine','squirrel','skunkbat','sourdough','swarmvine','bingocube','dromedary']
ps=subprocess.check_output(['ps','aux'], text=True).lower()
ss=subprocess.check_output(['ss','-tln'], text=True)
board={'stamp':'eastgate-primals-live-004','when':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime()),'gate':'eastGate','primals':[]}
for n in names:
    live = n in ps
    board['primals'].append({
        'name': n,
        'process_live': live,
        'musl_bin': os.path.isfile(f'{musl}/{n}') or (n=='dromedary' and os.path.isfile('/opt/Gaia/bin/dromedary')),
    })
board['ports'] = {str(p): ('UP' if f':{p}' in ss else 'DN') for p in [3000,8080,8443,11436,9474,8092,8097,7791,9500]}
board['live_count'] = sum(1 for x in board['primals'] if x['process_live'])
path='/home/eastgate/gaia-inject/eastgate-primals-live-004.json'
open(path,'w',encoding='utf-8').write(json.dumps(board, indent=2) + '\n')
print(json.dumps(board, indent=2))
PY

# start sourdough only if absent
if ! pgrep -f '[s]ourdough' >/dev/null; then
  if [[ -x $LOCAL/sourdough ]]; then
    mkdir -p /run/user/1000/biomeos
    nohup "$LOCAL/sourdough" server --socket /run/user/1000/biomeos/sourdough.sock \
      >/home/eastgate/.local/gaia/logs/sourdough.log 2>&1 &
    echo started_sourdough_pid=$!
  fi
else
  echo sourdough_already
fi
echo APPLY_DONE
