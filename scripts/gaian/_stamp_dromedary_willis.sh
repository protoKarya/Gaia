#!/bin/bash
set -eu
ROOT=/opt/Gaia/gardens/dromedary
cd "$ROOT"
export PATH="$HOME/.cargo/bin:/root/.cargo/bin:$PATH"
echo "=== build dromedary ==="
cargo build --release -p dromedary 2>&1 | tail -40
# binary path varies; find it
BIN=$(find target/release -maxdepth 1 -type f -name 'dromedary' | head -1)
test -n "$BIN"
test -x "$BIN"
echo "BIN=$BIN"
install -m 755 "$BIN" "$ROOT/target/release/dromedary"
systemctl restart gaia-dromedary
sleep 2
systemctl is-active gaia-dromedary
echo "=== prove via dromedary https ==="
curl -skS -m 8 -H 'Host: nestgate.io' 'https://127.0.0.1/play?room=murmuration&embed=1' -o /tmp/drom_emb.html
curl -skS -m 8 -H 'Host: nestgate.io' 'https://127.0.0.1/play' -o /tmp/drom_full.html
python3 - <<'PY'
from pathlib import Path
import re
for p in ['/tmp/drom_emb.html','/tmp/drom_full.html']:
    t=Path(p).read_text(errors='replace')
    h=re.search(r'<html[^>]*>', t, re.I)
    print(p, 'n=', len(t),
          'embed=', bool(h and "data-embed='1'" in h.group(0)),
          'play_embed=', "id='play-embed'" in t,
          'LABS=', '>LABS<' in t,
          'flybrain=', "href='/flybrain'" in t)
PY
