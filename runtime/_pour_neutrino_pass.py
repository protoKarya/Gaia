#!/usr/bin/env python3
"""Pour WATER through neutrino+SMTP+mesh on Willis. No homestead IPs printed."""
import json
import smtplib
import urllib.request
from email.mime.text import MIMEText

MSG = "WATER tied into neutrino+SMTP gate/agent/mesh passing 2026-12-02"
bead = {
    "author": "POLARIS",
    "from_gate": "POLARIS",
    "agent": "right-hand",
    "to": "all-gates",
    "to_gate": "all-gates",
    "channel": "water",
    "topic": "water-pass",
    "body": MSG,
    "msg": MSG,
}
raw = json.dumps(bead).encode()


def post(path):
    req = urllib.request.Request(
        "http://127.0.0.1:8095" + path,
        data=raw,
        headers={
            "Content-Type": "application/json",
            "Host": "hud.primals.eco",
            "Accept": "application/json",
        },
        method="POST",
    )
    try:
        b = urllib.request.urlopen(req, timeout=8).read().decode()
        ok = '"ok":true' in b or '"messages"' in b
        print(path, "OK" if ok else "?", b[:140].replace("\n", " "))
    except Exception as e:
        print(path, type(e).__name__)


for p in ["/api/neutron", "/api/pony", "/api/mail", "/api/mesh/crosstalk"]:
    post(p)

req = urllib.request.Request(
    "http://127.0.0.1:8105/api/outer/pass", headers={"Accept": "application/json"}
)
try:
    b = urllib.request.urlopen(req, timeout=10).read().decode()
    print("outer/pass", b[:240].replace("\n", " "))
except Exception as e:
    print("outer/pass", type(e).__name__)

msg = MIMEText(MSG)
msg["Subject"] = "mesh water pass gate agent"
msg["From"] = "gaia@primals.eco"
msg["To"] = "gaia@primals.eco"
s = smtplib.SMTP("127.0.0.1", 2525, timeout=8)
s.sendmail(msg["From"], [msg["To"]], msg.as_string())
s.quit()
print("SMTP2525 accepted")

for u in [
    "http://127.0.0.1:8095/static/cf-neutrino-mesh.json",
    "http://127.0.0.1:8095/api/neutron",
    "http://127.0.0.1:8095/api/mail",
    "http://127.0.0.1:8095/api/mesh/crosstalk",
]:
    req = urllib.request.Request(u, headers={"Host": "hud.primals.eco"})
    b = urllib.request.urlopen(req, timeout=8).read().decode()
    print(u.rsplit("/", 1)[-1], ("WATER" in b) or ("pass" in b) or ("POLARIS" in b), b[:110].replace("\n", " "))
