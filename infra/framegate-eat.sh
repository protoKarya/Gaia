#!/bin/bash
# frameGate EAT — Deploy biomeOS primals onto Steam Frame (ARM SteamOS)
# Run FROM eastGate — pushes aarch64 primals TO frameGate via SSH
#
# SAFE LAW (2026-12-10 post-QDL):
#   - Default NEVER runs steamos-readonly disable (that path bricked vision)
#   - Writes ONLY under /home/steamos/.gaia (userland)
#   - Requires FRAME_VISION_OK=1 (prove cameras/compositor first)
#   - Hard budget ~20% of 1TB → FRAME_GAIA_BUDGET_GB=200 (default)
#   - Start with phase: tower
#
# PREREQUISITES:
#   1. Vision proven after factory/QDL
#   2. Dev mode + SSH (passwd deck; enable sshd)
#   3. frameGate on Gaia WiFi (default 192.168.9.203 — override FRAME_IP)
#   4. aarch64 primals available
#   5. QDL pack still on Polaris Desktop\FRAME_REDOX_FACTORY

set -euo pipefail

BRAIN="$(ip route show default | awk '/via/{print $3}' | sed 's/\.1$/.244/')"
# Post-QDL Frame: Valve user is steamos (not deck). Prefer LAN Black Mesa IP.
FRAME="${FRAME_IP:-192.168.4.105}"
FRAME_USER="${FRAME_USER:-steamos}"
REMOTE_DIR="/home/steamos/.gaia"
BUDGET_GB="${FRAME_GAIA_BUDGET_GB:-200}"
BUDGET_BYTES=$((BUDGET_GB * 1024 * 1024 * 1024))
VISION_OK="${FRAME_VISION_OK:-0}"
FORCE_UNLOCK="${FORCE_UNLOCK:-0}"
AARCH64_BASE="${AARCH64_BASE:-/home/eastgate/Development/ecoPrimals/primals}"

echo "=== frameGate EAT — ARM SteamOS (SAFE) ==="
echo "Law: userland only · budget ${BUDGET_GB}G · no readonly unlock by default"
echo ""

if [ "$VISION_OK" != "1" ]; then
    echo "REFUSE: set FRAME_VISION_OK=1 after cameras/Game Mode work."
    echo "  Prior brick: steamos-readonly disable + .gaia inject killed vision."
    echo "  Keep QDL ready: Desktop/FRAME_REDOX_FACTORY"
    exit 10
fi

find_aarch64() {
    find "$AARCH64_BASE" -path "*aarch64*/release/$1" -type f 2>/dev/null | head -1
}

echo "[0/8] Finding frameGate at $FRAME..."
if ping -c 1 -W 2 "$FRAME" &>/dev/null; then
    LAT=$(ping -c 1 -W 2 "$FRAME" 2>/dev/null | grep "time=" | sed 's/.*time=//' | sed 's/ .*//' || true)
    echo "  OK · latency ${LAT:-?}"
else
    echo "  ERROR: unreachable. Wi‑Fi + DHCP first."
    exit 1
fi

TOWER_PRIMALS="beardog songbird"
NODE_PRIMALS="toadstool barracuda coralreef"
NEST_PRIMALS="nestgate"
FULL_PRIMALS="squirrel loamspine sweetgrass rhizocrypt skunkbat sourdough swarmvine bingocube petaltongue dromedary"

PHASE="${1:-tower}"
case "$PHASE" in
    tower)  PRIMALS="$TOWER_PRIMALS" ;;
    node)   PRIMALS="$TOWER_PRIMALS $NODE_PRIMALS" ;;
    nest)   PRIMALS="$TOWER_PRIMALS $NODE_PRIMALS $NEST_PRIMALS" ;;
    full)   PRIMALS="$TOWER_PRIMALS $NODE_PRIMALS $NEST_PRIMALS $FULL_PRIMALS" ;;
    *)      echo "Usage: FRAME_VISION_OK=1 $0 [tower|node|nest|full]"; exit 1 ;;
esac
echo "[Phase] $(echo "$PHASE" | tr '[:lower:]' '[:upper:]') — $(echo $PRIMALS | wc -w) primals"
echo ""

# Step 1: root unlock — OFF by default (brick vector)
echo "[1/8] Root filesystem policy..."
if [ "$FORCE_UNLOCK" = "1" ]; then
    echo "  WARNING: FORCE_UNLOCK=1 — steamos-readonly disable (last time this killed vision)"
    ssh "${FRAME_USER}@${FRAME}" "sudo steamos-readonly disable 2>/dev/null || echo '(already writable)'" 2>/dev/null || true
else
    echo "  SAFE: leaving SteamOS readonly alone (userland /home/deck only)"
fi

# Step 2: nest dirs
echo ""
echo "[2/8] Creating Gaia nest under userland..."
ssh "${FRAME_USER}@${FRAME}" "mkdir -p ${REMOTE_DIR}/bin ${REMOTE_DIR}/data ${REMOTE_DIR}/keys ${REMOTE_DIR}/logs ${REMOTE_DIR}/octopus ${REMOTE_DIR}/inkfish"
echo "  ${REMOTE_DIR}/ ready"

# Step 3: budget gate
echo ""
echo "[3/8] Budget gate (Gaia ≤ ${BUDGET_GB}G · gaming keeps the rest)..."
USED=$(ssh "${FRAME_USER}@${FRAME}" "du -sb ${REMOTE_DIR} 2>/dev/null | awk '{print \$1}'" || echo 0)
USED=${USED:-0}
if [ "$USED" -gt "$BUDGET_BYTES" ]; then
    echo "  REFUSE: nest already ${USED} bytes > ${BUDGET_BYTES} (${BUDGET_GB}G)"
    exit 11
fi
echo "  nest used ~$((USED / 1024 / 1024)) MiB / ${BUDGET_GB} GiB"

# Step 4: deploy binaries
echo ""
echo "[4/8] Deploying ARM64 primals..."
PUSHED=0
for P in $PRIMALS; do
    BIN=$(find_aarch64 "$P")
    if [ -n "${BIN:-}" ]; then
        SIZE=$(du -sh "$BIN" 2>/dev/null | cut -f1)
        echo "  → $P ($SIZE, aarch64)"
        scp -q "$BIN" "${FRAME_USER}@${FRAME}:${REMOTE_DIR}/bin/"
        PUSHED=$((PUSHED + 1))
    else
        echo "  ⚠ $P — no aarch64 binary (skip)"
    fi
done
echo "  pushed $PUSHED"

# Step 5: re-check budget after push
echo ""
echo "[5/8] Post-push budget..."
USED=$(ssh "${FRAME_USER}@${FRAME}" "du -sb ${REMOTE_DIR} 2>/dev/null | awk '{print \$1}'" || echo 0)
if [ "${USED:-0}" -gt "$BUDGET_BYTES" ]; then
    echo "  OVER BUDGET after push (${USED} > ${BUDGET_BYTES}) — trim models/octopus before more phases"
    exit 12
fi
echo "  nest ~$((USED / 1024 / 1024)) MiB / ${BUDGET_GB} GiB OK"

# Step 6: identity
echo ""
echo "[6/8] Identity..."
ssh "${FRAME_USER}@${FRAME}" "
    chmod +x ${REMOTE_DIR}/bin/* 2>/dev/null || true
    if [ ! -f ${REMOTE_DIR}/keys/ed25519.key ] && [ -x ${REMOTE_DIR}/bin/beardog ]; then
        ${REMOTE_DIR}/bin/beardog keygen --output ${REMOTE_DIR}/keys/ed25519.key 2>/dev/null || true
    fi
" 2>/dev/null || true
echo "  keys under ${REMOTE_DIR}/keys/"

# Step 7: user systemd only (Steam/Frametop persist lessons — see FRAME_PERSIST_FROM_STEAM.md)
echo ""
echo "[7/8] User systemd (tower + heart-pull + watchdog)..."
ssh "${FRAME_USER}@${FRAME}" "
    mkdir -p ~/.config/systemd/user ${REMOTE_DIR}/conf ${REMOTE_DIR}/gut ${REMOTE_DIR}/logs
    echo 'GAIA_MODE=organism' > ${REMOTE_DIR}/conf/gaia-mode.conf
    cat > ~/.config/systemd/user/gaia-beardog.service << 'SVC'
[Unit]
Description=Gaia beardog on frameGate (FACE) · persist
After=network-online.target
Wants=network-online.target
StartLimitIntervalSec=60
StartLimitBurst=8

[Service]
Type=simple
ExecStart=%h/.gaia/bin/beardog server --audit-dir %h/.gaia/logs --bind-mode auto
Restart=always
RestartSec=2
RestartSteps=5
RestartMaxDelaySec=30
Environment=GAIA_GATE=frameGate
Environment=GAIA_ROLE=FACE
Environment=GAIA_BRAIN=${BRAIN}
Environment=FRAME_GAIA_BUDGET_GB=${BUDGET_GB}
EnvironmentFile=-%h/.gaia/conf/gaia-mode.conf

[Install]
WantedBy=default.target
SVC
    cat > ~/.config/systemd/user/gaia-songbird.service << 'SVC'
[Unit]
Description=Gaia songbird on frameGate (FACE) · persist
After=network-online.target gaia-beardog.service
Wants=network-online.target
StartLimitIntervalSec=60
StartLimitBurst=8

[Service]
Type=simple
ExecCondition=/bin/sh -c 'M=\$(sed -n \"s/^GAIA_MODE=//p\" %h/.gaia/conf/gaia-mode.conf 2>/dev/null | head -1); case \"\$M\" in off|gaming_park) exit 1;; *) exit 0;; esac'
ExecStart=%h/.gaia/bin/songbird server --port 18780 --bind 0.0.0.0 --verbose
Restart=always
RestartSec=3
RestartSteps=5
RestartMaxDelaySec=30
Environment=GAIA_GATE=frameGate
Environment=GAIA_ROLE=FACE
Environment=GAIA_BRAIN=${BRAIN}
Environment=FRAME_GAIA_BUDGET_GB=${BUDGET_GB}
EnvironmentFile=-%h/.gaia/conf/gaia-mode.conf

[Install]
WantedBy=default.target
SVC
    cat > ~/.config/systemd/user/gaia-heartpull.service << 'SVC'
[Unit]
Description=Gaia frameGate heart-pull absorb
After=network-online.target
[Service]
Type=oneshot
ExecStart=/bin/sh -c 'mkdir -p %h/.gaia/gut; curl -fsSL --max-time 8 http://${BRAIN}:8080/data/heart-pull.json -o %h/.gaia/gut/heart-pull.json.new && mv %h/.gaia/gut/heart-pull.json.new %h/.gaia/gut/heart-pull.json; date -Is > %h/.gaia/gut/heartpull-last.txt'
Nice=10
SVC
    cat > ~/.config/systemd/user/gaia-heartpull.timer << 'SVC'
[Unit]
Description=Gaia frameGate heart-pull every 2 min
[Timer]
OnBootSec=30
OnUnitActiveSec=120
AccuracySec=30
Persistent=true
Unit=gaia-heartpull.service
[Install]
WantedBy=timers.target
SVC
    cat > ~/.config/systemd/user/gaia-watchdog.service << 'SVC'
[Unit]
Description=Gaia frameGate tower watchdog
After=network-online.target
[Service]
Type=oneshot
ExecStart=/bin/sh -c 'systemctl --user start gaia-beardog.service; M=\$(sed -n \"s/^GAIA_MODE=//p\" %h/.gaia/conf/gaia-mode.conf 2>/dev/null | head -1); case \"\$M\" in off|gaming_park) ;; *) systemctl --user start gaia-songbird.service;; esac'
SVC
    cat > ~/.config/systemd/user/gaia-watchdog.timer << 'SVC'
[Unit]
Description=Gaia frameGate watchdog every 3 min
[Timer]
OnBootSec=45
OnUnitActiveSec=180
AccuracySec=30
Persistent=true
Unit=gaia-watchdog.service
[Install]
WantedBy=timers.target
SVC
    systemctl --user daemon-reload || true
    systemctl --user enable gaia-beardog.service gaia-songbird.service gaia-heartpull.timer gaia-watchdog.timer || true
    loginctl enable-linger ${FRAME_USER} 2>/dev/null || true
" 2>/dev/null || true
echo "  persist units ready (Restart=always · heart-pull · watchdog · linger)"

# Step 8: phone home stamp
echo ""
echo "[8/8] Phone home..."
PHOME=$(cat << JSON
{
    "gate": "frameGate",
    "ip": "${FRAME}",
    "role": "FACE",
    "arch": "aarch64",
    "phase": "${PHASE}",
    "budget_gb": ${BUDGET_GB},
    "nest_bytes": ${USED},
    "vision_ok": true,
    "readonly_unlocked": $([ "$FORCE_UNLOCK" = "1" ] && echo true || echo false),
    "law": "userland-only · gaming 80% · gaia 20%",
    "state": "staged",
    "eat_ts": "$(date -u +%Y-%m-%dT%H:%M:%SZ)"
}
JSON
)
curl -s -X POST "http://${BRAIN}:8080/data/framegate-status.json" -d "$PHOME" 2>/dev/null || \
    echo "$PHOME" > /tmp/framegate-eat-status.json
echo "  stamped"

echo ""
echo "=== frameGate EAT SAFE ==="
echo "  Phase ${PHASE} · budget ${BUDGET_GB}G · readonly untouched=${FORCE_UNLOCK}"
echo "  Start later: systemctl --user start gaia-beardog gaia-songbird"
echo "  If vision dies: soft rm -rf ${REMOTE_DIR} · else QDL"
echo "==="
