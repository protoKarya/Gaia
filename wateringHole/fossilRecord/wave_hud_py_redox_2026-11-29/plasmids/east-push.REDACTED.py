# FOSSIL. Do not run. Cotyledon paramiko push.
# Living: git + eastGate cargo build --release + systemctl --user restart gaia-hud.service
# Auth: env GAIA_EAST_PW only. Never commit host, user, or password.
import os, sys

if not os.environ.get("GAIA_EAST_PW"):
    sys.exit("fossil — no living deploy from this file")

# sftp listed rels → /opt/Gaia/<rel>
#   primals/gaia-hud-rs/src/*.rs
#   static/js/redox/*.js
#   static/atlas-earth.json
# then:
#   export PATH="$HOME/.cargo/bin:$PATH"
#   cargo build --release
#   systemctl --user restart gaia-hud.service
#
# DO NOT sftp crushed root runtime/gaia_gate.pi over living rust thymus.
raise SystemExit("fossil plasmid — eaten into gaia-hud-rs")
