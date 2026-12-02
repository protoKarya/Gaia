#!/bin/sh
set -e
GAIA=/opt/Gaia
export PATH="/root/.cargo/bin:$PATH"
# place sources
for f in tube_feet.rs zola_hugo_live.rs kevin_bill.rs llms_door.rs living_shells.rs; do
  if [ -f "/tmp/$f" ]; then
    sed -i 's/\r$//' "/tmp/$f"
    cp "/tmp/$f" "$GAIA/primals/gaia-hud-rs/src/$f"
  fi
done
mkdir -p "$GAIA/static/js/redox" "$GAIA/static/edge" "$GAIA/data/gut"
for f in kevin-desk.js; do
  [ -f "/tmp/$f" ] && sed -i 's/\r$//' "/tmp/$f" && cp "/tmp/$f" "$GAIA/static/js/redox/$f"
done
for f in outer-triad-landing.json cf-outer-triad.json seo.json; do
  if [ -f "/tmp/$f" ]; then
    sed -i 's/\r$//' "/tmp/$f"
    cp "/tmp/$f" "$GAIA/static/$f" 2>/dev/null || true
    cp "/tmp/$f" "$GAIA/static/edge/$f" 2>/dev/null || true
  fi
done
[ -f /tmp/outer-triad-landing.json ] && cp /tmp/outer-triad-landing.json "$GAIA/data/gut/" && cp /tmp/outer-triad-landing.json "$GAIA/static/"
[ -f /tmp/seo.json ] && cp /tmp/seo.json "$GAIA/data/seo.json"
cd "$GAIA/primals/gaia-hud-rs"
cargo build --release 2>&1 | tail -20
systemctl restart gaia-hud
sleep 2
systemctl is-active gaia-hud
python3 - <<'PY'
import json, urllib.request
H={"Host":"kevin.primals.eco","Accept":"*/*"}
checks=[]
for path in ["/","/hire","/llms.txt","/static/outer-triad-landing.json","/static/cf-outer-triad.json","/api/feet","/api/bill"]:
  try:
    req=urllib.request.Request("http://127.0.0.1:8095"+path, headers=H)
    b=urllib.request.urlopen(req, timeout=10).read().decode("utf-8","replace")
    ok=1
    if path=="/":
      ok=1 if ("OUTER TRIAD" in b and "#who" in b and "water.primals.eco" in b and "kevin-desk" in b) else 0
    elif path=="/hire":
      ok=1 if ("Hire" in b or "resume" in b.lower() or "CV" in b) else 0
    elif path=="/llms.txt":
      ok=1 if ("Landing triad" in b and "kevin.primals.eco" in b and "water.primals.eco" in b) else 0
    elif "feet" in path:
      j=json.loads(b); feet=j.get("feet") or []
      parents={f.get("title"):f.get("parent") for f in feet}
      # hop check samples
      need=[
        ("HUD GIS","https://kevin.primals.eco/"),
        ("water","https://kevin.primals.eco/"),
        ("atlasHugged","https://kevin.primals.eco/"),
        ("thesis","https://kevin.primals.eco/"),
      ]
      ok=1
      for title,par in need:
        # find by title contains
        hit=None
        for f in feet:
          if title.lower() in (f.get("title") or "").lower():
            hit=f.get("parent"); break
        if hit!=par: ok=0; print("feet_parent_fail", title, hit, "want", par)
    elif "triad" in path or path.endswith(".json"):
      ok=1 if ("kevin" in b and "water" in b and "hud" in b) else 0
    print(path, "change" if ok else "miss", ok)
    checks.append(ok)
  except Exception as e:
    print(path, "err", type(e).__name__, 0); checks.append(0)
print("triad_verify", 1 if all(checks) else 0, "n", len(checks), "sum", sum(checks))
PY
# stamp faces
python3 - <<'PY'
import subprocess
KEY="/root/.ssh/syd-to-faces"
opt=["-i",KEY,"-o","BatchMode=yes","-o","StrictHostKeyChecking=accept-new","-o","ConnectTimeout=14"]
files=[
 "/opt/Gaia/static/outer-triad-landing.json",
 "/opt/Gaia/static/cf-outer-triad.json",
 "/opt/Gaia/static/js/redox/kevin-desk.js",
]
faces=["2.28.141.35","155.138.203.137","40.160.96.29"]
for ip in faces:
  for src in files:
    name=src.split("/")[-1]
    subprocess.run(["scp"]+opt+[src, f"root@{ip}:/tmp/{name}"], timeout=40)
    dest="/opt/Gaia/static/" + ("js/redox/" if name.endswith(".js") else "")
    edge="" if name.endswith(".js") else " && mkdir -p /opt/Gaia/static/edge && cp /tmp/{0} /opt/Gaia/static/edge/".format(name)
    subprocess.run(["ssh"]+opt+[f"root@{ip}", f"mkdir -p {dest} /opt/Gaia/static/edge; cp /tmp/{name} {dest}{name}{edge}; echo {ip}:{name}:1"], timeout=25)
print("faces_stamped", 1)
PY
