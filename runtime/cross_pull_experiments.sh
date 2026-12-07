#!/bin/bash
# cross_pull_experiments.sh — biomeGate HEART ↔ Willis SHALLOW merge of experiment-runs.jsonl
set -euo pipefail
REPO="${GAIA_REPO:-/opt/Gaia}"
LEDGER="$REPO/data/gut/experiment-runs.jsonl"
CATALOG="$REPO/data/gut/live-labs.json"
THIN_EXP="$REPO/thin-public/thin/experiments"
GATE="${GAIA_GATE:-unknown}"
PEER_URL="${EXPERIMENT_PEER_URL:-}"
mkdir -p "$(dirname "$LEDGER")" "$THIN_EXP"
touch "$LEDGER"

merge_jsonl() {
  local a="$1" b="$2" out="$3"
  python3 - "$a" "$b" "$out" <<'PY'
import sys, json
paths, out = sys.argv[1:3], sys.argv[3]
seen, rows = set(), []
for p in paths:
  try:
    raw = open(p, encoding='utf-8').read()
  except FileNotFoundError:
    continue
  for line in raw.splitlines():
    line=line.strip()
    if not line: continue
    try: o=json.loads(line)
    except Exception: continue
    rid=str(o.get('id') or '')
    if not rid or rid in seen: continue
    seen.add(rid); rows.append(o)
rows.sort(key=lambda r: int(r.get('ts') or 0))
with open(out,'w',encoding='utf-8') as f:
  for r in rows:
    f.write(json.dumps(r,separators=(',',':'))+'\n')
print(f"merged {len(rows)} unique runs -> {out}")
PY
}

# publish shallow mirror for browser help
cp -a "$LEDGER" "$THIN_EXP/experiment-runs.jsonl" 2>/dev/null || true
cp -a "$CATALOG" "$THIN_EXP/live-labs.json" 2>/dev/null || true
python3 - <<PY
import json,time,os
idx_path="$REPO/thin-public/thin/INDEX.json"
idx={}
if os.path.exists(idx_path):
  try: idx=json.load(open(idx_path))
  except Exception: idx={}
idx["experiments"]={
  "path":"thin/experiments/",
  "catalog":"thin/experiments/live-labs.json",
  "runs":"thin/experiments/experiment-runs.jsonl",
  "gate":"$GATE",
  "updated":time.strftime("%Y-%m-%dT%H:%M:%SZ",time.gmtime()),
}
json.dump(idx, open(idx_path,"w"), indent=2)
print("thin INDEX experiments ok")
PY

if [ -n "$PEER_URL" ]; then
  tmp=$(mktemp)
  if curl -fsSL --connect-timeout 12 "$PEER_URL" -o "$tmp"; then
    merge_jsonl "$LEDGER" "$tmp" "$LEDGER.new"
    mv "$LEDGER.new" "$LEDGER"
    cp -a "$LEDGER" "$THIN_EXP/experiment-runs.jsonl"
    rm -f "$tmp"
  else
    echo "peer pull failed: $PEER_URL" >&2
    rm -f "$tmp"
  fi
fi
echo "cross_pull done gate=$GATE n=$(wc -l < "$LEDGER")"
