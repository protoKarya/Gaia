#!/bin/bash
set -eu
echo "=== dromedary toml primal ==="
grep -nE 'primal\.eco|primals\.eco' /opt/Gaia/runtime/dromedary.vps.toml | head -80
echo "=== site blocks around primal ==="
awk '/primal\.eco|INNER TRANS|OUTER TRANS|primals\.eco/{print NR":"$0}' /opt/Gaia/runtime/dromedary.vps.toml | head -60
echo "=== certs ==="
ls /opt/Gaia/certs 2>/dev/null | grep -i primal || true
ls /etc/letsencrypt/live 2>/dev/null | grep -i primal || true
find /opt/Gaia -maxdepth 4 -iname 'primal.eco*' 2>/dev/null | head -20
echo "=== local Host probes ==="
curl -skS -m 8 -H 'Host: primal.eco' 'https://127.0.0.1/' -o /tmp/primal_tls.html -w 'tls=%{http_code} size=%{size_download}\n' || echo tls_fail
curl -sS -m 8 -H 'Host: primal.eco' 'http://127.0.0.1/' -o /tmp/primal_http.html -w 'http=%{http_code} size=%{size_download}\n' || echo http_fail
curl -sS -m 8 -H 'Host: primal.eco' 'http://127.0.0.1:8095/' -o /tmp/primal_hud.html -w 'hud=%{http_code} size=%{size_download}\n' || echo hud_fail
curl -sS -m 8 -H 'Host: primals.eco' 'http://127.0.0.1:8095/' -o /tmp/primals_hud.html -w 'hud_s=%{http_code} size=%{size_download}\n' || true
head -c 180 /tmp/primal_tls.html 2>/dev/null; echo
head -c 180 /tmp/primal_hud.html 2>/dev/null; echo
echo "=== public IP ==="
curl -sS -m 5 ifconfig.me; echo
echo "=== CF orange path from willis to itself via public ==="
curl -sS -m 12 -4 -o /dev/null -w 'primal_pub=%{http_code} time=%{time_total}\n' https://primal.eco/ || true
curl -sS -m 12 -4 -o /dev/null -w 'primals_pub=%{http_code} time=%{time_total}\n' https://primals.eco/ || true
