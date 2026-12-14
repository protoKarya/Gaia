#!/usr/bin/env bash
# Remote: install + enable persistent NODE ATOMICS (run on Willis face).
set -euo pipefail
FAMILY="${FAMILY_ID:-willis}"
ROOT=/opt/biomeOS
BIN=$ROOT/primals
RUN=$ROOT/run/node-atomic
mkdir -p "$BIN" "$RUN" /run/biomeos /var/log/gaia /run/xdg/ecoPrimals/discovery /opt/Gaia/data/gut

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
d /run/xdg/ecoPrimals/discovery 0755 root root -
EOF
systemd-tmpfiles --create /etc/tmpfiles.d/gaia-node-atomic.conf || true

cat >/run/xdg/ecoPrimals/coralreef-${FAMILY}.json <<EOF
{"primal":"coralreef","family":"${FAMILY}","provides":["shader.compile","shader.compile.wgsl","shader.compile.cpu","shader.validate"],"transports":{"jsonrpc":"127.0.0.1:7794"}}
EOF
cat >/run/xdg/ecoPrimals/toadstool-${FAMILY}.json <<EOF
{"primal":"toadstool","family":"${FAMILY}","provides":["compute.dispatch","compute.dispatch.submit","compute.dispatch.result"],"transports":{"jsonrpc":"127.0.0.1:7792"}}
EOF
cat >/run/xdg/ecoPrimals/barracuda-${FAMILY}.json <<EOF
{"primal":"barracuda","family":"${FAMILY}","provides":["gpu_compute","tensor_ops","ml","math"],"transports":{"jsonrpc":"127.0.0.1:7793"}}
EOF
cp -f /run/xdg/ecoPrimals/*.json /run/xdg/ecoPrimals/discovery/ || true

write_unit() {
  local name="$1" bin="$2" port="$3" args="$4"
  cat >"/etc/systemd/system/node-atomic-${name}.service" <<EOF
[Unit]
Description=NODE ATOMIC ${name} (:${port}) · Willis persist
After=network.target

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
sleep 3
echo "=== status ==="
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
Path("/opt/Gaia/data/gut/node-atomic-willis.json").write_text(json.dumps(stamp, indent=2))
print(json.dumps(stamp, indent=2))
PY
