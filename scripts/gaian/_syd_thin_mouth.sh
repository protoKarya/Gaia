#!/usr/bin/env bash
# Syd thin-mouth: keep TLS door + HUD (+ tend/mail). Strip Ollama + full nucleus tower.
# Reversible: units are disabled, not deleted. Do NOT peer-delete in this script.
set -eu

STAMP=/opt/Gaia/data/gut/syd-thin-mouth-$(date -u +%Y%m%dT%H%M%SZ).json
mkdir -p /opt/Gaia/data/gut

before=$(free -m | awk '/Mem:/{print $2","$3","$4","$7}')
echo "BEFORE_MEM_total,used,free,available=${before}"

KEEP='gaia-dromedary.service gaia-hud.service gaia-willis-tend.service gaia-neutrino-smtp.service'
STRIP='ollama.service gaia-ollama-shim.service gaia-nucleus.target
gaia-barracuda.service gaia-beardog.service gaia-bingocube.service gaia-biomeos.service
gaia-coralreef.service gaia-gis-ext.service gaia-loamspine.service gaia-nestgate.service
gaia-petaltongue.service gaia-rhizocrypt.service gaia-skunkbat.service gaia-songbird.service
gaia-sourdough.service gaia-squirrel.service gaia-swarmvine.service gaia-sweetgrass.service
gaia-toadstool.service'

echo "=== stop+disable strip set ==="
for u in $STRIP; do
  if systemctl list-unit-files "$u" >/dev/null 2>&1 || systemctl cat "$u" >/dev/null 2>&1; then
    systemctl stop "$u" 2>/dev/null || true
    systemctl disable "$u" 2>/dev/null || true
    echo "stripped $u"
  fi
done

# Fossil :8795 — mask a sentinel unit so nothing reclaims the port casually
mkdir -p /etc/systemd/system
cat >/etc/systemd/system/gaia-hud-8795-fossil.service <<'EOF'
[Unit]
Description=FOSSIL gaia-hud :8795 — MASKED · do not enable
[Service]
Type=oneshot
ExecStart=/bin/true
[Install]
WantedBy=multi-user.target
EOF
systemctl daemon-reload
systemctl mask gaia-hud-8795-fossil.service || true
# kill any leftover listener on 8795
if ss -ltnp 2>/dev/null | grep -q ':8795'; then
  fpid=$(ss -ltnp | grep ':8795' | sed -n 's/.*pid=\([0-9]*\).*/\1/p' | head -1)
  kill "${fpid}" 2>/dev/null || true
fi

echo "=== ensure keep set running ==="
for u in $KEEP; do
  systemctl enable "$u" 2>/dev/null || true
  systemctl start "$u" 2>/dev/null || true
  echo "keep $(systemctl is-active "$u" 2>/dev/null || echo unknown) $u"
done

sleep 2
after=$(free -m | awk '/Mem:/{print $2","$3","$4","$7}')
echo "AFTER_MEM_total,used,free,available=${after}"
ss -ltnp | grep -E '8095|8795|443|11434' || true

python3 - <<PY
import json, time
open("$STAMP","w").write(json.dumps({
  "ok": True,
  "organ": "syd-thin-mouth",
  "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
  "before_mem_mib": "$before",
  "after_mem_mib": "$after",
  "keep": """$KEEP""".split(),
  "stripped": """$STRIP""".split(),
  "fossil_8795": "masked_sentinel + kill_if_listening",
  "law": "thin mouth = TLS + HUD + tend/mail · inference stays on LAN",
}, indent=2))
print("stamp", "$STAMP")
PY
