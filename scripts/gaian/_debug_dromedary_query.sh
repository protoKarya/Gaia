#!/bin/bash
set -eu
echo '=== dromedary config nestgate ==='
grep -nE 'nestgate|8095|query|upstream|proxy' /opt/Gaia/runtime/dromedary.vps.toml | head -60
echo '=== via dromedary :443 locally (Host nestgate) ==='
# hit dromedary the same way CF does
curl -skS -m 8 -H 'Host: nestgate.io' 'https://127.0.0.1/play?room=murmuration&embed=1' -o /tmp/drom_emb.html || true
curl -skS -m 8 -H 'Host: nestgate.io' 'http://127.0.0.1/play?room=murmuration&embed=1' -o /tmp/drom_emb_http.html || true
python3 - <<'PY'
from pathlib import Path
import re
for p in ['/tmp/drom_emb.html','/tmp/drom_emb_http.html','/tmp/emb.html']:
    path=Path(p)
    if not path.exists():
        print(p, 'MISSING'); continue
    t=path.read_text(errors='replace')
    h=re.search(r'<html[^>]*>', t, re.I)
    print(p, 'n=', len(t), 'html_embed=', bool(h and "data-embed='1'" in h.group(0)), 'play_embed=', "id='play-embed'" in t, 'LABS=', '>LABS<' in t)
PY
echo '=== sample dromedary source query handling ==='
rg -n 'query|RequestUri|path_and_query|\?' /opt/Gaia/gardens/dromedary/src -g '*.rs' 2>/dev/null | head -40 || true
