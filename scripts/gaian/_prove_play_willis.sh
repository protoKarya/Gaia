#!/bin/bash
set -eu
curl -sS -m 8 -H 'Host: nestgate.io' -o /tmp/emb.html 'http://127.0.0.1:8095/play?room=murmuration&embed=1'
curl -sS -m 8 -H 'Host: nestgate.io' -o /tmp/full.html 'http://127.0.0.1:8095/play'
python3 - <<'PY'
from pathlib import Path
import re

def m(path):
    t = Path(path).read_text(errors='replace')
    html_tag = re.search(r'<html[^>]*>', t, re.I)
    body_tag = re.search(r'<body[^>]*>', t, re.I)
    h = html_tag.group(0) if html_tag else ''
    b = body_tag.group(0) if body_tag else ''
    return {
        'n': len(t),
        'html_embed': "data-embed='1'" in h or 'data-embed="1"' in h,
        'body_sn_embed': 'sn-embed' in b,
        'body_sn_play': 'sn-play' in b,
        'has_rail_experiment': "data-rail='experiment'" in t,
        'has_labs_link': '>LABS<' in t,
        'has_flybrain_href': "href='/flybrain'" in t or 'href="/flybrain"' in t,
        'has_spore_science': 'sporePrint/science' in t,
        'has_play_embed_div': "id='play-embed'" in t or 'id="play-embed"' in t,
    }

print('emb', m('/tmp/emb.html'))
print('full', m('/tmp/full.html'))
PY
