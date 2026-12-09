#!/usr/bin/env bash
set -euo pipefail
echo "=== HOST ==="
hostname; uname -r
echo "=== KEY PORTS ==="
for p in 22 3000 8080 8443 11434 11436 7791 9500 9200 9090 9474; do
  if ss -tln | awk '{print $4}' | grep -qE ":${p}$"; then
    echo "UP $p"
  else
    echo "DN $p"
  fi
done
echo "=== PROCESSES ==="
ps aux | grep -iE 'nestgate|squirrel|beardog|songbird|biomeos|dromedary|petaltongue|sweetgrass|rhizocrypt|toadstool|barracuda|coralreef|loamspine|skunkbat|sourdough|swarmvine|bingocube|membrane|ollama|gaia' | grep -v grep || true
echo "=== FIND BINS ==="
find /opt/Gaia /home/eastgate -maxdepth 6 -type f \( \
  -name nestgate -o -name squirrel -o -name beardog -o -name songbird \
  -o -name dromedary -o -name biomeos -o -name toadstool -o -name sweetgrass \
  -o -name rhizocrypt -o -name loamspine -o -name barracuda -o -name coralreef \
  -o -name skunkbat -o -name sourdough -o -name swarmvine -o -name bingocube \
  -o -name petaltongue \
\) 2>/dev/null | head -60
echo "=== SYSTEMD membrane ==="
systemctl list-units --type=service --all 2>/dev/null | grep -iE 'membrane|gaia|nest|primal' || true
echo DONE
