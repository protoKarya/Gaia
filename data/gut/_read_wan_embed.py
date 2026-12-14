from pathlib import Path
import re
import urllib.request
import ssl

ctx = ssl.create_default_context()
url = "https://nestgate.io/play?room=murmuration&embed=1&cb=xyz999"
req = urllib.request.Request(
    url,
    headers={
        "User-Agent": "gaia-prove/1",
        "Cache-Control": "no-cache",
        "Pragma": "no-cache",
    },
)
with urllib.request.urlopen(req, context=ctx, timeout=25) as r:
    headers = dict(r.headers.items())
    body = r.read()

out = Path(r"n:\Gaia\data\gut\_wan_play_embed2.html")
out.write_bytes(body)
t = body.decode("utf-8", errors="replace")
h = re.search(r"<html[^>]*>", t, re.I)
b = re.search(r"<body[^>]*>", t, re.I)
print("status_headers", {k: headers.get(k) for k in ("cf-cache-status", "cf-ray", "age", "cache-control", "server", "content-length")})
print("html", (h.group(0) if h else "")[:240])
print("body", (b.group(0) if b else "")[:240])
print(
    "bytes",
    len(t),
    "embed_attr",
    bool(h and ("data-embed='1'" in h.group(0) or 'data-embed="1"' in h.group(0))),
    "play_embed_div",
    "id='play-embed'" in t or 'id="play-embed"' in t,
    "LABS",
    ">LABS<" in t,
)
