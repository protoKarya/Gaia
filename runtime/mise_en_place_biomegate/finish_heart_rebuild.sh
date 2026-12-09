#!/bin/bash
set -euo pipefail
export PATH="/root/.cargo/bin:/root/.local/bin:${PATH}"
STAGE=/opt/Gaia/runtime/mise_en_place_stage
ROOT_BIOME=/opt/biomeOS
ROOT_GAIA=/opt/Gaia

mkdir -p /usr/local/lib/gaia/bin "$ROOT_GAIA/bin" "$ROOT_BIOME/primals" /run/biomeos
rsync -a --chmod=755 "$STAGE/primals/" "$ROOT_BIOME/primals/"
rsync -a --chmod=755 "$STAGE/primals/" "$ROOT_GAIA/spore-store/primals/"
install -m 755 "$STAGE/gaia-hud" /usr/local/lib/gaia/bin/gaia-hud
install -m 755 "$STAGE/gaia-hud" "$ROOT_GAIA/bin/gaia-hud"
ln -sfn "$ROOT_BIOME/primals" /usr/local/lib/gaia/tower-bin
for b in "$ROOT_BIOME/primals"/*; do
  [[ -f "$b" && -x "$b" ]] || continue
  ln -sfn "$b" "/usr/local/bin/$(basename "$b")"
done
ln -sfn /usr/local/lib/gaia/bin/gaia-hud /usr/local/bin/gaia-hud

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

write_unit skunkbat skunkbat "SkunkBat"
write_unit barracuda barracuda "barraCuda"
write_unit coralreef coralreef "coralReef"
write_unit swarmvine swarmvine "swarmVine"
write_unit bingocube bingocube "bingoCube"
write_unit petaltongue petaltongue "petalTongue"
write_unit biomeos biomeos "biomeOS orchestrator"
write_unit sourdough sourdough "sourDough"

cat >/etc/systemd/system/biomegate-gaia-hud.service <<'EOF'
[Unit]
Description=biomeGate gaia-hud AORTA LAN face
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
systemctl enable --now biomegate-footprint-static.service || true

CORE=(beardog songbird toadstool nestgate squirrel loamspine rhizocrypt sweetgrass)
EXTRA=(skunkbat barracuda coralreef swarmvine bingocube petaltongue biomeos sourdough)
for s in "${CORE[@]}" "${EXTRA[@]}"; do
  systemctl enable --now "biomeos-${s}.service" || echo "WARN:$s"
done
systemctl enable --now biomegate-gaia-hud.service || echo WARN:hud
systemctl enable --now ollama.service tor@default.service || true
systemctl enable biomegate-hud-face.service || true

systemctl restart biomeos-beardog.service
sleep 2
systemctl restart biomeos-songbird.service
sleep 1
for s in toadstool nestgate squirrel loamspine rhizocrypt sweetgrass "${EXTRA[@]}"; do
  systemctl restart "biomeos-${s}.service" || true
done
systemctl restart biomegate-footprint-static.service biomegate-gaia-hud.service || true

python3 <<'PY'
import json, time, subprocess
from pathlib import Path
when = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())

def active(u):
    try:
        return subprocess.check_output(["systemctl", "is-active", u], text=True).strip()
    except Exception:
        return "unknown"

units = [
    "biomeos-beardog", "biomeos-songbird", "biomeos-toadstool", "biomeos-nestgate",
    "biomeos-squirrel", "biomeos-loamspine", "biomeos-rhizocrypt", "biomeos-sweetgrass",
    "biomeos-skunkbat", "biomeos-barracuda", "biomeos-coralreef", "biomeos-swarmvine",
    "biomeos-bingocube", "biomeos-petaltongue", "biomeos-biomeos", "biomeos-sourdough",
    "biomegate-footprint-static", "biomegate-gaia-hud", "ollama", "tor@default",
]
status = {u: active(u) for u in units}
heart = {
    "organ": "biomeGate-heart",
    "gate": "biomeGate",
    "when": when,
    "aorta": {"role": "AORTA", "cargo": True, "mise": True, "rustc": True},
    "atomics": {
        "tower": ["beardog", "songbird"],
        "node": ["beardog", "songbird", "toadstool"],
        "nest": ["beardog", "songbird", "nestgate"],
        "full": ["beardog", "songbird", "nestgate", "squirrel", "toadstool", "biomeos"],
    },
    "services": status,
    "footprint": {"lan": "http://192.168.4.114:8096/", "hud": "http://192.168.4.114:8095/"},
    "law": "mise en place desk -> inject -> rebuild heart; bins compose atomics",
}
for p in [Path("/opt/Gaia/gates/biomegate/HEART.json"), Path("/opt/biomeOS/HEART.json")]:
    p.write_text(json.dumps(heart, indent=2) + "\n")
print("active", sum(1 for v in status.values() if v == "active"), "/", len(status))
for u, v in status.items():
    print(f"  {u}: {v}")
PY

echo PROVE
/opt/Gaia/runtime/aorta_cargo.sh --version
mise --version || true
curl -sS -o /dev/null -w "fp:%{http_code}\n" http://127.0.0.1:8096/
curl -sS -o /dev/null -w "hud:%{http_code}\n" http://127.0.0.1:8095/senses || true
which beardog songbird gaia-hud
echo DONE
