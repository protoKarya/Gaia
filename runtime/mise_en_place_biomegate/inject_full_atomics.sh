#!/bin/bash
# Inject full NUCLEUS + FOUNDATION atomics on biomeGate heart.
# Law: systemd owns primals; membrane bridges Tower paths; biomeos api discovers.
set -euo pipefail
export FAMILY_ID="${FAMILY_ID:-biomegate}"
export BIOMEOS_SOCKET_DIR=/run/biomeos
REPO="${GAIA_REPO:-/opt/Gaia}"
log() { echo "[ATOMICS] $*"; }

mkdir -p /run/membrane /run/biomeos /opt/biomeOS/primals /usr/local/bin

# Prefer systemd-owned stack over a second nucleus orchestrator (avoids dual skunkbat).
systemctl stop gaia-nucleus-full.service 2>/dev/null || true
systemctl disable gaia-nucleus-full.service 2>/dev/null || true
pkill -f 'biomeos nucleus start' 2>/dev/null || true

# Ensure depot bins executable + on PATH
cd /opt/biomeOS/primals
for p in barracuda beardog bingocube biomeos coralreef loamspine nestgate petaltongue rhizocrypt skunkbat songbird sourdough squirrel swarmvine sweetgrass toadstool; do
  if [[ -f "$p" ]]; then
    chmod 755 "$p"
    ln -sfn "/opt/biomeOS/primals/$p" "/usr/local/bin/$p"
  fi
done

# Socket drop-in for skunkbat (health path)
mkdir -p /etc/systemd/system/biomeos-skunkbat.service.d
cat >/etc/systemd/system/biomeos-skunkbat.service.d/socket.conf <<'EOF'
[Service]
ExecStart=
ExecStart=/opt/biomeOS/primals/skunkbat server --socket /run/biomeos/skunkbat-biomegate.sock
EOF

# loamspine appends /biomeos under XDG_RUNTIME_DIR (BIOMEOS_SOCKET_DIR alone ignored)
mkdir -p /etc/systemd/system/biomeos-loamspine.service.d
cat >/etc/systemd/system/biomeos-loamspine.service.d/socket-dir.conf <<'EOF'
[Service]
Environment=XDG_RUNTIME_DIR=/run
ExecStartPre=/bin/mkdir -p /run/biomeos
EOF

# Membrane bridge (Tower Atomic expects /run/membrane/*)
cat >/usr/local/bin/gaia-membrane-bridge.sh <<'EOF'
#!/bin/bash
set -euo pipefail
mkdir -p /run/membrane /run/biomeos
link_one() {
  local name="$1"
  local candidates=(
    "/run/biomeos/${name}-biomegate.sock"
    "/run/biomeos/${name}.sock"
  )
  for src in "${candidates[@]}"; do
    if [[ -S "$src" ]]; then
      ln -sfn "$src" "/run/membrane/${name}-biomegate.sock"
      return 0
    fi
  done
  return 0
}
for p in beardog songbird nestgate toadstool squirrel skunkbat barracuda petaltongue loamspine rhizocrypt sweetgrass; do
  link_one "$p"
done
exit 0
EOF
chmod +x /usr/local/bin/gaia-membrane-bridge.sh

cat >/etc/tmpfiles.d/gaia-membrane.conf <<'EOF'
d /run/membrane 0755 root root -
d /run/biomeos 0755 root root -
EOF
systemd-tmpfiles --create /etc/tmpfiles.d/gaia-membrane.conf || true

cat >/etc/systemd/system/gaia-membrane-bridge.service <<'EOF'
[Unit]
Description=Bridge /run/biomeos sockets into /run/membrane Tower Atomic paths
After=biomeos-beardog.service biomeos-songbird.service biomeos-nestgate.service
[Service]
Type=oneshot
ExecStart=/usr/local/bin/gaia-membrane-bridge.sh
RemainAfterExit=yes
[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload

UNITS=(
  biomeos-beardog biomeos-songbird biomeos-skunkbat biomeos-toadstool
  biomeos-nestgate biomeos-squirrel biomeos-barracuda
  biomeos-loamspine biomeos-rhizocrypt biomeos-sweetgrass
  biomeos-petaltongue biomeos-coralreef biomeos-swarmvine biomeos-bingocube
  biomeos-biomeos gaia-membrane-bridge biomegate-gaia-hud
)
for u in "${UNITS[@]}"; do
  systemctl enable "$u" 2>/dev/null || true
done

log "start Tower (beardog+songbird+skunkbat)"
systemctl start biomeos-beardog biomeos-songbird biomeos-skunkbat || true
sleep 2
log "start Node (toadstool+barracuda) + Nest (nestgate) + Squirrel"
systemctl start biomeos-toadstool biomeos-barracuda biomeos-nestgate biomeos-squirrel || true
sleep 2
log "start FOUNDATION (loamspine+rhizocrypt+sweetgrass) + mouths"
systemctl start biomeos-loamspine biomeos-rhizocrypt biomeos-sweetgrass biomeos-petaltongue biomeos-coralreef biomeos-swarmvine biomeos-bingocube || true
sleep 2
systemctl start gaia-membrane-bridge || true
systemctl start biomeos-biomeos || true
systemctl start biomegate-gaia-hud || true
sleep 3
bash /usr/local/bin/gaia-membrane-bridge.sh || true

log "status"
for u in "${UNITS[@]}"; do
  printf '  %-28s %s\n' "$u" "$(systemctl is-active "$u" 2>/dev/null || echo missing)"
done
log "membrane:"
ls -la /run/membrane/ 2>/dev/null || true
log "ports:"
ss -tlnp 2>/dev/null | grep -E '8080|8090|8091|8095|7700|7780' || true
log "doctor (short)"
FAMILY_ID=biomegate BIOMEOS_SOCKET_DIR=/run/biomeos biomeos doctor 2>&1 | head -60 || true

python3 - <<'PY'
import json, time, os, subprocess
stamp={
  "ok": True,
  "organ": "inject-full-atomics",
  "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
  "family_id": os.environ.get("FAMILY_ID","biomegate"),
  "law": "systemd owns primals · membrane bridges Tower · biomeos api discovers · no dual nucleus spawn",
  "layers": {
    "tower": ["beardog","songbird","skunkbat"],
    "node": ["toadstool","barracuda"],
    "nest": ["nestgate"],
    "squirrel": ["squirrel"],
    "foundation": ["loamspine","rhizocrypt","sweetgrass"],
    "mouths": ["petaltongue","coralreef","swarmvine","bingocube","gaia-hud"],
  },
  "membrane": sorted(os.listdir("/run/membrane")) if os.path.isdir("/run/membrane") else [],
  "primals_dir": sorted(os.listdir("/opt/biomeOS/primals")),
}
os.makedirs("/opt/Gaia/data/gut", exist_ok=True)
open("/opt/Gaia/data/gut/inject-full-atomics.json","w").write(json.dumps(stamp, indent=2))
print(json.dumps(stamp, indent=2))
PY
log "DONE full atomics inject"
