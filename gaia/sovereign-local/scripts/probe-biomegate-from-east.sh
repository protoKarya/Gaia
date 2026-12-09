#!/usr/bin/env bash
set -euo pipefail
echo "=== ollama ==="
curl -s -m 5 http://192.168.4.114:11434/api/tags | python3 -c 'import sys,json;d=json.load(sys.stdin);print(len(d.get("models",[])),"models")'
echo "=== ssh users ==="
for u in biomegate root gaia kevin ubuntu pop; do
  echo "TRY $u"
  ssh -o BatchMode=yes -o ConnectTimeout=4 -o StrictHostKeyChecking=accept-new \
    "$u@192.168.4.114" 'hostname; whoami; nvidia-smi -L; free -g | head -2; ls -la /dev/akida0; nproc' 2>&1 | head -12 || true
done
