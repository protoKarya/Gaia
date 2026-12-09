#!/bin/bash
# biomeGate = persistent localized VPS · owns NUCLEUS interconnect (up/down/between)
# Mirror stamp → Willis thin. Reboot-safe systemd already runs tower.
set -euo pipefail
GAIA="${GAIA:-/opt/Gaia}"
STAMP_DIR="$GAIA/data/gut"
mkdir -p "$STAMP_DIR" "$GAIA/thin/heart"
TS=$(date -u +%Y-%m-%dT%H:%M:%SZ)

# Ensure heart units are enabled + active
UNITS=(
  biomegate-footprint-static.service
  biomegate-gaia-hud.service
  biomeos-biomeos.service
  biomeos-beardog.service
  biomeos-songbird.service
  ollama.service
  tor@default.service
)
for u in "${UNITS[@]}"; do
  systemctl enable "$u" 2>/dev/null || true
  systemctl start "$u" 2>/dev/null || true
done

# Extra foundation primals if present
for u in biomeos-loamspine biomeos-rhizocrypt biomeos-sweetgrass biomeos-nestgate \
         biomeos-squirrel biomeos-petaltongue biomeos-toadstool biomeos-barracuda \
         biomeos-coralreef biomeos-skunkbat biomeos-swarmvine biomeos-bingocube; do
  systemctl enable "${u}.service" 2>/dev/null || true
  systemctl start "${u}.service" 2>/dev/null || true
done

FP=$(curl -sS -m 3 -o /dev/null -w '%{http_code}' http://127.0.0.1:8096/ || echo 0)
HUD=$(curl -sS -m 3 -o /dev/null -w '%{http_code}' http://127.0.0.1:8095/api/heart || echo 0)
OLLAMA=$(curl -sS -m 3 -o /dev/null -w '%{http_code}' http://127.0.0.1:11434/api/version || echo 0)

python3 - <<PY
import json, pathlib
p = pathlib.Path("$STAMP_DIR/biomegate-heart-root.json")
doc = {
  "ok": True,
  "organ": "biomegate-heart-root",
  "who": "Kevin Mok",
  "personas": ["Tamison", "ecoPrimals", "attsi"],
  "law": "biomegate=persistent NUCLEUS · chair=thin gaming · Willis=WAN mirror",
  "ts": "$TS",
  "fp_http": "$FP",
  "hud_http": "$HUD",
  "ollama_http": "$OLLAMA",
  "gate": "biomeGate",
  "lan": "192.168.4.114",
  "role": "localized_vps_interconnect",
}
p.write_text(json.dumps(doc, indent=2))
pathlib.Path("$GAIA/thin/heart/biomegate-heart-root.json").write_text(json.dumps(doc, indent=2))
print(json.dumps(doc))
PY

# append boot journal
mkdir -p "$GAIA/data/spine/boot-journal"
echo "{\"ts\":\"$TS\",\"gate\":\"biomeGate\",\"event\":\"heart_root\",\"fp\":$FP,\"hud\":$HUD}" \
  >> "$GAIA/data/spine/boot-journal/biomegate-heart.jsonl"

echo "HEART ROOT stamped · fp=$FP hud=$HUD ollama=$OLLAMA"
