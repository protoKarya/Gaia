import json, urllib.request, urllib.error
from pathlib import Path

tok = None
for line in Path(r"C:\Users\mokke\Desktop\Gaia\runtime\librarian\cf.dns.env").read_text(encoding="utf-8").splitlines():
    if line.startswith("CF_API_TOKEN="):
        tok = line.split("=", 1)[1].strip().strip('"')
hdr = {"Authorization": "Bearer " + tok, "Content-Type": "application/json"}
FSN = "2.28.141.35"
SYD = "170.64.190.68"

def api(method, path, data=None):
    req = urllib.request.Request(
        "https://api.cloudflare.com/client/v4" + path,
        data=None if data is None else json.dumps(data).encode(),
        headers=hdr,
        method=method,
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status, json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        return e.code, json.loads(e.read().decode())

code, z = api("GET", "/zones?name=primals.eco")
if code != 200 or not z.get("result"):
    print("zone primals.eco", code, z.get("errors"))
    raise SystemExit(1)
zid = z["result"][0]["id"]
print("zone primals.eco ok")

code, recs = api("GET", f"/zones/{zid}/dns_records?per_page=100")
rows = recs.get("result") or []
print("records", len(rows))
have = []
for r in rows:
    if r.get("type") == "A":
        print(f"  A {r.get('name')} -> {r.get('content')} proxied={r.get('proxied')}")
        have.append((r.get("name"), r.get("content"), r.get("proxied"), r.get("id")))

# For each unique name that already has orange A to SYD, add FSN if missing.
names_syd = {n for n, c, p, i in have if c == SYD}
names_fsn = {n for n, c, p, i in have if c == FSN}
print("syd names", len(names_syd), "fsn already", len(names_fsn))
for name in sorted(names_syd):
    if name in names_fsn:
        print("skip already", name)
        continue
    code, body = api("POST", f"/zones/{zid}/dns_records", {
        "type": "A", "name": name, "content": FSN, "ttl": 1, "proxied": True,
    })
    ok = (body.get("success") is True) or code in (200, 201)
    print("ADD", name, "-> FSN", code, "ok" if ok else body.get("errors"))
