# HANDOFF · Mesa VLAN · 2026-12-10

Kevin: put milkGate + northGate + Black Mesa on a **shared VLAN** (not milkGate solo dongle AP).

**Design:** VLAN **40 · mesa** · members Black Mesa SSID + Polaris (already on Mesa @ `.106`) + milkGate wired MikroTik @ `.160`. Soft path = keep `192.168.4.0/24` IPs. Aperture stays VLAN 1.

**Law:** `infra/MESA_VLAN_REDOX.md` · gut `mesa-vlan-redox.json`  
**Next:** GL attach Black Mesa → `mesa` · MikroTik milkGate port PVID 40 · prove ping Polaris↔milkGate↔Frame.
