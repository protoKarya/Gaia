
set -e
export PATH=/root/.cargo/bin:/opt/cargo/bin:/usr/bin:/bin
export CARGO_HOME=/opt/cargo RUSTUP_HOME=/opt/rustup
chmod 600 /opt/Gaia/runtime/librarian/gaia.mcp.env
mkdir -p /etc/systemd/system/gaia-hud.service.d
printf '[Service]\nEnvironmentFile=-/opt/Gaia/runtime/librarian/gaia.mcp.env\n' > /etc/systemd/system/gaia-hud.service.d/mcp.conf
cd /opt/Gaia/primals/gaia-hud-rs
cargo build --release --target-dir /tmp/gaia-hud-sense
systemctl stop gaia-hud
cp -f /tmp/gaia-hud-sense/release/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
systemctl daemon-reload
systemctl start gaia-hud
KEY=/root/.ssh/syd-to-faces
for h in 2.28.141.35 155.138.203.137 108.160.128.29 40.160.96.29; do
  scp -i $KEY -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12 \
    /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud root@$h:/tmp/gaia-hud || continue
  scp -i $KEY -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12 \
    /opt/Gaia/runtime/librarian/gaia.mcp.env root@$h:/tmp/gaia.mcp.env || true
  ssh -i $KEY -o BatchMode=yes -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new -o ConnectTimeout=12 root@$h \
    'mkdir -p /opt/Gaia/runtime/librarian /etc/systemd/system/gaia-hud.service.d /opt/Gaia/primals/gaia-hud-rs/target/release;
     cp -f /tmp/gaia.mcp.env /opt/Gaia/runtime/librarian/gaia.mcp.env 2>/dev/null || true; chmod 600 /opt/Gaia/runtime/librarian/gaia.mcp.env 2>/dev/null || true;
     printf "[Service]\nEnvironmentFile=-/opt/Gaia/runtime/librarian/gaia.mcp.env\n" > /etc/systemd/system/gaia-hud.service.d/mcp.conf;
     systemctl stop gaia-hud; cp -f /tmp/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud; cp -f /tmp/gaia-hud /usr/local/bin/gaia-hud 2>/dev/null || true;
     systemctl daemon-reload; systemctl start gaia-hud; systemctl is-active gaia-hud' || echo FAIL
done
echo SQUIRREL
ls -d /opt/Gaia/primals/squirrel 2>/dev/null || echo NO_SQUIRREL_TREE
free -m | head -2
ss -lntp | grep -E '8095|9000|3142' || true
python3 - <<'PY'
from urllib.request import Request, urlopen
r = Request("http://127.0.0.1:8095/.well-known/mcp.json", headers={"Host":"hud.primals.eco"})
print("MCP", urlopen(r, timeout=8).read()[:420].decode())
r = Request("http://127.0.0.1:8095/mcp", data=b'{"jsonrpc":"2.0","id":1,"method":"initialize","params":{}}', headers={"Host":"hud.primals.eco","Content-Type":"application/json"})
print("INIT", urlopen(r, timeout=8).read()[:280].decode())
r = Request("http://127.0.0.1:8095/api/chiasm", headers={"Host":"hud.primals.eco"})
b = urlopen(r, timeout=8).read().decode()
print("CHIASM_LAN", "192.168." in b, "painted" in b)
PY
systemctl is-active gaia-hud
