#!/usr/bin/env python3
"""Probe CRS310 for Flint7 / UsbNcm path and list ether state."""
from __future__ import annotations

import json
import socket
import struct
from pathlib import Path

KEYS = Path(
    r"C:\Users\mokke\AppData\Local\Cursor\AgentStores\cursor_agent_stores\u230150301\files\portal-keys.json"
)
FLINT_HINTS = ("02:00:37:6A:F7:1B", "02:00:37", "F7:1B", "94:83:C4")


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


def parse(sent):
    d = {}
    for p in sent[1:]:
        if p.startswith("=") and "=" in p[1:]:
            k, v = p[1:].split("=", 1)
            d[k] = v
    return d


def main():
    k = json.loads(KEYS.read_text(encoding="utf-8"))
    out = api(
        "192.168.4.2",
        k["mikrotik"]["user"],
        k["mikrotik"]["password"],
        [
            ["/interface/ethernet/print"],
            ["/interface/bridge/port/print"],
            ["/interface/bridge/host/print"],
            ["/ip/arp/print"],
            ["/interface/bridge/vlan/print"],
        ],
    )
    print("=== ethernet ===")
    for sent in out[0]:
        if sent and sent[0] == "!re":
            d = parse(sent)
            print(
                f"{d.get('name')} running={d.get('running')} "
                f"rx={d.get('rx-byte')} comment={d.get('comment', '')[:70]}"
            )
    print("=== bridge ports ===")
    for sent in out[1]:
        if sent and sent[0] == "!re":
            d = parse(sent)
            print(
                f"{d.get('interface')} pvid={d.get('pvid')} comment={d.get('comment', '')[:50]}"
            )
    print("=== hosts ===")
    for sent in out[2]:
        if sent and sent[0] == "!re":
            d = parse(sent)
            mac = d.get("mac-address", "")
            print(
                f"{mac} on={d.get('on-interface')} local={d.get('local')} ext={d.get('external')}"
            )
            for h in FLINT_HINTS:
                if h.upper() in mac.upper():
                    print("  ** FLINT HINT MATCH **")
    print("=== arp sample ===")
    for sent in out[3]:
        if sent and sent[0] == "!re":
            d = parse(sent)
            if d.get("complete") == "true" or d.get("status") == "reachable":
                print(f"{d.get('address')} {d.get('mac-address')} via {d.get('interface')}")
    print("=== vlan ===")
    for sent in out[4]:
        if sent and sent[0] == "!re":
            d = parse(sent)
            print(
                f"vlan {d.get('vlan-ids')} tagged={d.get('tagged')} "
                f"untagged={d.get('untagged')} {d.get('comment', '')}"
            )


if __name__ == "__main__":
    main()
