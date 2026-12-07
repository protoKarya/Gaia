#!/bin/bash
set -euo pipefail
export PATH="/root/.cargo/bin:/root/.local/bin:/root/.local/share/mise/installs/node/22.23.5/bin:${PATH}"
export ELECTRON_SKIP_BINARY_DOWNLOAD=1
cd /opt/Gaia/gardens/proto/footPrint
# platform optional native for rollup (omit=optional strips it)
npm install @rollup/rollup-linux-x64-gnu --no-save --ignore-scripts || true
npm install --ignore-scripts
npx vite build
test -f dist/client/index.html && echo FP_BUILD_OK
echo "self-$(date -u +%Y%m%d)" > dist/client/.sporegarden-sha
systemctl restart biomegate-footprint-static.service || true
bash /opt/Gaia/runtime/mise_en_place_biomegate/audit_self_build_gaps.sh
python3 - <<'PY'
import json
d=json.load(open("/opt/Gaia/data/gut/next-mise-willis-reach.json"))
print("tools", d["tools"])
print("src_count", d["src_count"])
PY
curl -fsS http://127.0.0.1:8095/api/experiments | python3 -c 'import sys,json; print("labs", json.load(sys.stdin).get("n"))'
curl -fsS http://127.0.0.1:8096/gardens/proto/footPrint/dist/client/.sporegarden-sha; echo
