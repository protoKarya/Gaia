#!/bin/bash
set -eu
ROOT=/opt/Gaia
cd "$ROOT/primals/gaia-hud-rs"
export PATH="$HOME/.cargo/bin:/usr/local/cargo/bin:$HOME/.rustup/toolchains/stable-*/bin:$PATH"
echo "=== markers ==="
grep -c PLAY_LEFT src/living_shells.rs
grep -c render_play_shell src/living_shells.rs
grep -c render_any_living_page_q src/living_organs.rs
grep -c 'private, max-age=0' src/http_srv.rs || true
echo "=== build gaia-hud ==="
cargo build --release 2>&1 | tail -25
BIN=target/release/gaia-hud
test -x "$BIN"
install -m 755 "$BIN" /usr/local/bin/gaia-hud || true
# restart whatever unit owns :8095
if systemctl is-active gaia-hud >/dev/null 2>&1; then
  systemctl restart gaia-hud
elif systemctl --user is-active gaia-hud >/dev/null 2>&1; then
  systemctl --user restart gaia-hud
else
  # kill+rerun if bare process
  pkill -f 'gaia-hud --bind' || true
  sleep 1
  nohup "$BIN" --bind 0.0.0.0 --port 8095 --repo "$ROOT" >/tmp/gaia-hud.log 2>&1 &
fi
sleep 2
ss -tlnp | grep 8095 || true
echo "=== prove local ==="
curl -sS -m 8 -H 'Host: nestgate.io' -o /tmp/emb.html 'http://127.0.0.1:8095/play?room=murmuration&embed=1'
curl -sS -m 8 -H 'Host: nestgate.io' -o /tmp/full.html 'http://127.0.0.1:8095/play'
python3 - <<'PY'
from pathlib import Path
import re
for p in ['/tmp/emb.html','/tmp/full.html']:
    t=Path(p).read_text(errors='replace')
    h=re.search(r'<html[^>]*>', t, re.I)
    print(p,'n=',len(t),
          'embed=', bool(h and "data-embed='1'" in h.group(0)),
          'play_embed=', "id='play-embed'" in t,
          'LABS=', '>LABS<' in t,
          'flybrain=', "href='/flybrain'" in t,
          'spore=', 'sporePrint' in t)
PY
echo DONE
