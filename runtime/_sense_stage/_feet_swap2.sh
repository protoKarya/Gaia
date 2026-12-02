#!/bin/sh
set -e
install -m 755 /tmp/gaia-hud-build/release/gaia-hud /opt/Gaia/primals/gaia-hud-rs/target/release/gaia-hud
install -m 755 /tmp/gaia-hud-build/release/gaia-hud /usr/local/bin/gaia-hud
install -m 755 /tmp/gaia-hud-build/release/gaia-hud /opt/Gaia/bin/gaia-hud
systemctl restart gaia-hud
sleep 1
python3 /tmp/cv_probe.py
python3 - <<'PY'
from urllib.request import Request, urlopen
def get(p):
    b = urlopen(Request("http://127.0.0.1:8095" + p, headers={"Host": "kevin.primals.eco"}), timeout=8).read().decode("utf-8", "replace")
    print(p, "json", b.startswith("{"), "len", len(b), "Sandia", "Sandia" in b, "js", "tube-feet.js" in b, "compiler", "Select any living document" in b)
for p in ("/api/thymus/feet", "/hire", "/me", "/paintings"):
    get(p)
PY
