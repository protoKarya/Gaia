#!/bin/bash
set -euo pipefail
export PATH="/root/.cargo/bin:/root/.local/bin:/root/.local/share/mise/installs/node/22.23.5/bin:${PATH}"
export ELECTRON_SKIP_BINARY_DOWNLOAD=1
export npm_config_optional=false
cd /opt/Gaia/gardens/proto/footPrint
npm install --omit=optional --ignore-scripts
npx vite build
test -f dist/client/index.html && echo FP_BUILD_OK
echo "self-$(date -u +%Y%m%d)" > dist/client/.sporegarden-sha
systemctl restart biomegate-footprint-static.service || true
bash /opt/Gaia/runtime/mise_en_place_biomegate/audit_self_build_gaps.sh
echo '=== next-mise stamp ==='
python3 -c 'import json; print(json.load(open("/opt/Gaia/data/gut/next-mise-willis-reach.json"))["tools"]); print("src", json.load(open("/opt/Gaia/data/gut/next-mise-willis-reach.json"))["src_count"])'
curl -fsS http://127.0.0.1:8095/api/experiments | python3 -c 'import sys,json; d=json.load(sys.stdin); print("labs", d.get("n"))'
curl -fsS http://127.0.0.1:8096/gardens/proto/footPrint/dist/client/.sporegarden-sha; echo
