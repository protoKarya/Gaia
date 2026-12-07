# FootPrint mobile live + CI states · 2026-12-07

## Phone

Open on iPhone (Safari or Chrome):

**https://footprint.primals.eco/footprint/?m=20261207**

If still white: Settings → Safari → Clear History and Website Data (or Chrome site data for primals.eco), then that URL again.

## Why it was dead

CF/edge had HTML-poisoned CSS/JS HITs while LAN/desktop looked fine. Tip on Willis also churned asset hashes; phones kept stale shells.

## CI/CD testing states

| Path | Job |
|------|-----|
| `benchScale/footprint-mobile-states.py` | iPhone Safari + Chrome gate · exit 0 only if CSS/JS not HTML |
| `agentReagents/footprint/mobile-wan-states.json` | state machine spec |
| `agentReagents/footprint/run-mobile-wan-states.py` | reagent runner → wraps benchScale |

Required states: `index_200` · `index_links_mobile_css` · `css_text_css_not_html` · `js_text_javascript_not_html` · `leaflet_vendor_js_ok`

Receipts: `data/gut/benchscale-footprint-mobile-states.json` · `data/gut/agentreagent-footprint-mobile-wan-states.json`
