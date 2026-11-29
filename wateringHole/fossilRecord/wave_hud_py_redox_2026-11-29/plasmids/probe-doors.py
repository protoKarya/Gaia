"""FOSSIL RECIPE. Living doors are /api/resume + wateringHole phi-cluster. Public hosts only."""
import json, ssl, urllib.request, urllib.error

CTX = ssl.create_default_context()
URLS = [
    ("resume", "https://hud.primals.eco/resume"),
    ("hud-senses", "https://hud.primals.eco/senses"),
    ("sporeprint", "https://hud.primals.eco/sporeprint"),
    ("p01", "https://hud.primals.eco/sporeprint/science/01_anderson_qs"),
    ("nestgate-path", "https://hud.primals.eco/nestgate"),
    ("wateringhole", "https://hud.primals.eco/wateringhole"),
    ("api-resume", "https://hud.primals.eco/api/resume"),
    ("pulse", "https://hud.primals.eco/pulse"),
    ("kevin-host", "https://kevin.primals.eco/"),
    ("nestgate-host", "https://nestgate.io/"),
    ("primals-host", "https://primals.eco/"),
]
out = []
for name, url in URLS:
    rec = {"name": name, "url": url, "status": None, "title": "", "ok": False}
    try:
        req = urllib.request.Request(url, method="GET", headers={"User-Agent": "GaiaDoorProbe/fossil"})
        with urllib.request.urlopen(req, timeout=12, context=CTX) as r:
            rec["status"] = r.status
            body = r.read(8000).decode("utf-8", "replace")
            rec["final"] = r.geturl()
            if "<title>" in body:
                rec["title"] = body.split("<title>", 1)[1].split("</title>", 1)[0][:80]
            rec["ok"] = 200 <= r.status < 400
    except urllib.error.HTTPError as e:
        rec["status"] = e.code
        rec["err"] = str(e.reason)
    except Exception as e:
        rec["err"] = type(e).__name__
    out.append(rec)
    print(("OK" if rec["ok"] else "NO"), rec["status"] or "---", name)
print(json.dumps(out))
