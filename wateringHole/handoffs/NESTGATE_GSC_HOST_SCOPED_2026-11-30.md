# nestgate.io GSC · host-scoped index · 2026-11-30

Screenshot: 36 indexed, 913 not. 772 of those are fossil **404**. 111 **redirect error**. primals.eco property is the one that works. nestgate.io was swallowing every other face's sitemap.

## Origin fix (agentic)

- `nestgate.io/sitemap.xml` is **only** `/` and `/rss`. No hud/detroit URLs.
- `robots.txt` points at **this** host's sitemap only.
- `www.*` → 301 apex.
- nestgate canonical / OG site_name is nestgate.io, not primals.eco.
- `/api/seo` JSON per Host — GSC property name, sitemap, IndexNow key.
- cellMembrane `seo.submit` PUTs nestgate sitemap to `https://nestgate.io/` (URL-prefix), never into `sc-domain:primals.eco`.

Fossil paths still **200** the TRANS shell with canonical `https://nestgate.io/`. Do not restore USB HTML. Google's 772 404s are old crawls; after recrawl they collapse to the canonical door.

## Human click still required in GSC

On the nestgate.io property: **Validate fix** on Not found (404) and Redirect error. Then submit `https://nestgate.io/sitemap.xml` if it is not already. IndexNow already 200 for nestgate. GSC API cannot click Validate.
