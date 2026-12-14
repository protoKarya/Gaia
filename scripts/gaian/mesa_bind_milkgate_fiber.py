#!/usr/bin/env python3
"""Bind Mesa VLAN40 to milkGate on CRS310 sfp-sfpplus2 (fiber)."""
from __future__ import annotations

import json
import socket
import struct
from pathlib import Path

KEYS = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)


def enc_len(n: int) -> bytes:
    if n < 0x80:
        return bytes([n])
    if n < 0x4000:
        return struct.pack(">H", n | 0x8000)
    raise ValueError("long")


def send(sock, words):
    for w in words:
        b = w.encode()
        sock.send(enc_len(len(b)) + b)
    sock.send(b"\x00")


def dec(sock):
    b = sock.recv(1)
    if not b:
        return 0
    x = b[0]
    if x < 0x80:
        return x
    if x < 0xC0:
        return ((x & 0x3F) << 8) | sock.recv(1)[0]
    raise ValueError("len")


def read(sock):
    words = []
    while True:
        n = dec(sock)
        if n == 0:
            break
        words.append(sock.recv(n).decode("utf-8", "replace"))
    return words


def api(host, user, password, cmds):
    s = socket.create_connection((host, 8728), timeout=5)
    s.settimeout(12)
    send(s, ["/login", f"=name={user}", f"=password={password}"])
    assert any(x.startswith("!done") for x in read(s))
    out = []
    for c in cmds:
        send(s, c)
        resp = []
        while True:
            w = read(s)
            resp.append(w)
            if any(x.startswith(("!done", "!trap", "!fatal")) for x in w):
                break
        out.append(resp)
    s.close()
    return out


def main():
    k = json.loads(KEYS.read_text(encoding="utf-8"))
    u, p = k["mikrotik"]["user"], k["mikrotik"]["password"]
    cmds = [
        [
            "/interface/bridge/vlan/set",
            "=numbers=*1",
            "=tagged=bridge,sfp-sfpplus1",
            "=untagged=sfp-sfpplus2",
            "=comment=mesa-steam-cast milkGate fiber sfpplus2",
        ],
        [
            "/interface/bridge/port/set",
            "=numbers=*9",
            "=pvid=40",
            "=comment=mesa-milkgate-fiber",
        ],
        [
            "/interface/ethernet/set",
            "=numbers=*B",
            "=comment=MESA VLAN40 · milkGate 10G fiber",
        ],
        [
            "/interface/bridge/port/set",
            "=numbers=*3",
            "=pvid=1",
            "=comment=midbrain-copper-spare",
        ],
        [
            "/interface/ethernet/set",
            "=numbers=*5",
            "=comment=MIDBRAIN copper spare (milkGate now on sfp-sfpplus2 fiber)",
        ],
        ["/interface/bridge/vlan/print"],
        ["/interface/bridge/port/print", "?interface=sfp-sfpplus2"],
        ["/interface/ethernet/print", "?name=sfp-sfpplus2"],
        ["/interface/bridge/host/print", "?mac-address=16:54:1F:80:DA:3F"],
        ["/ping", "=address=192.168.4.160", "=count=3"],
    ]
    out = api("192.168.4.2", u, p, cmds)
    for block in out:
        for sent in block:
            print(" | ".join(sent)[:420])


if __name__ == "__main__":
    main()
