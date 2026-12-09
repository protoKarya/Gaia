#!/usr/bin/env python3
"""Inject CF heal env on Willis + patch tokio time. Never prints secrets."""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

PORTAL = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
SSH_KEY = Path.home() / ".ssh" / "id_ed25519_vps"
HOST = "root@170.64.190.68"


def main() -> int:
    keys = json.loads(PORTAL.read_text(encoding="utf-8"))
    cf = keys["cloudflare"]
    token = (cf.get("api_token") or "").strip()
    zone = (cf.get("zone_id") or "").strip()
    if not token or not zone:
        print("missing cloudflare api_token or zone_id", file=sys.stderr)
        return 2

    # Escape for single-quoted bash assignment via printf %q-ish: only allow safe chars
    if any(c in token for c in "'\\\"\n\r") or any(c in zone for c in "'\\\"\n\r"):
        print("token/zone has unsafe chars", file=sys.stderr)
        return 3

    script = f"""set -euo pipefail
ENV=/opt/FORGE/ecoPrimals/outerMembrane/.env
CT=/opt/FORGE/ecoPrimals/outerMembrane/Cargo.toml
sed -i '/^CF_API_TOKEN=/d;/^CF_ZONE_PRIMALS=/d' "$ENV"
printf '%s\\n' 'CF_API_TOKEN={token}' 'CF_ZONE_PRIMALS={zone}' >> "$ENV"
# ensure EnvironmentFile is loaded by systemd — patch unit if missing
UNIT=/etc/systemd/system/outer-membrane.service
if ! grep -q EnvironmentFile "$UNIT"; then
  sed -i '/\\[Service\\]/a EnvironmentFile=-/opt/FORGE/ecoPrimals/outerMembrane/.env' "$UNIT"
  systemctl daemon-reload
fi
python3 - <<'PY'
from pathlib import Path
p = Path("/opt/FORGE/ecoPrimals/outerMembrane/Cargo.toml")
t = p.read_text()
old = 'features = ["fs", "io-util", "macros"]'
new = 'features = ["fs", "io-util", "macros", "time"]'
if old in t:
    p.write_text(t.replace(old, new, 1))
    print("cargo_tokio_time=patched")
elif "time" in t and "tokio" in t:
    print("cargo_tokio_time=already")
else:
    print("cargo_tokio_time=MISS")
PY
echo "cf_keys=$(grep -E '^CF_' "$ENV" | cut -d= -f1 | tr '\\n' ' ')"
grep -n 'EnvironmentFile' "$UNIT" || true
grep tokio "$CT"
"""

    r = subprocess.run(
        [
            "ssh",
            "-i",
            str(SSH_KEY),
            "-o",
            "BatchMode=yes",
            "-o",
            "IdentitiesOnly=yes",
            HOST,
            "bash",
            "-s",
        ],
        input=script.encode("utf-8"),
        capture_output=True,
    )
    sys.stdout.write(r.stdout.decode("utf-8", errors="replace"))
    sys.stderr.write(r.stderr.decode("utf-8", errors="replace"))
    return r.returncode


if __name__ == "__main__":
    raise SystemExit(main())
