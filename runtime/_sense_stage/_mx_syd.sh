#!/bin/sh
echo LISTEN25
ss -lnt | awk '$4 ~ /:25$/ {print "LISTEN 25"}'
ss -lnt | awk '$4 ~ /:587$/ {print "LISTEN 587"}'
ss -lnt | awk '$4 ~ /:465$/ {print "LISTEN 465"}'
command -v postfix >/dev/null && echo HAS_POSTFIX || echo NO_POSTFIX
command -v python3 >/dev/null && echo HAS_PY
echo OUTBOUND25
python3 - <<'PY'
import socket
for host, port in [("gmail-smtp-in.l.google.com", 25), ("mail.primals.eco", 25)]:
    s = socket.socket()
    s.settimeout(8)
    try:
        s.connect((host, port))
        print(host.split(".")[0], port, "OPEN")
    except Exception as e:
        print(host.split(".")[0], port, type(e).__name__)
    finally:
        s.close()
PY
echo INBOUND_HINT
# provider often blocks :25; 587 may work
python3 - <<'PY'
import socket
s = socket.socket(); s.settimeout(2)
try:
    s.bind(("0.0.0.0", 25)); print("BIND25 ok")
    s.close()
except Exception as e:
    print("BIND25", type(e).__name__)
PY
