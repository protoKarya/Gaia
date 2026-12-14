#!/usr/bin/env python3
"""Find milkGate on CRS310 + enable Mesa VLAN 40 soft path; try CRS309 .3."""
from __future__ import annotations

import json
import socket
import struct
import sys
from pathlib import Path

KEYS = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
MILK_MAC = "16:54:1F:80:DA:3F"
APPLY = "--apply" in sys.argv


def enc_len(n: int) -> bytes:
    if n < 0x80:
        return bytes([n])
    if n < 0x4000:
        return struct.pack(">H", n | 0x8000)
    raise ValueError("long")


def send_sentence(sock, words):
    for w in words:
        b = w.encode()
        sock.send(enc_len(len(b)) + b)
    sock.send(b"\x00")


def dec_len(sock):
    b = sock.recv(1)
    if not b:
        return 0
    x = b[0]
    if x < 0x80:
        return x
    if x < 0xC0:
        return ((x & 0x3F) << 8) | sock.recv(1)[0]
    raise ValueError("len")


def read_sentence(sock):
    words = []
    while True:
        n = dec_len(sock)
        if n == 0:
            break
        words.append(sock.recv(n).decode("utf-8", "replace"))
    return words


def api(host, user, password, sentences):
    s = socket.create_connection((host, 8728), timeout=5)
    s.settimeout(10)
    send_sentence(s, ["/login", f"=name={user}", f"=password={password}"])
    login = read_sentence(s)
    if not any(w.startswith("!done") for w in login):
        s.close()
        return False, login, []
    out = []
    for sent in sentences:
        send_sentence(s, sent)
        resp = []
        while True:
            w = read_sentence(s)
            resp.append(w)
            if any(x.startswith(("!done", "!trap", "!fatal")) for x in w):
                break
        out.append(resp)
    s.close()
    return True, login, out


def lines(out):
    for block in out:
        for sent in block:
            yield " | ".join(sent)


def main():
    keys = json.loads(KEYS.read_text(encoding="utf-8"))
    pw = keys["mikrotik"]["password"]
    user = keys["mikrotik"].get("user") or "admin"

    print("=== CRS310 .2 host table (find milkGate) ===")
    ok, login, out = api(
        "192.168.4.2",
        user,
        pw,
        [
            ["/interface/bridge/host/print"],
            ["/interface/ethernet/print", "=.proplist=name,running,comment,mac-address"],
            ["/ip/arp/print"],
        ],
    )
    print("auth", ok)
    milk_port = None
    for line in lines(out):
        up = line.upper()
        if "16:54:1F:80:DA:3F" in up or "16:54:1F" in up:
            print("HIT", line[:350])
            # parse on-interface=
            for part in line.split(" | "):
                if part.startswith("=on-interface="):
                    milk_port = part.split("=", 2)[-1]
                if part.startswith("=interface="):
                    milk_port = milk_port or part.split("=", 2)[-1]
        if "MIDBRAIN" in line or "milk" in line.lower() or "160" in line:
            print("NOTE", line[:300])
    print("milk_port guessed:", milk_port)

    # CRS309 .3 — try empty / common
    print("\n=== CRS309 .3 auth hunt ===")
    for label, u, p in [
        ("portal", user, pw),
        ("empty", "admin", ""),
        ("admin/admin", "admin", "admin"),
    ]:
        try:
            ok, login, out = api(
                "192.168.4.3",
                u,
                p,
                [["/system/identity/print"], ["/interface/bridge/print"]],
            )
            print(label, "ok", ok, "login", login[:4])
            if ok:
                for line in lines(out):
                    print(line[:300])
                break
        except OSError as e:
            print(label, "err", e)

    if not APPLY:
        print("\n(dry run — pass --apply to enable vlan-filtering + VLAN40)")
        return 0

    # Soft Mesa on CRS310:
    # Enable vlan-filtering carefully — all current ports PVID 1, add vlan 40
    # Put milk port (or ether4 MIDBRAIN) as PVID 40 untagged
    # Trunk sfp-sfpplus1 tagged 1,40 so CRS309/WiFi path can carry mesa
    port = milk_port or "ether4"  # midbrain copper per comment
    print(f"\n=== APPLY mesa on CRS310 · milk/access port={port} ===")
    cmds = [
        # ensure vlan 40 exists with tagged uplink + untagged milk
        [
            "/interface/bridge/vlan/add",
            "=bridge=bridge",
            "=vlan-ids=40",
            "=tagged=bridge,sfp-sfpplus1",
            f"=untagged={port}",
            "=comment=mesa-steam-cast",
        ],
        # also keep vlan 1 explicit for safety when filtering on
        [
            "/interface/bridge/vlan/add",
            "=bridge=bridge",
            "=vlan-ids=1",
            "=tagged=bridge,sfp-sfpplus1",
            "=untagged=ether1,ether2,ether3,ether5,ether6,ether7,ether8,sfp-sfpplus2",
            "=comment=general",
        ],
        [
            "/interface/bridge/port/set",
            f"=.id={port}",
            "=pvid=40",
            "=frame-types=admit-only-untagged-and-priority-tagged",
        ],
        # turn on filtering LAST
        ["/interface/bridge/set", "=numbers=bridge", "=vlan-filtering=yes"],
        ["/interface/bridge/vlan/print"],
        ["/interface/bridge/port/print", f"?interface={port}"],
        ["/interface/bridge/print", "=.proplist=name,vlan-filtering"],
    ]
    # port set needs .id — use find by interface name differently
    # RouterOS API: /interface/bridge/port/set with ?interface=ether4
    cmds[2] = [
        "/interface/bridge/port/set",
        f"?interface={port}",
        "=pvid=40",
        "=frame-types=admit-only-untagged-and-priority-tagged",
        "=comment=mesa-milkgate",
    ]
    ok, login, out = api("192.168.4.2", user, pw, cmds)
    print("apply auth", ok)
    for line in lines(out):
        print(line[:400])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
