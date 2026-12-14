#!/usr/bin/env python3
"""Seat Flint7 (CRS310 ether5) on Mesa VLAN40 as remote Steam dongle."""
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


def parse(sent):
    d = {}
    for p in sent[1:]:
        if p.startswith("=") and "=" in p[1:]:
            k, v = p[1:].split("=", 1)
            d[k] = v
    return d


def main():
    k = json.loads(KEYS.read_text(encoding="utf-8"))
    u, p = k["mikrotik"]["user"], k["mikrotik"]["password"]
    # discover ids
    out = api(
        "192.168.4.2",
        u,
        p,
        [
            ["/interface/ethernet/print"],
            ["/interface/bridge/port/print"],
            ["/interface/bridge/vlan/print"],
        ],
    )
    eth = {}
    for sent in out[0]:
        if sent and sent[0] == "!re":
            d = parse(sent)
            eth[d.get("name")] = d.get(".id")
    ports = {}
    for sent in out[1]:
        if sent and sent[0] == "!re":
            d = parse(sent)
            ports[d.get("interface")] = d.get(".id")
    vlan_id = None
    for sent in out[2]:
        if sent and sent[0] == "!re":
            d = parse(sent)
            if d.get("vlan-ids") == "40":
                vlan_id = d.get(".id")
    print("ether5", eth.get("ether5"), "port", ports.get("ether5"), "vlan40", vlan_id)

    # VLAN40 untagged: milkGate fiber + Flint7 copper dongle
    cmds = [
        [
            "/interface/bridge/vlan/set",
            f"=numbers={vlan_id}",
            "=tagged=bridge,sfp-sfpplus1",
            "=untagged=sfp-sfpplus2,ether5",
            "=comment=mesa milkGate fiber + Flint7 steam-dongle",
        ],
        [
            "/interface/bridge/port/set",
            f"=numbers={ports['ether5']}",
            "=pvid=40",
            "=comment=mesa-flint7-steam-dongle",
        ],
        [
            "/interface/ethernet/set",
            f"=numbers={eth['ether5']}",
            "=comment=MESA VLAN40 · Flint7 remote Steam dongle (USB-C↔Polaris · RJ45↔310)",
        ],
        ["/interface/bridge/vlan/print"],
        ["/interface/bridge/port/print", "?interface=ether5"],
        ["/interface/bridge/host/print", "?mac-address=94:83:C4:ED:06:BB"],
        ["/ping", "=address=192.168.4.104", "=count=3"],
    ]
    out2 = api("192.168.4.2", u, p, cmds)
    for block in out2:
        for sent in block:
            print(" | ".join(sent)[:420])


if __name__ == "__main__":
    main()
