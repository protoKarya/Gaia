#!/usr/bin/env python3
from urllib.request import Request, urlopen

def hit(path, extra):
    h = {"Host": "hud.primals.eco", "User-Agent": "Mozilla/5.0", "Sec-Fetch-Mode": "navigate"}
    h.update(extra)
    r = Request("http://127.0.0.1:8095" + path, headers=h)
    urlopen(r, timeout=8).read()

hit("/sporeprint/", {"CF-IPCountry": "US", "CF-Ray": "trv1-EWR"})
hit("/sporeprint/", {"CF-IPCountry": "FR", "CF-Ray": "trv2-CDG"})
hit("/sporeprint/cogen/", {"CF-IPCountry": "US", "CF-Ray": "trv1-EWR"})
hit("/hypothesis/", {"CF-IPCountry": "JP", "CF-Ray": "trv3-NRT"})
camp = urlopen(Request("http://127.0.0.1:8095/api/campfire", headers={"Host": "hud.primals.eco"}), timeout=8).read().decode()
print("CAMP", camp[:700])
print("NOW", '"now"' in camp and "humans" in camp)
print("NEARBY", "nearby" in camp)
print("PATHS", "sporeprint" in camp)
print("ARCH", any(a in camp for a in ("teacher", "probe", "visitor", "explorer", "scout")))
print("THEN_NOT_HEADLINE", camp.find('"then"') > 0)
