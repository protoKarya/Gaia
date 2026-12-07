#!/bin/bash
set -euo pipefail
# Prefer API daemon for heart (primals already supervised individually)
sed -i 's|ExecStart=/opt/biomeOS/primals/biomeos nucleus|ExecStart=/opt/biomeOS/primals/biomeos api|' /etc/systemd/system/biomeos-biomeos.service
systemctl daemon-reload
systemctl restart biomeos-biomeos biomeos-bingocube biomeos-swarmvine
sleep 3
echo STATUS
systemctl is-active biomeos-beardog biomeos-songbird biomeos-toadstool biomeos-nestgate biomeos-squirrel biomeos-skunkbat biomeos-barracuda biomeos-coralreef biomeos-swarmvine biomeos-bingocube biomeos-petaltongue biomeos-loamspine biomeos-rhizocrypt biomeos-sweetgrass biomeos-biomeos biomegate-footprint-static biomegate-gaia-hud ollama tor@default
curl -sS -o /dev/null -w "fp:%{http_code} hud:%{http_code}\n" http://127.0.0.1:8096/ http://127.0.0.1:8095/senses
/opt/Gaia/runtime/aorta_cargo.sh --version
mise --version
python3 - <<'PY'
import json, time, subprocess
from pathlib import Path
when=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
units=["biomeos-beardog","biomeos-songbird","biomeos-toadstool","biomeos-nestgate","biomeos-squirrel","biomeos-loamspine","biomeos-rhizocrypt","biomeos-sweetgrass","biomeos-skunkbat","biomeos-barracuda","biomeos-coralreef","biomeos-swarmvine","biomeos-bingocube","biomeos-petaltongue","biomeos-biomeos","biomegate-footprint-static","biomegate-gaia-hud","ollama","tor@default"]
def a(u):
  try: return subprocess.check_output(["systemctl","is-active",u], text=True).strip()
  except: return "n/a"
st={u:a(u) for u in units}
print("active", sum(1 for v in st.values() if v=="active"), "/", len(st))
for u,v in st.items(): print(f"  {u}: {v}")
h=json.loads(Path("/opt/Gaia/gates/biomegate/HEART.json").read_text())
h["when"]=when
h["services"]=st
h["aorta"]={"role":"AORTA","cargo":True,"mise":True,"rustc":True,"helper":"/opt/Gaia/runtime/aorta_cargo.sh"}
Path("/opt/Gaia/gates/biomegate/HEART.json").write_text(json.dumps(h, indent=2)+"\n")
Path("/opt/biomeOS/HEART.json").write_text(json.dumps(h, indent=2)+"\n")
PY
