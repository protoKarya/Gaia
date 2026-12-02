#!/bin/sh
set -e
mkdir -p /opt/Gaia/bin /usr/local/bin
BIN=/tmp/gaia-hud-build/release/gaia-hud
test -x "$BIN"
systemctl stop gaia-hud || true
cp "$BIN" /usr/local/bin/gaia-hud
cp "$BIN" /opt/Gaia/bin/gaia-hud
chmod 755 /usr/local/bin/gaia-hud /opt/Gaia/bin/gaia-hud
systemctl start gaia-hud
sleep 1
systemctl is-active gaia-hud
python3 - <<'PY'
from urllib.request import Request, urlopen
def get(p):
    b = urlopen(Request('http://127.0.0.1:8095'+p, headers={'Host':'kevin.primals.eco'}), timeout=8).read().decode('utf-8','replace')
    head = b[:80].replace('\n',' ')
    print(p, 'len', len(b), 'json', b.startswith('{'), 'Sandia', 'Sandia' in b, 'compiler', 'Select any living document' in b, 'tube-feet', 'tube-feet.js' in b, 'paintings-shell', 'ectoderm' in b or '365' in b[:400], 'head', head[:70])
get('/api/thymus/feet')
get('/hire')
get('/me')
get('/paintings')
PY
