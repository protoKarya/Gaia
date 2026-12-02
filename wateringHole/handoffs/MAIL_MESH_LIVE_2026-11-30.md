# Mail door + reading room · human ⟂ Gaia ⟂ mesh

Right hand owns this redox. Executed 2026-11-30.

## Door
- MX `primals.eco` → `mail.primals.eco` grey A (SMTP, never orange)
- SPF + DMARC unchanged
- DKIM selector `gaia._domainkey.primals.eco` published (vault private, never git)

## Reading room
- `GET /api/mail` — metadata, maildir counts, pony-express tail. No SMTP bodies.
- `POST /api/mail` `{author, to, body}` dual-writes **inbox + pony + pony-express** so you, Gaia, and the mesh all see the bead.
- `#watering` drinks `mail` now. Send box still pours neutron + pony + mesh.
- Neutrino aliases `mail` / `smtp` → inbox.

## Law
Sealed bag stays sealed. WAN is metadata. Left still runs the eastGate SMTP daemon when the house is awake. We own the public door, DKIM, and the prism reading room.

First bead is on the SYD prism, author `right-hand`.
