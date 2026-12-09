#!/usr/bin/env bash
set -euo pipefail
BASE="http://127.0.0.1:8095"
curl -sS -m 5 -H "Host: nestgate.io" "$BASE/" > /tmp/ng-shape.html
echo "len=$(wc -c </tmp/ng-shape.html)"
grep -oE 'sn-self-sort|nestgate-shape-sort\.js|data-shape=.totality.|SHAPE=TOTALITY' /tmp/ng-shape.html | sort -u
curl -sS -m 5 "$BASE/api/shape-totality" | head -c 120; echo