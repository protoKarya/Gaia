# ZK Genetics — Public Mutual Recognition Packet (`mitoBeacon` / LP-01)

This folder carries **ONLY public cryptographic identity** ("self" without secrets) so `northGate` and `eastGate` can cryptographically **recognize and learn each other** across the mesh without ever putting a single private key or raw seed onto removable media.

## Zero-Knowledge Rule
- **INCLUDED (Public — safe to carry & inspect)**:
  - `anchor.pub` — `mitoBeacon` family public signing key (`9zy5jyOmMTEq5jS7kiTpIAFifY7BRuuec5aul7M+h24=`)
  - `family_id` — `mitoBeacon`
  - `certs/eastGate.cert.json` — `eastGate`'s LP-01 lineage certificate signed by `mitoBeacon-root` (`child_public_key: ZE5f4h65mPgewbQbymZ7baYve0cwUa3QHtmiRQfJo/o=`)
  - `certs/northGate.cert.json` — `northGate`'s LP-01 lineage certificate signed by `mitoBeacon-root` (`child_public_key: z7dc5b2+NM4nvac2+uOoYAoE8bu5Va2zRfGdTT/HZqI=`)
  - `certs/grapheneGate.cert.json` + `certs/grapheneGate.enroller.cert.json` — `grapheneGate`'s membership + v2 enroller certificates
  - `eastgate/identity.json` — `eastGate`'s public node identity (`songbird_node_id`, `bearDog` Ed25519 pubkey, LAN IP `.248`, and a fresh public **challenge nonce** for `northGate`)
  - `eastgate/beardog-signed-announcement.json` — `eastGate`'s live `bearDog 0.9.0` Ed25519-signed capability announcement
  - `eastgate/id_ed25519_northgate.pub` & `eastgate/id_ed25519_beardog.pub` — public SSH keys ONLY (optional, if Kevin wants `eastGate` authorized on `northGate`)
- **NEVER INCLUDED (Private — stays inside each gate's security boundary)**:
  - No `root.seed`, no `eastGate.seed`, no `northGate.seed`, no `*.master.env`, no `.family.seed`, no private SSH keys, no TLS private keys.

## How `northGate` Learns `eastGate`
1. Verify `certs/eastGate.cert.json` and `certs/northGate.cert.json` against `anchor.pub` (`mitoBeacon-root`).
2. Load `anchor.pub` and `eastgate/identity.json` into `northGate`'s `bearDog` / `songBird` trust store (`auth.trust_issuer` / LP-01 anchor).
3. Verify `eastgate/beardog-signed-announcement.json` against its Ed25519 `public_key`.

## How `eastGate` Learns `northGate` (Return Trip)
See `northgate-return/DROP_NORTHGATE_GENETICS_HERE.md` — drop `northGate`'s public identity, signed challenge proof over `eastgate/identity.json -> mutual_recognition_challenge.nonce`, and a fresh counter-nonce for `eastGate` before walking the USB back!
