
set -e
export PATH=/root/.cargo/bin:/opt/cargo/bin:/usr/bin:/bin
export CARGO_HOME=/opt/cargo RUSTUP_HOME=/opt/rustup
chmod 755 /opt/Gaia/runtime/willis_tend.py
cd /opt/Gaia/primals/gaia-hud-rs
cargo build --release --target-dir /tmp/gaia-hud-sense
systemctl stop gaia-hud
cp -f /tmp/gaia-hud-sense/release/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
systemctl start gaia-hud
systemctl daemon-reload
systemctl enable --now gaia-willis-tend
WILLIS_ONCE=1 python3 /opt/Gaia/runtime/willis_tend.py
systemctl is-active gaia-hud
systemctl is-active gaia-willis-tend
python3 -c "from urllib.request import Request,urlopen; print(urlopen(Request('http://127.0.0.1:8095/api/heart', headers={'Host':'hud.primals.eco'}), timeout=8).read()[:320].decode())"
