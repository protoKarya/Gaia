#!/usr/bin/env bash
set -euo pipefail
echo '=== east addrs ==='
ip -4 addr | sed -n '1,80p'
echo '=== route to .114 ==='
ip route get 192.168.4.114
echo '=== neigh .114 ==='
ip neigh show 192.168.4.114
echo '=== ssh config match ==='
ssh -G biomegate@192.168.4.114 2>/dev/null | egrep '^(hostname|user|port|identityfile|proxyjump|proxycommand) ' || true
echo '=== ssh real ==='
ssh -o BatchMode=yes -o ConnectTimeout=6 -o ClearAllForwardings=yes \
  -o ProxyCommand=none -o CanonicalizeHostname=no \
  biomegate@192.168.4.114 'hostname; whoami; cat /etc/hostname; ip -4 -br addr; nproc; free -g | head -2; nvidia-smi -L; ls /dev/akida* 2>/dev/null || true' || echo SSH_FAIL
echo '=== curl local vs 114 ==='
python3 - <<'PY'
import urllib.request, json, hashlib
for label,url in [('lo11434','http://127.0.0.1:11434/api/tags'),('ip114','http://192.168.4.114:11434/api/tags'),('lo11436','http://127.0.0.1:11436/api/tags')]:
  try:
    b=urllib.request.urlopen(url,timeout=3).read()
    d=json.loads(b)
    print(label, len(d.get('models',[])), hashlib.sha256(b).hexdigest()[:12])
  except Exception as e:
    print(label, 'ERR', e)
PY
