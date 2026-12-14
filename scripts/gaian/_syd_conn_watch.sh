#!/usr/bin/env bash
# Watch dromedary FD/TCP growth; print listening ports + top remote peers.
set -euo pipefail
PID=$(pgrep -n dromedary || true)
echo "ts=$(date -u +%Y-%m-%dT%H:%M:%SZ) pid=$PID"
if [[ -n "$PID" ]]; then
  echo "rss_kb=$(ps -o rss= -p "$PID" | tr -d ' ')"
  echo "fds=$(ls "/proc/$PID/fd" | wc -l)"
fi
echo "estab=$(ss -ant state established | wc -l)"
echo "listen:"
ss -lntup | head -40
echo "top local ports (estab):"
ss -ant state established | awk 'NR>1 {print $4}' | sed 's/.*://' | sort | uniq -c | sort -rn | head -20
echo "top remotes:"
ss -ant state established | awk 'NR>1 {print $5}' | sed 's/:[0-9]*$//' | sort | uniq -c | sort -rn | head -20
