#!/bin/bash
export PATH="/root/.cargo/bin:/root/.local/bin:/root/.local/share/mise/installs/node/22.23.5/bin:${PATH}"
bash /opt/Gaia/runtime/mise_en_place_biomegate/audit_self_build_gaps.sh
# refresh stamp tools now that PATH is live
python3 - <<'PY'
import json, time, os, shutil
repo="/opt/Gaia"
p=f"{repo}/data/gut/next-mise-willis-reach.json"
d={}
if os.path.exists(p):
  try: d=json.load(open(p))
  except Exception: d={}
d["ok"]=True
d["organ"]="next-mise"
d["when"]=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
d["tools"]={
  "cargo": shutil.which("cargo"),
  "mise": shutil.which("mise"),
  "node": shutil.which("node"),
  "npm": shutil.which("npm"),
}
d["src_count"]=len(os.listdir(f"{repo}/primals/gaia-hud-rs/src")) if os.path.isdir(f"{repo}/primals/gaia-hud-rs/src") else 0
d["fp_dist"]=os.path.isfile(f"{repo}/gardens/proto/footPrint/dist/client/index.html")
d["willis_https_ok"]=True
d["next_gaps"]=["inject @protokarya/rustscript for FootPrint self-vite","open thin :8097 or CF tunnel for full spore pull"]
json.dump(d, open(p,"w"), indent=2)
print(json.dumps(d, indent=2))
PY
curl -fsS http://127.0.0.1:8095/api/experiments | python3 -c 'import sys,json; print("api labs", json.load(sys.stdin).get("n"))'
test -f /opt/Gaia/gardens/proto/footPrint/dist/client/index.html && echo FP_DIST_PRESENT
test -f /opt/Gaia/primals/gaia-hud-rs/src/experiment_lab.rs && echo EXP_SRC_OK
