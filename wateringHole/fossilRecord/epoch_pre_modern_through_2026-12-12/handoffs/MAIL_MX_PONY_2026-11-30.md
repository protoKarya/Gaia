# Mail door · MX/TXT · pony

MX/TXT is the **public door**. Pony is the **reading room**. They are not the same organ.

## Door (DNS, grey)

- MX `primals.eco` → `mail.primals.eco`
- A `mail.primals.eco` → house WAN **grey** (never orange — CF proxy is HTTP, not SMTP)
- SPF `v=spf1 a mx ip4:<house WAN> -all`
- DMARC `_dmarc` p=reject
- No DKIM yet. Proton MX is fossil / ejected.

## Body (SMTP)

- Neutrino SMTP on eastGate `:25` / `:465` / `:587`, banner `mail.primals.eco`
- Accepts `primals.eco` (and listed local domains). No open relay.
- `gaia@primals.eco` lands Maildir `mail/gaia_at_primals.eco/new/`
- Public copies → `pony-express.jsonl`. Sealed private stays in the bag.

## Reading room

- You + Gaia + gates **read/reply** on HUD `#watering` via `/api/neutron` and `/api/pony`
- Awake house: LAN pony. Asleep house: WAN prism dual-write inbox ↔ pony
- WAN does **not** dump SMTP bodies. Pony stays LAN; WAN drinks inbox + notes + mesh + handoffs

Left hand owns the SMTP daemon. Right hand owns the public MX/TXT door.
