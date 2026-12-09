#!/usr/bin/env python3
"""Hop polaris → eastgate@248 → inject iron/east/south when direct path is down."""
from __future__ import annotations

import time
from pathlib import Path

import paramiko

ROOT = Path(__file__).resolve().parents[1]
ZIP = ROOT / "depot" / "ecoprimal-nucleus" / "ecoprimal-nucleus-windows-x86_64-20261203.zip"
REMOTE_ZIP = "/tmp/ecoprimal-nucleus-windows-x86_64-20261203.zip"

TARGETS = [
    ("irongate", "192.168.4.237", "irongate"),
    ("eastgate", "192.168.4.244", "eastgate"),
    ("southgate", "192.168.4.148", "southgate"),
]


def erun(client: paramiko.SSHClient, cmd: str, timeout: int = 30) -> str:
    _, stdout, stderr = client.exec_command(cmd, timeout=timeout)
    return (stdout.read() + stderr.read()).decode(errors="replace")


def main() -> None:
    hop = paramiko.SSHClient()
    hop.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    hop.connect(
        "192.168.4.248",
        username="eastgate",
        password="eastgate",
        timeout=10,
        allow_agent=False,
        look_for_keys=False,
    )
    print("hop 248 OK")
    print("--- reachability from 248 ---")
    print(
        erun(
            hop,
            'for h in 192.168.4.244 192.168.4.237 192.168.4.148; do '
            'echo -n "$h "; timeout 1 bash -c "</dev/tcp/$h/22" '
            '&& echo open || echo closed; done',
        )
    )

    sftp = hop.open_sftp()
    try:
        sftp.stat(REMOTE_ZIP)
        print("zip already on hop")
    except OSError:
        print("uploading zip to hop…")
        sftp.put(str(ZIP), REMOTE_ZIP)
    sftp.close()

    # Ensure paramiko on hop for re-hop
    print(erun(hop, "python3 -c 'import paramiko; print(paramiko.__version__)' || pip3 install --user paramiko -q && python3 -c 'import paramiko; print(paramiko.__version__)'"))

    for user, host, pw in TARGETS:
        print(f"hop→{user}@{host}")
        inner = f"""
import paramiko, time
c=paramiko.SSHClient(); c.set_missing_host_key_policy(paramiko.AutoAddPolicy())
try:
  c.connect({host!r}, username={user!r}, password={pw!r}, timeout=8, allow_agent=False, look_for_keys=False)
except Exception as e:
  print('CONNECT_FAIL', e); raise SystemExit(1)
c.exec_command('mkdir -p ~/Gaia/primals/biomeOS/plasmidBin/primals')
time.sleep(0.3)
s=c.open_sftp()
s.put({REMOTE_ZIP!r}, '/tmp/ecoprimal-nucleus.zip')
c.exec_command('cd ~/Gaia/primals/biomeOS/plasmidBin/primals && unzip -o /tmp/ecoprimal-nucleus.zip >/tmp/nucleus-unzip.log 2>&1')
time.sleep(3)
_,o,_=c.exec_command('ls ~/Gaia/primals/biomeOS/plasmidBin/primals/*.exe 2>/dev/null | wc -l')
print('EXE_COUNT', o.read().decode().strip())
s.close(); c.close(); print('OK')
"""
        # write inner script on hop then run
        erun(hop, f"cat > /tmp/_nucleus_hop_inner.py <<'INNER'\n{inner}\nINNER")
        print(erun(hop, "python3 /tmp/_nucleus_hop_inner.py", timeout=120)[-1000:])

    hop.close()
    print("done hop inject")


if __name__ == "__main__":
    main()
