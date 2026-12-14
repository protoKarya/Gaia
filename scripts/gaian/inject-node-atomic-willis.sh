#!/usr/bin/env bash
# Inject persistent NODE ATOMICS (toadStool · barraCuda · coralReef) onto Willis faces.
# Law: systemd Restart=always · tcp_only loopback · GPU optional on VPS.
set -euo pipefail

REPO="${GAIA_REPO:-/tmp/gaia-node-atomic-stage}"
BIN_SRC="${BIN_SRC:-}"
KEY="${SSH_KEY:-$HOME/.ssh/id_ed25519_vps}"
SSH_OPTS=(-i "$KEY" -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12)

# Reachable Circle of Willis faces (2026-12-10 probe)
FACES=(
  "golgiHetzner:2.28.141.35"
  "golgiBody:40.160.96.29"
  "golgiVultrAtl:155.138.203.137"
)

if [[ -z "$BIN_SRC" ]]; then
  if [[ -d /n/Gaia/depot/ecoprimal-nucleus/linux-x86_64 ]]; then
    BIN_SRC=/n/Gaia/depot/ecoprimal-nucleus/linux-x86_64
  elif [[ -d N:/Gaia/depot/ecoprimal-nucleus/linux-x86_64 ]]; then
    BIN_SRC=N:/Gaia/depot/ecoprimal-nucleus/linux-x86_64
  elif [[ -d "$HOME/Gaia/depot/ecoprimal-nucleus/linux-x86_64" ]]; then
    BIN_SRC=$HOME/Gaia/depot/ecoprimal-nucleus/linux-x86_64
  else
    echo "BIN_SRC required (linux-x86_64 depot)"
    exit 1
  fi
fi

for b in toadstool barracuda coralreef; do
  [[ -f "$BIN_SRC/$b" ]] || { echo "missing $BIN_SRC/$b"; exit 1; }
done

REMOTE_SETUP=$(cat <<'REMOTE'
set -euo pipefail
FAMILY="${FAMILY_ID:-willis}"
ROOT=/opt/biomeOS
BIN=$ROOT/primals
RUN=$ROOT/run/node-atomic
mkdir -p "$BIN" "$RUN" /run/biomeos /var/log/gaia
install -m 755 /tmp/node-atomic-bins/toadstool "$BIN/toadstool"
install -m 755 /tmp/node-atomic-bins/barracuda "$BIN/barracuda"
install -m 755 /tmp/node-atomic-bins/coralreef "$BIN/coralreef"
ln -sfn "$BIN/toadstool" /usr/local/bin/toadstool
ln -sfn "$BIN/barracuda" /usr/local/bin/barracuda
ln -sfn "$BIN/coralreef" /usr/local/bin/coralreef

cat >/etc/tmpfiles.d/gaia-node-atomic.conf <<EOF
d /run/biomeos 0755 root root -
d $RUN 0755 root root -
d /var/log/gaia 0755 root root -
EOF
systemd-tmpfiles --create /etc/tmpfiles.d/gaia-node-atomic.conf || true

# Discovery manifests (tcp peers on loopback)
mkdir -p /run/xdg/ecoPrimals/discovery
cat >/run/xdg/ecoPrimals/coralreef-$FAMILY.json <<EOF
{"primal":"coralreef","family":"$FAMILY","provides":["shader.compile","shader.compile.wgsl","shader.compile.cpu","shader.validate"],"transports":{"jsonrpc":"127.0.0.1:7794"}}
EOF
cat >/run/xdg/ecoPrimals/toadstool-$FAMILY.json <<EOF
{"primal":"toadstool","family":"$FAMILY","provides":["compute.dispatch","compute.dispatch.submit","compute.dispatch.result"],"transports":{"jsonrpc":"127.0.0.1:7792"}}
EOF
cat >/run/xdg/ecoPrimals/barracuda-$FAMILY.json <<EOF
{"primal":"barracuda","family":"$FAMILY","provides":["gpu_compute","tensor_ops","ml","math"],"transports":{"jsonrpc":"127.0.0.1:7793"}}
EOF
cp -f /run/xdg/ecoPrimals/*.json /run/xdg/ecoPrimals/discovery/ 2>/dev/null || true

write_unit() {
  local name="$1" bin="$2" port="$3" args="$4"
  cat >"/etc/systemd/system/node-atomic-${name}.service" <<EOF
[Unit]
Description=NODE ATOMIC ${name} (:${port}) · Willis persist
After=network.target
Wants=network-online.target

[Service]
Type=simple
Environment=FAMILY_ID=${FAMILY}
Environment=PRIMAL_BIND_MODE=tcp_only
Environment=TOADSTOOL_SECURITY_WARNING_ACKNOWLEDGED=1
Environment=XDG_RUNTIME_DIR=/run/xdg
Environment=ECOPRIMALS_DISCOVERY_DIR=ecoPrimals
Environment=BARRACUDA_SHADER_COMPILER_ADDR=127.0.0.1:7794
Environment=BARRACUDA_SHADER_COMPILER_PORT=7794
Environment=BARRACUDA_DISPATCH_ADDR=127.0.0.1:7792
Environment=BARRACUDA_REQUIRE_GPU=0
Environment=BARRACUDA_GPU_ADAPTER=AUTO
WorkingDirectory=${ROOT}
ExecStartPre=/bin/mkdir -p /run/xdg/ecoPrimals/discovery ${RUN} /var/log/gaia
ExecStart=${BIN}/${bin} ${args}
Restart=always
RestartSec=3
StartLimitIntervalSec=0
StandardOutput=append:/var/log/gaia/node-atomic-${name}.log
StandardError=append:/var/log/gaia/node-atomic-${name}.err

[Install]
WantedBy=multi-user.target
EOF
}

write_unit coralreef coralreef 7794 "server --bind-mode tcp_only --port 7794"
write_unit toadstool toadstool 7792 "server --bind 127.0.0.1:7792 --register"
write_unit barracuda barracuda 7793 "server --bind-mode tcp_only --port 7793"

cat >/etc/systemd/system/node-atomic.target <<EOF
[Unit]
Description=NODE ATOMICS (coralReef · toadStool · barraCuda)
Wants=node-atomic-coralreef.service node-atomic-toadstool.service node-atomic-barracuda.service
After=node-atomic-coralreef.service node-atomic-toadstool.service node-atomic-barracuda.service
[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable node-atomic-coralreef.service node-atomic-toadstool.service node-atomic-barracuda.service node-atomic.target
systemctl restart node-atomic-coralreef.service
sleep 2
systemctl restart node-atomic-toadstool.service
sleep 1
systemctl restart node-atomic-barracuda.service
sleep 2
systemctl is-active node-atomic-coralreef node-atomic-toadstool node-atomic-barracuda || true
ss -lntp 2>/dev/null | grep -E ':7792|:7793|:7794' || true
python3 - <<'PY'
import json, time, subprocess
from pathlib import Path
def active(u):
    try:
        return subprocess.check_output(["systemctl","is-active",u], text=True).strip()
    except Exception:
        return "unknown"
stamp={
  "organ":"node-atomic-willis",
  "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
  "law":"NODE ATOMICS persist · Restart=always · loopback tcp · GPU optional",
  "units":{u: active(u) for u in [
    "node-atomic-coralreef","node-atomic-toadstool","node-atomic-barracuda","node-atomic.target"]},
  "ports":{"toadstool":7792,"barracuda":7793,"coralreef":7794},
}
Path("/opt/Gaia/data/gut").mkdir(parents=True, exist_ok=True)
Path("/opt/Gaia/data/gut/node-atomic-willis.json").write_text(json.dumps(stamp, indent=2))
print(json.dumps(stamp, indent=2))
PY
REMOTE
)

echo "BIN_SRC=$BIN_SRC KEY=$KEY"
RESULTS=()
for face in "${FACES[@]}"; do
  name="${face%%:*}"
  ip="${face##*:}"
  echo "===== INJECT NODE ATOMIC → $name ($ip) ====="
  if ! ssh "${SSH_OPTS[@]}" "root@$ip" "mkdir -p /tmp/node-atomic-bins /opt/Gaia/data/gut"; then
    echo "SKIP $name ssh failed"
    RESULTS+=("$name:ssh_fail")
    continue
  fi
  scp "${SSH_OPTS[@]}" "$BIN_SRC/toadstool" "$BIN_SRC/barracuda" "$BIN_SRC/coralreef" "root@$ip:/tmp/node-atomic-bins/" || {
    echo "SKIP $name scp failed"; RESULTS+=("$name:scp_fail"); continue
  }
  if FAMILY_ID="$name" ssh "${SSH_OPTS[@]}" "root@$ip" "bash -s" <<<"$REMOTE_SETUP"; then
    RESULTS+=("$name:ok")
  else
    RESULTS+=("$name:setup_fail")
  fi
done

echo "=== RESULTS ==="
printf '%s\n' "${RESULTS[@]}"
