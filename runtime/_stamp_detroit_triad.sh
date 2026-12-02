#!/bin/sh
set -e
GAIA=/opt/Gaia
export PATH="/root/.cargo/bin:$PATH"
SRC="$GAIA/primals/gaia-hud-rs/src"
for f in tube_feet.rs zola_hugo_live.rs detroit_bill.rs llms_door.rs living_shells.rs gate_thymus.rs main.rs; do
  if [ -f "/tmp/$f" ]; then
    sed -i 's/\r$//' "/tmp/$f"
    cp "/tmp/$f" "$SRC/$f"
  fi
done
mkdir -p "$GAIA/static/js/redox" "$GAIA/static/edge" "$GAIA/data/gut"
for f in detroit-desk.js; do
  [ -f "/tmp/$f" ] && sed -i 's/\r$//' "/tmp/$f" && cp "/tmp/$f" "$GAIA/static/js/redox/$f"
done
for f in detroit-public-triad.json cf-detroit-triad.json seo.json; do
  if [ -f "/tmp/$f" ]; then
    sed -i 's/\r$//' "/tmp/$f"
    case "$f" in
      seo.json) cp "/tmp/$f" "$GAIA/data/seo.json" ;;
      *)
        cp "/tmp/$f" "$GAIA/static/$f"
        cp "/tmp/$f" "$GAIA/static/edge/$f"
        ;;
    esac
  fi
done
[ -f /tmp/detroit-public-triad.json ] && cp /tmp/detroit-public-triad.json "$GAIA/data/gut/"
cd "$GAIA/primals/gaia-hud-rs"
cargo build --release 2>&1 | tail -25
systemctl restart gaia-hud
sleep 2
systemctl is-active gaia-hud
python3 - <<'PY'
import json, urllib.request
def get(host, path):
    req=urllib.request.Request("http://127.0.0.1:8095"+path, headers={"Host":host,"Accept":"*/*"})
    return urllib.request.urlopen(req, timeout=12).read().decode("utf-8","replace")
checks=[]
# detroit face
b=get("detroit.primals.eco","/")
ok=1 if ("PUBLIC TRIAD" in b and "publicRecord" in b and "defendDetroit" in b and "detroit-desk" in b) else 0
print("/", "change", ok); checks.append(ok)
# llms
b=get("detroit.primals.eco","/llms.txt")
ok=1 if ("Detroit Landing triad" in b and "publicRecord" in b and "defendDetroit" in b) else 0
print("llms", "change", ok); checks.append(ok)
# catalog
b=get("detroit.primals.eco","/static/detroit-public-triad.json")
ok=1 if ("detroit" in b and "publicRecord" in b and "defendDetroit" in b) else 0
print("catalog", "change", ok); checks.append(ok)
# api detroit
b=get("hud.primals.eco","/api/detroit")
j=json.loads(b)
ok=1 if j.get("ok") and (j.get("public_triad") or j.get("outer_triad")) else 0
print("api/detroit", "change", ok); checks.append(ok)
# feet parents
b=get("hud.primals.eco","/api/feet")
j=json.loads(b)
feet=j.get("feet") or []
need={
 "publicRecord evidence":"https://detroit.primals.eco/",
 "defendDetroit org":"https://detroit.primals.eco/",
 "tuebor defend":"https://detroit.primals.eco/",
}
ok=1
for title,par in need.items():
    hit=None
    for f in feet:
        if f.get("title")==title:
            hit=f.get("parent"); break
    if hit!=par:
        ok=0; print("feet_fail", title, hit, "want", par)
print("feet", "change", ok); checks.append(ok)
# kevin regression
b=get("kevin.primals.eco","/")
ok=1 if ("OUTER TRIAD" in b and "water.primals.eco" in b) else 0
print("kevin_regress", "change", ok); checks.append(ok)
b=get("kevin.primals.eco","/llms.txt")
ok=1 if ("Landing triad" in b and "kevin.primals.eco" in b) else 0
print("kevin_llms", "change", ok); checks.append(ok)
print("detroit_verify", 1 if all(checks) else 0, "sum", sum(checks), "n", len(checks))
PY
python3 - <<'PY'
import subprocess
KEY="/root/.ssh/syd-to-faces"
opt=["-i",KEY,"-o","BatchMode=yes","-o","StrictHostKeyChecking=accept-new","-o","ConnectTimeout=14"]
files=[
 "/opt/Gaia/static/detroit-public-triad.json",
 "/opt/Gaia/static/cf-detroit-triad.json",
 "/opt/Gaia/static/js/redox/detroit-desk.js",
]
faces=["2.28.141.35","155.138.203.137","40.160.96.29"]
for ip in faces:
  for src in files:
    name=src.split("/")[-1]
    subprocess.run(["scp"]+opt+[src, f"root@{ip}:/tmp/{name}"], timeout=40)
    if name.endswith(".js"):
      cmd=f"mkdir -p /opt/Gaia/static/js/redox && cp /tmp/{name} /opt/Gaia/static/js/redox/{name} && test -s /opt/Gaia/static/js/redox/{name} && echo 1 || echo 0"
    else:
      cmd=f"mkdir -p /opt/Gaia/static/edge && cp /tmp/{name} /opt/Gaia/static/{name} && cp /tmp/{name} /opt/Gaia/static/edge/{name} && echo 1"
    r=subprocess.run(["ssh"]+opt+[f"root@{ip}", cmd], capture_output=True, text=True, timeout=25)
    print(ip, name, "change", (r.stdout or "").strip() or "0")
print("faces_done", 1)
PY
