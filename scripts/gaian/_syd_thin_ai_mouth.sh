#!/usr/bin/env bash
# Wave L blocker: Syd dromedary ~2.3GB / 75% CPU — comment dead ai.primals.eco → :11435 (thin-mouth).
# Keeps HUD/dromedary. Does NOT delete routes — comments the AI site block.
set -euo pipefail
CFG=/opt/Gaia/runtime/dromedary.vps.toml
BAK=/opt/Gaia/runtime/dromedary.vps.toml.bak.wave-l-$(date -u +%Y%m%dT%H%M%SZ)
cp -a "$CFG" "$BAK"
python3 - <<'PY'
from pathlib import Path
p = Path("/opt/Gaia/runtime/dromedary.vps.toml")
text = p.read_text(encoding="utf-8", errors="replace")
start = text.find("# ═══════════════════════════════════════════\n# AI ·")
if start < 0:
    start = text.find("# AI ")
marker = "\n[[sites]]\nhostnames = [\"ai.primals.eco\"]"
idx = text.find(marker)
if idx < 0:
    print("AI site block not found — no change")
    raise SystemExit(0)
# find end: next top-level [[sites]] after this one, or EOF
rest = text[idx + 1 :]
nxt = rest.find("\n[[sites]]")
end = idx + 1 + nxt if nxt >= 0 else len(text)
block = text[idx:end]
if block.lstrip().startswith("#"):
    print("already commented")
    raise SystemExit(0)
commented = "\n".join(
    ("# WAVE_L_THIN " + line if line.strip() and not line.startswith("#") else ("# WAVE_L_THIN" if not line.strip() else line))
    for line in block.splitlines(True)
)
# keep a clear banner
banner = (
    "\n# ═══════════════════════════════════════════\n"
    "# WAVE_L · AI mouth DISABLED on Syd thin-mouth (was :11435)\n"
    "# Restore from bak if WAN ai.primals.eco must proxy local Fleet again.\n"
    "# ═══════════════════════════════════════════\n"
)
new = text[:idx] + banner + commented + text[end:]
p.write_text(new, encoding="utf-8")
print(f"commented ai.primals.eco block bytes={len(block)}")
PY
echo "=== restart dromedary ==="
systemctl restart gaia-dromedary
sleep 2
systemctl is-active gaia-dromedary
systemctl show gaia-dromedary -p MemoryCurrent -p MemoryPeak -p NRestarts
ps -o pid,rss,pcpu,etime,cmd -C dromedary || pgrep -a dromedary
echo "bak=$BAK"
