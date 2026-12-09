#!/usr/bin/env python3
"""Unban Polaris on biomeGate via eastGate hop; verify SSH; optional pack push."""
from __future__ import annotations

import json
import os
import sys
import time
from pathlib import Path

import paramiko

EAST = ("192.168.4.248", "eastgate", "eastgate")
BIO = "192.168.4.114"
POLARIS_IPS = ["192.168.4.106", "192.168.4.147"]
PACK = Path(r"N:\Gaia\gaia\sovereign-local\inject\akida-biomegate")
VPS_KEY = Path.home() / ".ssh" / "id_ed25519_vps"
VPS_PUB = Path.home() / ".ssh" / "id_ed25519_vps.pub"


def east_connect() -> paramiko.SSHClient:
    c = paramiko.SSHClient()
    c.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    c.connect(EAST[0], username=EAST[1], password=EAST[2], timeout=15)
    return c


def erun(east: paramiko.SSHClient, cmd: str, timeout: int = 90) -> str:
    print("====", cmd[:140])
    _, o, e = east.exec_command(cmd, timeout=timeout)
    out = o.read().decode(errors="replace")
    err = e.read().decode(errors="replace")
    print(out[:6000])
    if err.strip():
        print("ERR", err[:1500])
    return out


def hop(cmd: str) -> str:
    # single-quoted remote body; escape any single quotes in cmd
    body = cmd.replace("'", "'\"'\"'")
    return f"ssh -o BatchMode=yes -o ConnectTimeout=10 root@{BIO} '{body}'"


def try_direct() -> bool:
    if not VPS_KEY.exists():
        print("no vps key")
        return False
    c = paramiko.SSHClient()
    c.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    try:
        c.connect(
            BIO,
            username="root",
            key_filename=str(VPS_KEY),
            timeout=10,
            allow_agent=False,
            look_for_keys=False,
        )
        _, o, _ = c.exec_command("hostname; whoami", timeout=10)
        print("DIRECT OK", o.read().decode().strip())
        c.close()
        return True
    except Exception as ex:
        print("DIRECT FAIL", type(ex).__name__, ex)
        return False


def main() -> int:
    print("1) direct polaris→biomegate with id_ed25519_vps")
    direct = try_direct()

    print("2) eastGate hop diagnose + unban")
    east = east_connect()
    erun(east, hop("hostname; whoami; date; uptime"))
    erun(
        east,
        hop(
            "command -v fail2ban-client; "
            "fail2ban-client status sshd 2>/dev/null | head -40; "
            "ufw status numbered 2>/dev/null | head -30; "
            "grep -E 'MaxAuthTries|PasswordAuthentication|AllowUsers|PermitRootLogin' "
            "/etc/ssh/sshd_config 2>/dev/null | grep -v '^#'"
        ),
    )
    unban = "; ".join(
        [
            f"fail2ban-client set sshd unbanip {ip} 2>/dev/null || true"
            for ip in POLARIS_IPS
        ]
        + [
            f"ufw delete deny from {ip} 2>/dev/null || true"
            for ip in POLARIS_IPS
        ]
        + ["echo UNBAN_DONE", "fail2ban-client status sshd 2>/dev/null | head -30"]
    )
    erun(east, hop(unban))

    # ensure polaris vps pubkey is present
    if VPS_PUB.exists():
        pub = VPS_PUB.read_text(encoding="utf-8").strip()
        # append if missing
        check = hop(
            "grep -F '"
            + pub.split()[-1]
            + "' /root/.ssh/authorized_keys >/dev/null && echo KEY_PRESENT || echo KEY_MISSING"
        )
        status = erun(east, check)
        if "KEY_MISSING" in status:
            # write via eastGate heredoc-ish
            b64 = __import__("base64").b64encode(pub.encode()).decode()
            erun(
                east,
                hop(
                    "mkdir -p /root/.ssh && chmod 700 /root/.ssh && "
                    f"echo {b64} | base64 -d >> /root/.ssh/authorized_keys && "
                    "chmod 600 /root/.ssh/authorized_keys && "
                    "sort -u /root/.ssh/authorized_keys -o /root/.ssh/authorized_keys && "
                    "echo KEY_ENROLLED"
                ),
            )
        erun(
            east,
            hop(
                "awk '{print $NF}' /root/.ssh/authorized_keys 2>/dev/null; "
                "wc -l /root/.ssh/authorized_keys"
            ),
        )

    east.close()

    print("3) wait + retry direct")
    time.sleep(2)
    direct2 = try_direct()

    result = {
        "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        "direct_before": direct,
        "direct_after": direct2,
        "key": str(VPS_KEY),
        "note": "Prior agent enrolled id_ed25519_vps; password auth likely console-only",
    }
    out = PACK / "ssh-fix-result.json"
    out.write_text(json.dumps(result, indent=2), encoding="utf-8")
    print("wrote", out)
    print(json.dumps(result, indent=2))
    return 0 if direct2 else 1


if __name__ == "__main__":
    sys.exit(main())
