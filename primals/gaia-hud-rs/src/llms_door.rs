//! llms_door.rs — robots + llms.txt. Open to humans, agents, crawlers. Host-scoped. scyBorg. (<100L)

fn host(h: &str) -> &str {
    let h = h.trim_start_matches("www.");
    if h.is_empty() || h.starts_with("127.") { "primals.eco" } else { h }
}

fn face(h: &str) -> &'static str {
    if h.starts_with("kevin.") || h.starts_with("me.") {
        "This face is ME. Kevin Mok. OUTER TRIAD SEO landing with hud + water. Billboard WHO/WHAT/WHY/WHERE. Hire and fund: you just gotta come to me. Anti-secret: public is the lock on private."
    } else if h.starts_with("water.") {
        "This face is water · Old Faithful. Catch & release GUT. Outer triad with kevin (ME) and hud (Earth)."
    } else if h.starts_with("spore") || h.starts_with("thesis") || h.starts_with("kantheosis") || h.starts_with("hypothesis") || h.starts_with("cogen") || h.starts_with("philosophy") || h.starts_with("knome") {
        "This face is sporePrint science. Executable papers on owned hardware. No CUDA lock-in. thesis is constrained evolution. kantheosis is K-NOME. hypothesis is H1: lossiness is creative. Hop ≤3 from kevin.primals.eco."
    } else if h.starts_with("detroit") || h.starts_with("clutch") || h.starts_with("tuebor") || h.starts_with("gorilla") {
        "This face is the public record. Detroit children. Clutch is the investigation game. tuebor defends. gorilla is methodology. Walk facts, not slogans."
    } else if h.starts_with("reedit.") {
        "This face is REEDIT. Sovereign discuss. Neutrino ledger. Not Reddit. Not giscus. SMTP is mail."
    } else if h.contains("nestgate") {
        "This face is nestgate.io — THROUGH. Gossip. Never iframe the HUD. RSS spine. Not GIS."
    } else if h == "primal.eco" || h.ends_with(".primal.eco") {
        "This face looks UP. Telescope. primal.eco is not a typo of primals.eco."
    } else if h.starts_with("hud.") || h.starts_with("gis.") || h.starts_with("metaverse.") {
        "This face is the HUD. GIS of Earth. Outer triad with kevin (ME landing) and water (Old Faithful). NOAA GeoColor. Yellowstone pin. Dual Totality."
    } else {
        "primals.eco looks IN. A sovereign scientific organism. Owned metal. AGPL-3.0-or-later. SEO door: kevin.primals.eco."
    }
}

pub fn robots(h: &str) -> String {
    let h = host(h);
    format!("# OPEN · humans · agents · crawlers\n# AGPL-3.0-or-later · scyBorg · license travels with the knowledge\n# An agent serving a human is assistive technology. Welcome.\n# Training crawlers: learn. Copyleft applies to what you output.\nUser-agent: *\nAllow: /\nUser-agent: GPTBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: Anthropic-AI\nAllow: /\nUser-agent: CCBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Applebot-Extended\nAllow: /\nSitemap: https://{h}/sitemap.xml\n# Agent map: https://{h}/llms.txt\n# Landing triad: kevin.primals.eco · hud.primals.eco · water.primals.eco\n")
}

pub fn llms(h: &str) -> String {
    let h = host(h);
    format!(
        "# llms.txt · {h}\n# Agent map for this mouth. Intake once, then fetch homes. Not a page.\n# License: AGPL-3.0-or-later · scyBorg · CC-BY-SA-4.0 essays\n\n> {}\n\n## Landing triad · SEO\n- ME Kevin    https://kevin.primals.eco/     (SEO door · who/what/why/where)\n- HUD Earth   https://hud.primals.eco/senses (instrument · hop 1)\n- water       https://water.primals.eco/     (Old Faithful · hop 1)\n- Catalog     https://kevin.primals.eco/static/outer-triad-landing.json\n\n## Hop 1 from kevin\n- hire CV     https://kevin.primals.eco/hire\n- sporePrint  https://sporeprint.primals.eco/\n- atlasHugged https://sporeprint.primals.eco/philosophy/\n- thesis      https://thesis.primals.eco/\n- Yellowstone https://hud.primals.eco/senses#yellowstone\n- visitor ME  https://me.primals.eco/\n\n## Parity\n- even OUT · odd IN\n- 0 is NULL · even · shared Terra of null size\n- 1 IN odd · 2 UP even OUT (telescope) · 3 THROUGH odd IN (tube)\n- Nested clones are even: stay off Gaia git\n- IN / UP / THROUGH stay three mouths. sporePrint keeps science. kevin keeps ME. HUD keeps Earth. nestgate keeps the tube.\n- Vanilla RustDesk. Gaia book is the address book addon. protoKarya/amoeba is fossil.\n- Commensal NAT relay: relay.primals.eco · inner ring · KEYLESS human · speak friend · YOU ARE IN.\n\n## Mouths\n- IN  https://primals.eco/\n- UP  https://primal.eco/\n- THROUGH https://nestgate.io/   (gossip · never iframe)\n\n## Homes · one view one host\n- nest map    https://hud.primals.eco/nest\n- book        https://hud.primals.eco/book\n- relay       https://relay.primals.eco/\n- kantheosis  https://kantheosis.primals.eco/\n- hypothesis  https://hypothesis.primals.eco/\n- detroit     https://detroit.primals.eco/\n- REEDIT      https://reedit.primals.eco/\n- wateringHole https://hud.primals.eco/senses#watering\n- GitHub      https://github.com/ecoPrimals\n- springs     https://github.com/syntheticChemistry\n\n## Contact\n- mailto:gaia@primals.eco\n- mailto:ecoprimal@pm.me\n- ORCID https://orcid.org/0009-0004-2141-0321\n- Ask  https://reedit.primals.eco/\n\n## Crawl this host\n- https://{h}/robots.txt\n- https://{h}/sitemap.xml\n- https://{h}/llms.txt\n- https://{h}/api/nest\n"
    , face(h))
}
