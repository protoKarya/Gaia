#!/bin/bash
# biomegate AORTA — mise en place + full heart install/rebuild
# Tower=beardog+songbird · Node=+toadstool · Nest=+nestgate · Full=+squirrel+biomeos+FOUNDATION
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive

ROOT_GAIA=/opt/Gaia
ROOT_BIOME=/opt/biomeOS
STAGE="${1:-/opt/Gaia/runtime/mise_en_place_stage}"
log() { echo "[AORTA] $*"; }

log "apt base tools"
apt-get update -qq
apt-get install -y -qq build-essential curl git ca-certificates pkg-config libssl-dev xz-utils unzip cmake ninja-build pkgconf >/dev/null

log "rustup (AORTA cargo publish)"
if [[ ! -x /root/.cargo/bin/cargo ]]; then
  curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y --default-toolchain stable --profile minimal
fi
# shellcheck disable=SC1091
source /root/.cargo/env
rustc --version
cargo --version
# keep crates.io creds
chmod 600 /root/.cargo/credentials.toml 2>/dev/null || true
[[ -f /opt/Gaia/runtime/librarian/crates.env ]] && chmod 600 /opt/Gaia/runtime/librarian/crates.env

log "mise toolchain manager"
if ! command -v mise >/dev/null 2>&1; then
  curl -fsSL https://mise.run | sh
  # shellcheck disable=SC1091
  [[ -f /root/.local/bin/mise ]] && export PATH="/root/.local/bin:$PATH"
  echo 'eval "$(/root/.local/bin/mise activate bash)"' >/etc/profile.d/mise.sh || true
fi
command -v mise && mise --version || log "mise optional — continue"

log "dirs"
mkdir -p "$ROOT_BIOME/primals" "$ROOT_GAIA/spore-store/primals" /usr/local/lib/gaia/bin \
  "$ROOT_GAIA/runtime/librarian" /run/biomeos "$ROOT_GAIA/bin"

# Inject bins from stage if present
if [[ -d "$STAGE/primals" ]]; then
  log "inject primal bins from stage"
  rsync -a --chmod=755 "$STAGE/primals/" "$ROOT_BIOME/primals/"
  rsync -a --chmod=755 "$STAGE/primals/" "$ROOT_GAIA/spore-store/primals/"
fi
if [[ -f "$STAGE/gaia-hud" ]]; then
  log "inject gaia-hud"
  install -m 755 "$STAGE/gaia-hud" /usr/local/lib/gaia/bin/gaia-hud
  install -m 755 "$STAGE/gaia-hud" "$ROOT_GAIA/bin/gaia-hud"
fi

# Symlink tower PATH
ln -sfn "$ROOT_BIOME/primals" /usr/local/lib/gaia/tower-bin
for b in "$ROOT_BIOME/primals"/*; do
  [[ -f "$b" && -x "$b" ]] || continue
  name=$(basename "$b")
  ln -sfn "$b" "/usr/local/bin/$name"
done
[[ -x /usr/local/lib/gaia/bin/gaia-hud ]] && ln -sfn /usr/local/lib/gaia/bin/gaia-hud /usr/local/bin/gaia-hud

# Systemd units for full nucleus extras
write_unit() {
  local name="$1" bin="$2" desc="$3"
  cat >"/etc/systemd/system/biomeos-${name}.service" <<EOF
[Unit]
Description=biomeOS ${desc}
After=network.target biomeos-beardog.service
Wants=biomeos-beardog.service
[Service]
Type=simple
Environment=FAMILY_ID=biomegate
Environment=BIOMEOS_SOCKET_DIR=/run/biomeos
Environment=FAMILY_SEED_PATH=/opt/biomeOS/.family.seed
EnvironmentFile=-/opt/biomeOS/.family.seed.env
EnvironmentFile=-/opt/Gaia/runtime/librarian/crates.env
ExecStartPre=/bin/mkdir -p /run/biomeos
ExecStart=/opt/biomeOS/primals/${bin} server
Restart=always
RestartSec=3
[Install]
WantedBy=multi-user.target
EOF
}

# only create if binary exists and unit missing/overwrite for rebuild
for pair in \
  "skunkbat:skunkbat:SkunkBat (Tower defense)" \
  "barracuda:barracuda:barraCuda" \
  "coralreef:coralreef:coralReef" \
  "swarmvine:swarmvine:swarmVine" \
  "bingocube:bingocube:bingoCube" \
  "petaltongue:petaltongue:petalTongue" \
  "biomeos:biomeos:biomeOS orchestrator" \
  "sourdough:sourdough:sourDough"
 do
  name="${pair%%:*}"; rest="${pair#*:}"; bin="${rest%%:*}"; desc="${rest#*:}"
  if [[ -x "$ROOT_BIOME/primals/$bin" ]]; then
    write_unit "$name" "$bin" "$desc"
  fi
done

# gaia-hud LAN face on heart (loopback + LAN)
if [[ -x /usr/local/lib/gaia/bin/gaia-hud ]]; then
  cat >/etc/systemd/system/biomegate-gaia-hud.service <<'EOF'
[Unit]
Description=biomeGate gaia-hud (AORTA LAN face)
After=network.target
[Service]
Type=simple
WorkingDirectory=/opt/Gaia
Environment=GAIA_GATE=biomeGate
Environment=RUST_LOG=info
EnvironmentFile=-/opt/Gaia/runtime/librarian/crates.env
ExecStart=/usr/local/lib/gaia/bin/gaia-hud --bind 0.0.0.0 --port 8095 --repo /opt/Gaia
Restart=always
RestartSec=3
[Install]
WantedBy=multi-user.target
EOF
fi

# aorta_cargo helper refresh
cat >/opt/Gaia/runtime/aorta_cargo.sh <<'EOF'
#!/bin/bash
set -euo pipefail
export PATH="/root/.cargo/bin:/root/.local/bin:${PATH}"
ENVF=/opt/Gaia/runtime/librarian/crates.env
[[ -f "$ENVF" ]] && set -a && . "$ENVF" && set +a
exec cargo "$@"
EOF
chmod 700 /opt/Gaia/runtime/aorta_cargo.sh

systemctl daemon-reload

log "enable + restart atomics (Tower → Node → Nest → extras)"
systemctl enable --now biomegate-footprint-static.service || true
for s in beardog songbird toadstool nestgate squirrel loamspine rhizocrypt sweetgrass; do
  systemctl enable --now "biomeos-${s}.service" || true
done
for s in skunkbat barracuda coralreef swarmvine bingocube petaltongue biomeos sourdough; do
  if [[ -f "/etc/systemd/system/biomeos-${s}.service" ]]; then
    systemctl enable --now "biomeos-${s}.service" || log "warn: ${s} failed to start"
  fi
done
if [[ -f /etc/systemd/system/biomegate-gaia-hud.service ]]; then
  systemctl enable --now biomegate-gaia-hud.service || true
fi
systemctl enable --now ollama.service tor@default.service || true
# enable HUD boot face if present
systemctl enable biomegate-hud-face.service 2>/dev/null || true

log "rebuild bounce (ordered)"
systemctl restart biomeos-beardog.service
sleep 2
systemctl restart biomeos-songbird.service
sleep 1
systemctl restart biomeos-toadstool.service biomeos-nestgate.service biomeos-squirrel.service || true
systemctl restart biomeos-loamspine.service biomeos-rhizocrypt.service biomeos-sweetgrass.service || true
systemctl restart biomegate-footprint-static.service || true
[[ -f /etc/systemd/system/biomegate-gaia-hud.service ]] && systemctl restart biomegate-gaia-hud.service || true

# stamp HEART
python3 - <<'PY'
import json, time, subprocess
from pathlib import Path
when = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
def active(u):
    try:
        return subprocess.check_output(["systemctl","is-active",u], text=True).strip()
    except Exception:
        return "unknown"
units = [
 "biomeos-beardog","biomeos-songbird","biomeos-toadstool","biomeos-nestgate","biomeos-squirrel",
 "biomeos-loamspine","biomeos-rhizocrypt","biomeos-sweetgrass","biomeos-skunkbat","biomeos-barracuda",
 "biomeos-coralreef","biomeos-swarmvine","biomeos-bingocube","biomeos-petaltongue","biomeos-biomeos",
 "biomeos-sourdough","biomegate-footprint-static","biomegate-gaia-hud","ollama","tor@default"
]
status = {u: active(u) for u in units}
heart = {
  "organ": "biomeGate-heart",
  "gate": "biomeGate",
  "when": when,
  "aorta": {
    "role": "biomegate is AORTA — all work through the heart",
    "crates_io": "hidden @ /opt/Gaia/runtime/librarian/crates.env (0600)",
    "cargo_helper": "/opt/Gaia/runtime/aorta_cargo.sh",
    "rustc": True,
    "mise": True
  },
  "atomics": {
    "tower": ["beardog","songbird"],
    "node": ["beardog","songbird","toadstool"],
    "nest": ["beardog","songbird","nestgate"],
    "full_nucleus": ["beardog","songbird","nestgate","squirrel","toadstool","biomeos"]
  },
  "services": status,
  "footprint": {
    "lan": "http://192.168.4.114:8096/",
    "wan": "https://footprint.primals.eco/",
    "hud_lan": "http://192.168.4.114:8095/"
  },
  "willis": {
    "thin": "http://170.64.190.68:8097/thin/",
    "spore": "http://170.64.190.68:8097/spore-store/"
  },
  "law": "mise en place on desk → inject → rebuild heart; bins compose atomics"
}
for p in [Path("/opt/Gaia/gates/biomegate/HEART.json"), Path("/opt/biomeOS/HEART.json")]:
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(heart, indent=2)+"\n")
print("HEART stamped", when)
print("active", sum(1 for v in status.values() if v=="active"), "/", len(status))
PY

log "prove"
/opt/Gaia/runtime/aorta_cargo.sh --version || true
curl -sS -o /dev/null -w "footprint:%{http_code}\n" http://127.0.0.1:8096/ || true
curl -sS -o /dev/null -w "hud:%{http_code}\n" http://127.0.0.1:8095/senses || true
systemctl is-active biomeos-beardog biomeos-songbird biomeos-toadstool biomeos-nestgate biomeos-squirrel biomegate-footprint-static
log "DONE heart AORTA rebuild"
