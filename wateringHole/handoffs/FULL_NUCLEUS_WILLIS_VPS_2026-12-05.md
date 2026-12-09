# FULL NUCLEUS redox deploy — 2026-12-05 late

## SYD live (~95MB tower/bin, 11+ units active, 27 socks)
beardog songbird skunkbat swarmvine rhizocrypt loamspine sweetgrass bingocube squirrel coralreef barracuda

## Fan-out
- FSN (2.28.141.35): bins + units; most primals running; beardog/songbird still settling (seed.env)
- VA (40.160.96.29): bins + units landed
- ATL (64.177.48.170): host key rotated; syd-to-faces pubkey denied — needs desk key enroll
- NRT (202.182.107.135): SSH timeout (IP may be stale vs org-bone)

## Still building on SYD
- nestgate (`-p nestgate-bin`)
- petaltongue
- toadstool
- biomeos (queued after petal in wave2)

## Patches
- `cellmembrane-types::HealthCheck` now implements `Default` (desk + SYD)

## Note
sourdough is a CLI tool, not a long-running tower server — disabled on SYD.
