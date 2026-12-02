#!/bin/sh
set -e
python3 - <<'PY'
from urllib.request import Request, urlopen, HTTPError
import json, smtplib, socket
from email.mime.text import MIMEText

TO_UP = "gaia@primal.eco"
TO_IN = "gaia@primals.eco"
BODY = "SELF-MAIL · Hire door check · hibiscus from the organism"

def post(to):
    data = json.dumps({"author": "self", "to": to, "body": BODY}).encode()
    req = Request("http://127.0.0.1:8095/api/mail", data=data, headers={"Content-Type": "application/json", "Host": "kevin.primals.eco"}, method="POST")
    try:
        with urlopen(req, timeout=8) as r:
            return r.status, r.read().decode()[:240]
    except HTTPError as e:
        return e.code, e.read().decode()[:240]

print("POST UP", post(TO_UP))
print("POST IN", post(TO_IN))
req = Request("http://127.0.0.1:8095/api/mail", headers={"Host": "kevin.primals.eco"})
got = urlopen(req, timeout=8).read().decode()
print("GET self", BODY in got, "UP", TO_UP in got, "IN", TO_IN in got, "ok", '"ok":true' in got)
print("GET inbox keys", "gaia" in got)
try:
    s = smtplib.SMTP("mail.primals.eco", 25, timeout=12)
    code, banner = s.ehlo("hibiscus")
    banner = (banner or b"").decode("utf-8", "replace")[:80]
    msg = MIMEText(BODY)
    msg["Subject"] = "Hire Kevin Mok · self-mail"
    msg["From"] = TO_IN
    msg["To"] = TO_IN
    try:
        s.sendmail(TO_IN, [TO_IN], msg.as_string())
        print("SMTP IN accepted ehlo", code, "banner", banner.replace("\n", " "))
    except Exception as e:
        print("SMTP IN ehlo", code, "send", type(e).__name__, str(e)[:120])
    s.quit()
except (socket.timeout, OSError, smtplib.SMTPException) as e:
    print("SMTP connect", type(e).__name__, str(e)[:120])
PY
