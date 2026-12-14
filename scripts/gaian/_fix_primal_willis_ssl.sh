#!/bin/bash
set -eu
echo "=== cert_dir from toml ==="
grep -nE 'cert|tls|acme' /opt/Gaia/runtime/dromedary.vps.toml | head -30
echo "=== find primal certs ==="
find /opt/Gaia /etc/letsencrypt /var/lib -iname '*primal*' 2>/dev/null | head -40
echo "=== dromedary cert_dir listing ==="
CERT=$(grep -E '^cert_dir' /opt/Gaia/runtime/dromedary.vps.toml | head -1 | cut -d'"' -f2 || true)
echo "CERT_DIR=$CERT"
ls -la "$CERT" 2>/dev/null | head -40 || true
ls -la "$CERT" 2>/dev/null | grep -i primal || echo 'no primal in cert_dir'
echo "=== openssl local SNI primal.eco ==="
echo | openssl s_client -connect 127.0.0.1:443 -servername primal.eco 2>/dev/null | openssl x509 -noout -subject -issuer -dates 2>/dev/null || echo no_cert
echo | openssl s_client -connect 127.0.0.1:443 -servername primals.eco 2>/dev/null | openssl x509 -noout -subject -issuer -dates 2>/dev/null || echo no_cert_s
echo "=== origin from CF POV: hit public IP with Host ==="
PUB4=$(curl -4 -sS -m 5 ifconfig.me || true)
PUB6=$(curl -6 -sS -m 5 ifconfig.me || true)
echo "PUB4=$PUB4 PUB6=$PUB6"
curl -skS -m 10 --resolve primal.eco:443:127.0.0.1 https://primal.eco/ -o /dev/null -w 'resolve_local=%{http_code}\n'
# simulate CF Full to origin :443
curl -skS -m 10 -H 'Host: primal.eco' "https://127.0.0.1/" -o /dev/null -w 'host_local_tls=%{http_code}\n'
curl -sS -m 10 -H 'Host: primal.eco' "http://127.0.0.1:8095/" -o /dev/null -w 'host_hud=%{http_code}\n'
echo "=== CF edge from willis ==="
curl -sS -m 15 -4 -D /tmp/primal_h.txt -o /dev/null https://primal.eco/ -w 'edge4=%{http_code} time=%{time_total}\n' || echo edge4_fail
grep -iE 'HTTP/|cf-|server:|x-organism|x-face' /tmp/primal_h.txt || true
# ACME / issue cert if missing
if ! ls "$CERT"/primal.eco* >/dev/null 2>&1; then
  echo "=== MISSING primal.eco cert in $CERT ==="
fi
