#!/bin/bash
# Geo-isolated spin-up: pull thin images + spores from Willis, then link LAN biomegate.
# Usage: ./pull_thin_from_willis.sh [DEST_ROOT]
set -euo pipefail
DEST="${1:-/opt/Gaia}"
WILLIS="${WILLIS_HOST:-170.64.190.68}"
PORT="${WILLIS_THIN_PORT:-8097}"
BASE="http://${WILLIS}:${PORT}"

echo "== thin INDEX =="
curl -fsSL "${BASE}/thin/INDEX.json" | tee /tmp/willis-thin-INDEX.json | head -c 400
echo

mkdir -p "$DEST/spore-store" "$DEST/thin" "$DEST/gardens/proto/footPrint/dist" "$DEST/data" "$DEST/depot"

echo "== spores =="
curl -fsSL "${BASE}/spore-store/INDEX.json" -o "$DEST/spore-store/INDEX.json"
# pack of spore-store tree (directory listing walk via known paths)
python3 - <<PY
import json, os, urllib.request, pathlib
base="${BASE}"
dest=pathlib.Path("${DEST}")
idx=json.load(open("/tmp/willis-thin-INDEX.json"))
primals=idx.get("primals") or []
# core dirs
for rel in ["boot-face/index.html","boot-face/go-hud.html","scripts/start_node.sh","scripts/start_tower.sh","scripts/deploy_atomic.sh","graphs/nucleus_complete.toml","tor/hostname.txt","tor/svartalfheim-torrc"]:
    url=f"{base}/spore-store/{rel}"
    out=dest/"spore-store"/rel
    out.parent.mkdir(parents=True, exist_ok=True)
    try:
        out.write_bytes(urllib.request.urlopen(url, timeout=60).read())
        print("ok", rel)
    except Exception as e:
        print("skip", rel, e)
for name in primals:
    url=f"{base}/spore-store/primals/{name}"
    out=dest/"spore-store/primals"/name
    out.parent.mkdir(parents=True, exist_ok=True)
    try:
        data=urllib.request.urlopen(url, timeout=120).read()
        out.write_bytes(data)
        print("primal", name, len(data))
    except Exception as e:
        print("skip primal", name, e)
PY

echo "== FootPrint client =="
mkdir -p "$DEST/gardens/proto/footPrint/dist/client"
# pull index + assets listing via thin path copy of client (served under gardens)
curl -fsSL "${BASE}/gardens/proto/footPrint/dist/client/index.html" -o "$DEST/gardens/proto/footPrint/dist/client/index.html" || true

echo "== link LAN heart if reachable =="
if curl -fsS --connect-timeout 3 "http://192.168.4.114:8096/" >/dev/null 2>&1; then
  echo "biomegate heart UP — prefer LAN spore-store + FootPrint :8096"
  echo "LAN http://192.168.4.114:8096/spore-store/"
  echo "LAN http://192.168.4.114:8096/gardens/proto/footPrint/"
else
  echo "biomegate heart DOWN/unreachable — stay on Willis WAN thin depot"
fi

echo "DONE dest=$DEST"
