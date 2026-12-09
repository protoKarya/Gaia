#!/usr/bin/env python3
from urllib.request import Request, urlopen

def get(path, extra=None):
    h = {"Host": "hud.primals.eco"}
    if extra:
        h.update(extra)
    r = Request("http://127.0.0.1:8095" + path, headers=h)
    return urlopen(r, timeout=8).read().decode("utf-8", "replace")

get("/", {"User-Agent": "Mozilla/5.0", "Sec-Fetch-Mode": "navigate", "CF-IPCountry": "US", "CF-Ray": "sense1-EWR"})
get("/hypothesis/", {"User-Agent": "python-requests/2.31", "CF-IPCountry": "JP", "CF-Ray": "sense2-NRT"})
get("/cogen/", {"User-Agent": "Mozilla/5.0 HeadlessChrome", "CF-IPCountry": "DE", "CF-Ray": "sense3-FRA"})
camp = get("/api/campfire")
rain = get("/api/rain")
print("CAMP", camp[:520])
print("RAIN_HEAD", rain[:420])
print("HAS_US", "US" in camp or "US" in rain)
print("HAS_AGENT", "agent" in camp or '"agent"' in rain)
print("V88", "v=88" in get("/"))
print("ERA", "golgiBody" in camp or "cellMembrane" in camp)
