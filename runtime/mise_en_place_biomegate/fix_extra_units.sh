#!/bin/bash
set -euo pipefail
# bingocube
sed -i 's|ExecStart=/opt/biomeOS/primals/bingocube server|ExecStart=/opt/biomeOS/primals/bingocube serve|' /etc/systemd/system/biomeos-bingocube.service
# swarmvine ? no subcommand
sed -i 's|ExecStart=/opt/biomeOS/primals/swarmvine server|ExecStart=/opt/biomeOS/primals/swarmvine|' /etc/systemd/system/biomeos-swarmvine.service
# biomeos nucleus
sed -i 's|ExecStart=/opt/biomeOS/primals/biomeos server|ExecStart=/opt/biomeOS/primals/biomeos nucleus|' /etc/systemd/system/biomeos-biomeos.service
# sourdough is CLI tooling ? disable crash loop
systemctl disable --now biomeos-sourdough.service || true
rm -f /etc/systemd/system/multi-user.target.wants/biomeos-sourdough.service
# keep unit as oneshot helper doc
cat >/etc/systemd/system/biomeos-sourdough.service <<EOF
[Unit]
Description=biomeOS sourDough (CLI tooling ? not a daemon)
[Service]
Type=oneshot
ExecStart=/bin/true
RemainAfterExit=yes
[Install]
WantedBy=
EOF
systemctl daemon-reload
systemctl restart biomeos-bingocube biomeos-swarmvine biomeos-biomeos
sleep 2
systemctl is-active biomeos-bingocube biomeos-swarmvine biomeos-biomeos biomeos-beardog biomeos-songbird biomeos-toadstool biomeos-nestgate biomeos-squirrel biomegate-gaia-hud biomegate-footprint-static
