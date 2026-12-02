#!/bin/sh
set -e
GAIA=/opt/Gaia
cp "$GAIA/static/cf-neutrino-mesh.json" "$GAIA/static/edge/cf-neutrino-mesh.json"
# stamp sibling RR faces if ssh aliases exist
for h in syd fsn atl golgiSydney hetznerFsn vultrAtl; do
  if ssh -o BatchMode=yes -o ConnectTimeout=6 -o StrictHostKeyChecking=accept-new "$h" "true" 2>/dev/null; then
    scp -o BatchMode=yes -o ConnectTimeout=8 "$GAIA/static/cf-neutrino-mesh.json" "$h:/tmp/cf-neutrino-mesh.json" || continue
    ssh -o BatchMode=yes -o ConnectTimeout=8 "$h" "mkdir -p /opt/Gaia/static/edge; cp /tmp/cf-neutrino-mesh.json /opt/Gaia/static/; cp /tmp/cf-neutrino-mesh.json /opt/Gaia/static/edge/; echo stamped:$h" || true
  fi
done
python3 - <<'PY'
import urllib.request, ssl
ctx = ssl.create_default_context()
for u in [
    "http://127.0.0.1:8095/static/cf-neutrino-mesh.json",
    "https://hud.primals.eco/static/cf-neutrino-mesh.json",
    "https://hud.primals.eco/api/neutron",
    "https://hud.primals.eco/api/mail",
]:
    try:
        req = urllib.request.Request(u, headers={"Accept": "*/*", "User-Agent": "gaia-pass"})
        if u.startswith("https"):
            b = urllib.request.urlopen(req, timeout=12, context=ctx).read().decode()
        else:
            b = urllib.request.urlopen(req, timeout=8).read().decode()
        print(u.split("/")[-1], "OK", b[:90].replace("\n", " "))
    except Exception as e:
        print(u.split("/")[-1], type(e).__name__, str(e)[:120])
PY
