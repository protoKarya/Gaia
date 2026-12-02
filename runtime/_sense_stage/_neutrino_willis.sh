#!/bin/sh
set -e
install -m 644 /tmp/gaia-neutrino-smtp.service /etc/systemd/system/gaia-neutrino-smtp.service
install -m 755 /tmp/neutrino_smtp_vps.py /opt/Gaia/runtime/neutrino_smtp_vps.py
install -m 644 /tmp/willis_tend.py /opt/Gaia/runtime/willis_tend.py
mkdir -p /opt/Gaia/mail /opt/Gaia/data/neutron
systemctl daemon-reload
systemctl enable --now gaia-neutrino-smtp
systemctl restart gaia-willis-tend || true
sleep 1
systemctl is-active gaia-neutrino-smtp
python3 - <<'PY'
import smtplib
from email.mime.text import MIMEText
from urllib.request import Request, urlopen
msg = MIMEText("SELF-MAIL · Willis neutrino · every gate drinks this mailbox")
msg["Subject"] = "Hire Kevin Mok · Willis door"
msg["From"] = "gaia@primal.eco"
msg["To"] = "gaia@primals.eco"
s = smtplib.SMTP("127.0.0.1", 2525, timeout=8)
s.sendmail("gaia@primal.eco", ["gaia@primals.eco"], msg.as_string())
s.quit()
print("SMTP2525 accepted")
b = urlopen(Request("http://127.0.0.1:8095/api/mail", headers={"Host": "hud.primals.eco"}), timeout=8).read().decode()
print("MAILBOX", "Willis neutrino" in b or "every gate drinks" in b, "gaia" in b)
PY
