#!/usr/bin/env bash
set -euo pipefail
mkdir -p /opt/Gaia/spore-store/{primals,systemd,graphs,scripts,boot-face,tor} /opt/Gaia/boot-face /opt/Gaia/data/gut
cp -a /opt/biomeOS/primals/. /opt/Gaia/spore-store/primals/
cp -a /etc/systemd/system/biomeos-*.service /etc/systemd/system/biomegate-*.service /etc/systemd/system/ollama.service /opt/Gaia/spore-store/systemd/ 2>/dev/null || true
cp -a /opt/biomeOS/graphs/. /opt/Gaia/spore-store/graphs/ 2>/dev/null || true
cp -a /opt/biomeOS/scripts/. /opt/Gaia/spore-store/scripts/ 2>/dev/null || true
cp /etc/tor/torrc /opt/Gaia/spore-store/tor/svartalfheim-torrc
cp /var/lib/tor/svartalfheim/hostname /opt/Gaia/spore-store/tor/hostname.txt
cp /var/lib/tor/svartalfheim/hostname /opt/Gaia/data/svartalfheim.onion
chmod 644 /opt/Gaia/data/svartalfheim.onion

cat >/opt/Gaia/boot-face/index.html <<'HTML'
<!DOCTYPE html>
<html lang="en" data-face="boot" data-gate="biomeGate"><head>
<meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>biomeGate HEART HUD boot</title>
<style>
:root{--bg:#050302;--fg:#e8e6e3;--gold:#c9a84c;--dim:#6e7681;--line:#21262d}
*{box-sizing:border-box}html,body{margin:0;height:100%;background:var(--bg);color:var(--fg);font:14px/1.45 ui-monospace,Consolas,monospace}
.wrap{min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;gap:16px;background:radial-gradient(ellipse at 50% 30%,#1a1208 0%,#050302 55%)}
h1{font-size:22px;letter-spacing:.14em;color:var(--gold);margin:0}
.pulse{width:12px;height:12px;border-radius:50%;background:var(--gold);box-shadow:0 0 18px var(--gold);animation:lub 1.2s ease-in-out infinite}
@keyframes lub{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.35);opacity:1}}
.card{border:1px solid var(--line);border-radius:10px;padding:16px 20px;max-width:560px;width:100%;background:#0b0d10cc}
.kv{color:var(--dim);font-size:12px}a{color:var(--gold);text-decoration:none}
.row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.btn{border:1px solid #c9a84c66;padding:8px 12px;border-radius:8px;color:var(--fg)}
</style></head><body><main class="wrap">
<div class="pulse"></div><h1>BIOMEGATE · HEART</h1>
<p class="kv">seed / spore store · Svartalfheim Tor · NUCLEUS dedicated · lub-DUB</p>
<section class="card"><div class="kv">loading face = HUD (not a black login)</div>
<div class="row">
<a class="btn" href="/gardens/proto/footPrint/">OPEN FOOTPRINT HUD</a>
<a class="btn" href="/data/reality/solar-celestial-triad.json">Celestial</a>
<a class="btn" href="/spore-store/INDEX.json">Spore store</a>
<a class="btn" href="/static/js/gaia-orrery.js">Orrery</a>
</div></section>
<p class="kv" id="onion">onion loading…</p>
</main>
<script>
fetch("/data/svartalfheim.onion").then(r=>r.text()).then(t=>{document.getElementById("onion").textContent="Svartalfheim · "+t.trim()}).catch(()=>{});
setTimeout(function(){location.href="/gardens/proto/footPrint/"},3200);
</script></body></html>
HTML
cp -a /opt/Gaia/boot-face/. /opt/Gaia/spore-store/boot-face/

python3 <<'PY'
import json, time, os
onion = open("/var/lib/tor/svartalfheim/hostname").read().strip()
primals = sorted(os.listdir("/opt/Gaia/spore-store/primals"))
doc = {
  "organ": "spore-store",
  "gate": "biomeGate",
  "role": "SEED pickup for polaris/eastGate - dedicated NUCLEUS",
  "svartalfheim": {"owner": "biomeGate", "onion": onion, "socks": "192.168.4.114:9050"},
  "host": "http://192.168.4.114:8096/spore-store/",
  "boot_face": "http://192.168.4.114:8096/boot-face/",
  "primals_n": len(primals),
  "primals": primals,
  "when": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
  "law": "chair drinks spores from heart - dark-elf gate belongs HERE - loading face=HUD",
}
open("/opt/Gaia/spore-store/INDEX.json", "w").write(json.dumps(doc, indent=2) + "\n")
open("/opt/Gaia/data/gut/biomegate-spore-store.json", "w").write(json.dumps(doc, indent=2) + "\n")
print("INDEX", onion, "n", len(primals))
open("/opt/biomeOS/HEART.json", "w").write(json.dumps({
  "role": "BEATING_HEART",
  "mode": "headless+hud-face",
  "svartalfheim": "owned",
  "onion": onion,
  "spore_store": "/opt/Gaia/spore-store",
  "boot_face": "/boot-face/",
  "gdm": "disabled",
  "stamp": "2026-12-06T14:15:00Z",
}) + "\n")
PY

cat >/usr/local/bin/biomegate-hud-kiosk.sh <<'SH'
#!/usr/bin/env bash
set -euo pipefail
export DISPLAY=:0
for i in $(seq 1 60); do
  curl -sf http://127.0.0.1:8096/boot-face/ >/dev/null 2>&1 && break
  sleep 1
done
xinit /usr/bin/openbox-session -- :0 vt1 -nolisten tcp &
sleep 2
unclutter -display :0 -idle 1 >/dev/null 2>&1 &
exec firefox --kiosk "http://127.0.0.1:8096/boot-face/"
SH
chmod +x /usr/local/bin/biomegate-hud-kiosk.sh

cat >/etc/systemd/system/biomegate-hud-face.service <<'EOF'
[Unit]
Description=biomeGate HUD boot face (replace black getty)
After=biomegate-footprint-static.service network-online.target
Wants=biomegate-footprint-static.service
Conflicts=getty@tty1.service

[Service]
Type=simple
Environment=XDG_RUNTIME_DIR=/run/user/0
ExecStart=/usr/local/bin/biomegate-hud-kiosk.sh
Restart=on-failure
RestartSec=5
StandardInput=tty
TTYPath=/dev/tty1
TTYReset=yes
TTYVHangup=yes

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable biomegate-hud-face.service
systemctl disable getty@tty1.service || true

cat >/usr/local/sbin/gaia-reboot-redox.sh <<'SH'
#!/usr/bin/env bash
set -euo pipefail
LOG=/var/log/gaia-reboot-redox.log
exec >>"$LOG" 2>&1
echo "=== gaia-reboot-redox biomegate $(date -Is) ==="
BRAIN_LAN=192.168.4.248
for i in $(seq 1 30); do ping -c1 -W1 "$BRAIN_LAN" >/dev/null 2>&1 && break; sleep 2; done
systemctl start ssh 2>/dev/null || true
systemctl start biomegate-footprint-static.service || true
systemctl start tor@default || true
systemctl start ollama || true
for u in biomeos-beardog biomeos-songbird biomeos-nestgate biomeos-squirrel biomeos-toadstool biomeos-loamspine biomeos-rhizocrypt biomeos-sweetgrass; do
  systemctl start "$u" || true
done
mkdir -p /opt/Gaia/data
hostname >/opt/Gaia/data/hostname.txt
ip -br addr >/opt/Gaia/data/addrs.txt || true
ONION=$(cat /var/lib/tor/svartalfheim/hostname 2>/dev/null || echo pending)
echo "$ONION" >/opt/Gaia/data/svartalfheim.onion
cat >/opt/Gaia/data/organ.json <<ORG
{"gate":"biomeGate","organ":"HEART","svartalfheim":"$ONION","spore_store":"/opt/Gaia/spore-store","brain":"$BRAIN_LAN","ts":"$(date -Is)"}
ORG
echo "redox_ok onion=$ONION organ=HEART spore-store=ready"
SH
chmod +x /usr/local/sbin/gaia-reboot-redox.sh

curl -sf -o /dev/null -w "boot:%{http_code}\n" http://127.0.0.1:8096/boot-face/
curl -sf -o /dev/null -w "spore:%{http_code}\n" http://127.0.0.1:8096/spore-store/INDEX.json
echo "ONION=$(cat /var/lib/tor/svartalfheim/hostname)"
systemctl is-enabled biomegate-hud-face.service
systemctl is-active tor@default
