#!/bin/bash
set -euo pipefail
REPO=/opt/Gaia
mkdir -p "$REPO/data/gut" "$REPO/thin/experiments" "$REPO/static/js/redox/emitted"
cp -f /tmp/live-labs.json "$REPO/data/gut/live-labs.json"
cp -f /tmp/experiment-runs.jsonl "$REPO/data/gut/experiment-runs.jsonl"
cp -f /tmp/experiment-run-bridge.js "$REPO/static/js/redox/emitted/" 2>/dev/null || true
# who owns gut
uid=$(systemctl show -p User biomegate-gaia-hud.service | cut -d= -f2)
uid=${uid:-biomegate}
chown -R "$uid:$uid" "$REPO/data/gut" 2>/dev/null || true
chmod 775 "$REPO/data/gut"
chmod 664 "$REPO/data/gut/live-labs.json" "$REPO/data/gut/experiment-runs.jsonl"
cp -a "$REPO/data/gut/live-labs.json" "$REPO/data/gut/experiment-runs.jsonl" "$REPO/thin/experiments/"
systemctl restart biomegate-gaia-hud.service
sleep 1
systemctl is-active biomegate-gaia-hud.service
echo '=== catalog ==='
curl -fsS http://127.0.0.1:8095/api/experiments | python3 -c 'import sys,json; d=json.load(sys.stdin); print("n", d.get("n")); print("kinds", __import__("collections").Counter(l.get("kind") for l in d.get("labs",[])))'
echo '=== runs total ==='
curl -fsS 'http://127.0.0.1:8095/api/experiments/runs?limit=5' | python3 -c 'import sys,json; d=json.load(sys.stdin); print("n", d.get("n"), "gate", d.get("gate")); print("sample", [(r.get("lab"), r.get("kind"), r.get("id")) for r in d.get("runs",[])[:5]])'
echo '=== per-lab counts (ledger) ==='
python3 - <<'PY'
import json
from collections import Counter
rows=[json.loads(l) for l in open("/opt/Gaia/data/gut/experiment-runs.jsonl") if l.strip()]
c=Counter(r.get("lab") for r in rows)
print("labs_with_runs", len(c), "total_rows", len(rows))
# show a few
for lab,n in c.most_common(12):
  print(f"  {lab}: {n}")
print("...")
for lab in ["anderson-lab","ltee","gonzales","footprint","hypothesis","bench"]:
  print(f"  check {lab}: {c.get(lab,0)}")
PY
echo INJECT_RNG_OK
