from pathlib import Path
import re
import urllib.request
import ssl

ctx = ssl.create_default_context()

def fetch(url: str, out: Path) -> None:
    req = urllib.request.Request(url, headers={"User-Agent": "gaia-prove/1", "Cache-Control": "no-cache"})
    with urllib.request.urlopen(req, context=ctx, timeout=25) as r:
        out.write_bytes(r.read())

def m(t: str) -> dict:
    html_tag = re.search(r"<html[^>]*>", t, re.I)
    body_tag = re.search(r"<body[^>]*>", t, re.I)
    h = html_tag.group(0) if html_tag else ""
    b = body_tag.group(0) if body_tag else ""
    return {
        "bytes": len(t),
        "html_embed": ("data-embed='1'" in h) or ('data-embed="1"' in h),
        "body_sn_embed": "sn-embed" in b,
        "body_sn_play": "sn-play" in b,
        "has_rail_experiment": "data-rail='experiment'" in t,
        "has_labs_link": ">LABS<" in t,
        "has_flybrain_href": "href='/flybrain'" in t or 'href="/flybrain"' in t,
        "has_spore_science": "sporePrint/science" in t,
        "has_play_embed_div": "id='play-embed'" in t or 'id="play-embed"' in t,
    }

base = Path(r"n:\Gaia\data\gut")
fetch("https://nestgate.io/play?room=murmuration&embed=1&nocache=2", base / "_wan_play_embed.html")
fetch("https://nestgate.io/play?nocache=2", base / "_wan_play_full.html")
for name in ("_wan_play_embed.html", "_wan_play_full.html"):
    t = (base / name).read_text(encoding="utf-8", errors="replace")
    print(name, m(t))
