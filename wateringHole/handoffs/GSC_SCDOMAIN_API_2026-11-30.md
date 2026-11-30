# GSC sc-domain:primals.eco · invalid link · 2026-11-30

Public DNS on `primals.eco` has SPF only. **No `google-site-verification` TXT.** That is why Google Search Console treats the domain property as an invalid / dead link. Domain properties do not use an HTML file.

## Do not click the file/email link

`sc-domain:primals.eco` is DNS-only. The Google email, the `googleXXXXXXXX.html` upload, and any bookmarked `resource_id=sc-domain:…` URL are the wrong door once the TXT is gone. Open Search Console fresh: [search.google.com/search-console](https://search.google.com/search-console) → Add property → **Domain** → `primals.eco`.

## Two APIs (already in the organism)

| API | Identifier | What it does |
|-----|------------|----------------|
| Site Verification v1 | `primals.eco` as `INET_DOMAIN` (`dns://primals.eco/`) | Get TXT token, then verify |
| Search Console / Webmasters v3 | `sc-domain:primals.eco` | Sitemaps, inspect, analytics **after** verify |

Passing `sc-domain:primals.eco` into Site Verification is an invalid site. Passing a file-verify URL into a domain property is an invalid method. cellMembrane `membrane seo.*` already talks to Search Console as `sc-domain:primals.eco`. It cannot resurrect a property whose TXT is missing.

Indexing API (`urlNotifications:publish`) is **not** general websites. Ignore it for detroit/HUD.

## Agentic after one human click

1. Human: Add Domain property. Google shows `google-site-verification=…`
2. Agent: Cloudflare TXT at apex `@` (public record). Wait ~60s.
3. Human or Site Verification API: Verify.
4. Human: Users → add `sporeprint-seo@ecoprimals-seo.iam.gserviceaccount.com` as Owner.
5. Agent: `membrane seo.submit` / `seo.status` / `seo.inspect`. IndexNow is already 200 without Google.

Credentials stay off git (`GSC_CREDENTIALS_FILE`, never commit). golgiBody is not admitted this desk; do not assume `/opt/ecoPrimals/credentials/` is reachable.

## Origin is ready

robots, sitemap, IndexNow keys, canonical/OG already live on SYD+FSN. Google cannot use them until the domain property exists again.
