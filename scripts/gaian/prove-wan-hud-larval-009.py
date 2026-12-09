#!/usr/bin/env python3
import re
import urllib.request

URLS = [
    "https://hud.primals.eco/api/senses/capability",
    "https://hud.primals.eco/senses",
    "https://hud.primals.eco/static/js/gaia-orrery.js",
    "https://hud.primals.eco/static/js/gaia-globe-core.js",
    "https://hud.primals.eco/static/js/redox/emitted/senses-larval-gate.js",
]

for u in URLS:
    req = urllib.request.Request(
        u,
        headers={
            "Cache-Control": "no-cache",
            "Pragma": "no-cache",
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
            ),
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=25) as r:
            b = r.read()
            c = b.decode("utf-8", "replace")
            h = dict(r.headers)
            mark = "OTHER"
            if c.lstrip().startswith("<!DOCTYPE") or c.lstrip().startswith("<html"):
                mark = "HTML"
            if "senses-larval-gate" in c or "LARVAL = protective" in c:
                mark = "HAS_GATE"
            if "thin-2026" in c or ("RETIRED" in c and "orrery" in u):
                mark = "JELLY"
            print(
                f"OK {r.status} len={len(b)} cf={h.get('CF-Cache-Status')} mark={mark} {u}"
            )
            if u.rstrip("/").endswith("/senses"):
                scripts = re.findall(r"src=['\"]([^'\"]+)['\"]", c)
                print(f"  scripts={len(scripts)}")
                for s in scripts[:15]:
                    print("   ", s)
    except Exception as e:
        print("FAIL", u, e)
