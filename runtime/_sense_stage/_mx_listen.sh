#!/bin/sh
python3 - <<'PY' &
import socket, sys
s = socket.socket(); s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
s.bind(("0.0.0.0", 25)); s.listen(1); s.settimeout(20)
try:
    c, a = s.accept()
    c.sendall(b"220 mx.primals.eco\r\n")
    print("ACCEPT", a[0].count(".") == 3)
    c.close()
except Exception as e:
    print("NOACCEPT", type(e).__name__)
finally:
    s.close()
PY
echo LISTEN_PID $!
sleep 1
wait
