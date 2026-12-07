from pathlib import Path

# Installs gaia-tower template units for sock-based primals and enables them.
# Matches existing gaia-beardog / gaia-songbird pattern.

content = r'''#!/usr/bin/env bash
set -euo pipefail
BINDIR=/home/gaia/tower/bin
RUN=/home/gaia/tower/run
UNITDIR=/etc/systemd/system

# Primals that take: server --socket <path>
SOCK_PRIMALS=(
  skunkbat
  swarmvine
  rhizocrypt
  loamspine
  sweetgrass
  bingocube
  sourdough
  squirrel
  coralreef
  barracuda
  toadstool
  biomeos
)

# nestgate / petaltongue may not take --socket the same way — enable later with nosocket unit if needed
NOSOCKET_PRIMALS=(
  nestgate
  petaltongue
)

install_sock_unit() {
  local name="$1"
  local unit="$UNITDIR/gaia-${name}.service"
  cat >"$unit" <<EOF
[Unit]
Description=Gaia Tower: ${name}
After=gaia-beardog.service network-online.target
Wants=gaia-beardog.service network-online.target
ConditionPathExists=${BINDIR}/${name}

[Service]
User=gaia
Group=gaia
WorkingDirectory=/home/gaia/tower
EnvironmentFile=-${RUN}/tower.env
EnvironmentFile=-${RUN}/seed.env
Environment=HOME=${RUN}
Environment=XDG_RUNTIME_DIR=${RUN}
Environment=TMPDIR=${RUN}
ExecStartPre=/bin/rm -f ${RUN}/${name}.sock
ExecStart=${BINDIR}/${name} server --socket ${RUN}/${name}.sock
Restart=on-failure
RestartSec=5
StartLimitIntervalSec=120
StartLimitBurst=10
NoNewPrivileges=yes
PrivateTmp=yes
ProtectSystem=strict
ReadWritePaths=${RUN}
StandardOutput=append:${RUN}/${name}.log
StandardError=append:${RUN}/${name}.log

[Install]
WantedBy=multi-user.target
EOF
}

install_nosocket_unit() {
  local name="$1"
  local unit="$UNITDIR/gaia-${name}.service"
  local start_cmd
  case "$name" in
    nestgate) start_cmd="${BINDIR}/nestgate server" ;;
    petaltongue) start_cmd="${BINDIR}/petaltongue server --socket ${RUN}/petaltongue.sock" ;;
    *) start_cmd="${BINDIR}/${name} server" ;;
  esac
  cat >"$unit" <<EOF
[Unit]
Description=Gaia Tower: ${name}
After=gaia-beardog.service network-online.target
Wants=gaia-beardog.service network-online.target
ConditionPathExists=${BINDIR}/${name}

[Service]
User=gaia
Group=gaia
WorkingDirectory=/home/gaia/tower
EnvironmentFile=-${RUN}/tower.env
EnvironmentFile=-${RUN}/seed.env
Environment=HOME=${RUN}
Environment=XDG_RUNTIME_DIR=${RUN}
Environment=TMPDIR=${RUN}
ExecStart=${start_cmd}
Restart=on-failure
RestartSec=5
StartLimitIntervalSec=120
StartLimitBurst=10
NoNewPrivileges=yes
PrivateTmp=yes
ProtectSystem=strict
ReadWritePaths=${RUN}
StandardOutput=append:${RUN}/${name}.log
StandardError=append:${RUN}/${name}.log

[Install]
WantedBy=multi-user.target
EOF
}

# target to pull nucleus stack
cat >"$UNITDIR/gaia-nucleus.target" <<'EOF'
[Unit]
Description=Gaia Tower FULL NUCLEUS
Wants=gaia-beardog.service gaia-songbird.service
After=gaia-beardog.service

[Install]
WantedBy=multi-user.target
EOF

enabled=()
skipped=()
for name in "${SOCK_PRIMALS[@]}"; do
  if [ -x "$BINDIR/$name" ]; then
    install_sock_unit "$name"
    systemctl enable "gaia-${name}.service" >/dev/null
    enabled+=("$name")
  else
    skipped+=("$name")
  fi
done

for name in "${NOSOCKET_PRIMALS[@]}"; do
  if [ -x "$BINDIR/$name" ]; then
    install_nosocket_unit "$name"
    systemctl enable "gaia-${name}.service" >/dev/null
    enabled+=("$name")
  else
    skipped+=("$name")
  fi
done

# wire Wants= into target for present bins
wants=""
for name in "${enabled[@]}"; do
  wants+=" gaia-${name}.service"
done
sed -i "s|^Wants=.*|Wants=gaia-beardog.service gaia-songbird.service${wants}|" "$UNITDIR/gaia-nucleus.target"

systemctl daemon-reload
systemctl enable gaia-nucleus.target >/dev/null

# start what we can without crash-looping nestgate/petaltongue first
for name in skunkbat swarmvine rhizocrypt loamspine sweetgrass sourdough bingocube squirrel coralreef barracuda toadstool biomeos; do
  if [ -x "$BINDIR/$name" ]; then
    systemctl restart "gaia-${name}.service" || true
  fi
done

sleep 2
echo "===== ENABLED ====="
printf '%s\n' "${enabled[@]}"
echo "===== SKIPPED (no bin) ====="
printf '%s\n' "${skipped[@]}"
echo "===== ACTIVE ====="
systemctl list-units 'gaia-*' --no-pager
echo "===== SOCKS ====="
ls -la "$RUN"/*.sock 2>/dev/null || true
'''

out = Path(__file__).with_name("_remote_tower_redox.sh")
out.write_bytes(content.encode("utf-8"))
print(f"wrote {out} ({out.stat().st_size} bytes)")
