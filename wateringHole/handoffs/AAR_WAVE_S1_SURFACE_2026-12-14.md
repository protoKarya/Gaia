# Wave S.1 — scientific surface, first pass

2026-12-14. Public site reviewed at https://protokarya.github.io/sporePrint/. Certified stamp on the page: 2026-09-27. No commit. The local template change is not what the public site is serving.

## What a person can do today

The homepage opens on counts (116,930+ tests, 175+ papers, 3,598,358 lines) and six cards whose first three are a data download, live gates, and a deploy guide. "Run the Science" goes to the lab catalog. That catalog is prose and links. It has no control that runs a method.

Search is elasticlunr over title, description, path, and body. Typing "Penman" opened a list whose first hit is the FAO-56 notebook, then the airSpring thesis chapter, Makkink, and the sensitivity notebook. There is no facet for domain, spring, dataset, validation status, or whether a method can be executed. Those axes already exist as Zola taxonomies (`primals`, `springs`, `trails`, `tags`, `categories`, `papers`, `topics`) and as `static/llms-science.txt`, which is a plain-text map and still says every claim is executable evidence.

On a 390-wide viewport the menu button starts collapsed. Activating it reveals Lab and Science, and also Foundation, Backstory, ME, Earth, and Tube as peers. Skip-to-content is present. The FAO notebook has a contents outline and no run button. Its public description still says "validated to 1e-5 parity." The local run was 52/52 against the paper's printed hundredths, not a 1e-5 claim, and that note is not on the published page.

## Route backlog

| route | evidence | priority | remediation |
|---|---|---|---|
| `/` | Cards lead with download, gates, and deploy. "Run the Science" is a catalog. | P0 | Scientific paths first. Source edit is in `templates/index.html`. Not deployed. |
| `/lab/` | Says notebooks load frozen JSON and tells the reader to clone and start Jupyter. | P0 | Label catalog vs recorded run. Do not add a public execute endpoint. |
| `/lab/notebooks/001-fao56-penman-monteith/` | Equation and summary render. No execution control. Public text says 1e-5 parity. | P0 | Publish the 52/52 hundredths result beside the claim. |
| `/lab/notebooks/01-semf-binding-energy/` | Linked from the lab sidebar. Pb-208 failure is not on the public homepage. | P0 | Keep the miss next to any pass. |
| `/science/` | Papers are introduced as executable. | P1 | Say a paper page is a write-up until a run is attached. |
| `/science/cross-spring-evidence-map/` | Listed as a composition surface. Not a run. | P1 | Keep it as a map. |
| `/data/` | Braids and domain pages. Names are not files. | P1 | Mark advertised vs located. |
| `/guidestone/live_spore_feed/` | Receipt page. Local edit has the FAO pass and the lead miss. Public page may lag. | P0 | Deploy only after the numbers match the run. |
| `/lab/living-systems/`, gate status, GPU compute, provenance dashboard | Present in the lab sidebar as status pages. Not re-executed this pass. | P1 | Do not treat a status page as a kernel. |
| `/llms-science.txt` | Agent map. Overclaims executability. | P1 | Point agents at the receipt, not the catalog counts. |
| Top nav | ME, Earth, Tube compete with Lab and Science. | P0 | Source now puts them under "Other faces." Not deployed. |

## Search already on hand

Zola `build_search_index` (title, description, path, content), the six taxonomies, `content-manifest.toml`, `static/llms.txt` and `static/llms-science.txt`, and the glossary at `/glossary/`. None of them carry a validation-status field. Adding one means a front-matter key and a listing, not a second search engine.

## Build

`zola 0.23.6 build` fails on the existing `starting_with("/pseudospore")` test in `templates/base.html`. That line was already the published template. The public site was produced by an older Zola. The new cards were not rendered locally.

The request in hand ended at the search harvest. Later campaign sections were not in the message.
