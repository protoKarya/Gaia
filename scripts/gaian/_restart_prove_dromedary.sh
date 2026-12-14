#!/bin/bash
set -eu
systemctl restart gaia-dromedary
sleep 2
systemctl is-active gaia-dromedary
curl -skS -m 8 -H 'Host: nestgate.io' 'https://127.0.0.1/play?room=murmuration&embed=1' -o /tmp/drom_emb.html
curl -skS -m 8 -H 'Host: nestgate.io' 'https://127.0.0.1/play' -o /tmp/drom_full.html
python3 - <<'PY'
from pathlib import Path
import re
for p in ['/tmp/drom_emb.html', '/tmp/drom_full.html']:
    t = Path(p).read_text(errors='replace')
    h = re.search(r'<html[^>]*>', t, re.I)
    print(
        p,
        'n=', len(t),
        'embed=', bool(h and "data-embed='1'" in h.group(0)),
        'play_embed=', "id='play-embed'" in t,
        'LABS=', '>LABS<' in t,
        'flybrain=', "href='/flybrain'" in t,
    )
PY
