import json, urllib.request

def get(url):
    return json.loads(urllib.request.urlopen(url, timeout=60).read())

def post(url, body):
    req = urllib.request.Request(
        url, data=json.dumps(body).encode(), headers={"Content-Type": "application/json"}
    )
    return json.loads(urllib.request.urlopen(req, timeout=60).read())

m = get("http://127.0.0.1:8095/api/mesh-capabilities")
print("gates", [(g["id"], g["live_layer"], g.get("capabilities")) for g in m.get("gates") or []])
print("place", post("http://127.0.0.1:8095/api/capability-place", {"workload": "literature"}))
print("public", get("http://127.0.0.1:8095/api/commercial-capabilities").get("services", [])[:3])
