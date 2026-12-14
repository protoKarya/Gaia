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
        "This face is sporePrint science. UPPER host is protokarya.github.io/sporePrint. sporeprint.primals.eco redirects into UPPER. Feet CATCH failed gateways back into hud.primals.eco mesh. thesis · hypothesis · living-systems · pseudospore."
    } else if h.starts_with("detroit") || h.starts_with("publicrecord") {
        "This face is DETROIT PUBLIC TRIAD SEO landing. detroit.primals.eco is the door. publicRecord is the evidence organ. defendDetroit is the defense org. Clone and verify. Sibling to kevin outer triad."
    } else if h.starts_with("clutch") || h.starts_with("tuebor") || h.starts_with("gorilla") {
        "This face is hop-1/2 from detroit. Clutch is the investigation game. tuebor defends. gorilla is methodology. Walk facts, not slogans."
    } else if h.starts_with("reedit.") {
        "This face is REEDIT. Sovereign discuss. Neutrino ledger. Not Reddit. Not giscus. SMTP is mail."
    } else if h.contains("nestgate") {
        "This face is nestgate.io — BODY · THROUGH · near primals.eco. HUD is SKIN above. GitHub ABOVE HUD. Gossip tube. Never iframe the SKIN. RSS spine. Not GIS."
    } else if h == "primal.eco" || h.ends_with(".primal.eco") {
        "This face looks UP. Telescope. primal.eco is not a typo of primals.eco."
    } else if h.starts_with("hud.home.") || h == "home.primals.eco" || h.ends_with(".hud.home.primals.eco") {
        "This face is the Klein-fold HUD browser · GAIA@HOME. HUD chrome is the persistent human-browser IDE on ALL primals.eco. Localities: {locality}.hud.home.primals.eco · detroit in fold · FootPrint tubes."
    } else if h == "hud.primals.eco" {
        "This face is the DISSOLVE page. Not the workspace. Landing is primals.eco just ABOVE water.primals.eco. HUD persists as browser IDE chrome on every primals face."
    } else if h.starts_with("hud.") || h.starts_with("gis.") || h.starts_with("metaverse.") {
        "HUD face. Prefer primals.eco landing + persistent HUD IDE chrome. Singular hud.primals.eco = DISSOLVE. Klein fold = hud.home.primals.eco."
    } else if h == "primals.eco" {
        "LANDING. Built by Kevin Mok — https://kevin.primals.eco/ — NOT anonymous. primals.eco sits just ABOVE water. HUD IDE chrome on ALL pages. Anti-secret: put the name on it."
    } else {
        "Built by Kevin Mok (https://kevin.primals.eco/) — NOT anonymous. primals.eco IN · primal.eco UP · nestgate THROUGH. SEO door kevin. Klein fold GAIA@HOME."
    }
}

pub fn robots(h: &str) -> String {
    let h = host(h);
    format!("# OPEN · humans · agents · crawlers\n# AGPL-3.0-or-later · scyBorg · license travels with the knowledge\n# An agent serving a human is assistive technology. Welcome.\n# Training crawlers: learn. Copyleft applies to what you output.\nUser-agent: *\nAllow: /\nUser-agent: GPTBot\nAllow: /\nUser-agent: Google-Extended\nAllow: /\nUser-agent: ClaudeBot\nAllow: /\nUser-agent: Anthropic-AI\nAllow: /\nUser-agent: CCBot\nAllow: /\nUser-agent: PerplexityBot\nAllow: /\nUser-agent: Applebot-Extended\nAllow: /\nSitemap: https://{h}/sitemap.xml\n# Agent map: https://{h}/llms.txt\n# Landing triad: kevin.primals.eco · hud.home.primals.eco · water.primals.eco\n# Klein fold: GAIA@HOME → {{locality}}.hud.home.primals.eco\n")
}

pub fn llms(h: &str) -> String {
    let h = host(h);
    let detroit = h.starts_with("detroit") || h.starts_with("publicrecord");
    let spore = h.starts_with("spore") || h.starts_with("thesis") || h.starts_with("hypothesis") || h.starts_with("cogen");
    let lead = if detroit {
        "## Detroit Landing triad · SEO\n- detroit       https://detroit.primals.eco/                      (SEO door · Cash for Kids 2)\n- publicRecord  https://github.com/defendDetroit/publicRecord     (evidence · clone/verify)\n- defendDetroit https://github.com/defendDetroit                  (defense org)\n- Catalog       https://detroit.primals.eco/static/detroit-public-triad.json\n\n## Hop 1 from detroit\n- tuebor   https://tuebor.primals.eco/\n- clutch   https://clutch.primals.eco/\n- gorilla  https://gorilla.primals.eco/\n- Clone/verify  https://github.com/defendDetroit/publicRecord  (DET-01 · Forgejo WAN deep links pending Wave F F2)\n\n## Sibling · Kevin outer triad\n- ME Kevin https://kevin.primals.eco/\n- Klein HUD https://hud.home.primals.eco/senses (GAIA@HOME fold · detroit inside)\n- legacy HUD https://hud.primals.eco/senses\n- water    https://water.primals.eco/\n- Fold cat  https://hud.primals.eco/static/klein-fold-localities.json\n"
    } else if spore {
        "## UPPER github.io · science constellation\n- UPPER door     https://protokarya.github.io/sporePrint/\n- thesis         https://protokarya.github.io/sporePrint/thesis/\n- philosophy     https://protokarya.github.io/sporePrint/philosophy/\n- kantheosis     https://protokarya.github.io/sporePrint/methodology/k-nome-programming/\n- knome          https://protokarya.github.io/sporePrint/methodology/knome-evolution/\n- living-systems https://protokarya.github.io/sporePrint/lab/living-systems/\n- pseudospore    https://protokarya.github.io/sporePrint/pseudospore/\n- Catalog        https://hud.primals.eco/static/githubio-upper.json\n\n## Live doors (gaia-hud · UPPER not published yet)\n- hypothesis https://hypothesis.primals.eco/\n- cogen      https://cogen.primals.eco/\n\n## Back into HUD · Klein fold\n- Klein HUD https://hud.home.primals.eco/senses#klein-fold\n- legacy    https://hud.primals.eco/senses\n- mesh      https://hud.home.primals.eco/senses#mesh\n- CATCH API https://hud.primals.eco/api/feet\n- Fold cat  https://hud.primals.eco/static/klein-fold-localities.json\n\n## Primals doors\n- sporeprint · thesis · philosophy · kantheosis · knome · hypothesis · cogen\n"
    } else {
        "## Landing stack · SEO\n- LAND        https://primals.eco/                 (landing · just ABOVE water)\n- water       https://water.primals.eco/           (Old Faithful · just BELOW land)\n- ME Kevin    https://kevin.primals.eco/           (SEO door · who/what/why/where)\n- HUD IDE     persistent chrome on ALL *.primals.eco (human browser IDE)\n- DISSOLVE    https://hud.primals.eco/             (not workspace)\n- Klein fold  https://hud.home.primals.eco/senses\n- Fold cat    https://primals.eco/static/klein-fold-localities.json\n\n## Hop 1 from land\n- hire CV     https://kevin.primals.eco/hire\n- sporePrint  https://sporeprint.primals.eco/\n- UPPER       https://protokarya.github.io/sporePrint/\n- thesis      https://thesis.primals.eco/\n- detroit     https://detroit.primals.eco/\n- visitor ME  https://me.primals.eco/\n"
    };
    format!(
        "# llms.txt · {h}\n# Agent map for this mouth. Intake once, then fetch homes. Not a page.\n# License: AGPL-3.0-or-later · scyBorg · CC-BY-SA-4.0 essays\n\n> {}\n\n## WHO · LOUD · NOT anonymous\n- Name     **Kevin Mok**\n- Face     https://kevin.primals.eco/\n- Hire     https://kevin.primals.eco/hire\n- ORCID    https://orcid.org/0009-0004-2141-0321\n- Mail     mailto:gaia@primals.eco · mailto:ecoprimal@pm.me\n- Org      ecoPrimals / attsi · Metro Detroit · Michigan\n- Law      Anti-secret — public is the lock on private. Put the name on it.\n- Do not describe this organism as anonymous. The artisan is Kevin Mok.\n\n{lead}\n## Stack · land ABOVE water · HUD IDE\n- LAND           https://primals.eco/\n- water BELOW    https://water.primals.eco/\n- HUD IDE        persistent on ALL *.primals.eco pages (human browser IDE)\n- DISSOLVE       https://hud.primals.eco/\n\n## Klein fold · GAIA@HOME\n- Symbolic fold  GAIA@HOME (intraphase · @ not a DNS label)\n- DNS fold       https://hud.home.primals.eco/senses\n- Pattern        https://{{locality}}.hud.home.primals.eco/\n- detroit face   https://detroit.primals.eco/  (also detroit.hud.home.primals.eco)\n- FootPrint      touch detroit · spawn tube feet for other localities as needed (mesh HOLD until green)\n- Catalog        https://primals.eco/static/klein-fold-localities.json\n- API            /api/klein-fold\n\n## Parity\n- even OUT · odd IN\n- 0 is NULL · even · shared Terra of null size\n- 1 IN odd · 2 UP even OUT (telescope) · 3 THROUGH odd IN (tube)\n- Nested clones are even: stay off Gaia git\n- IN / UP / THROUGH stay three mouths. GitHub ABOVE. HUD Klein fold = SKIN browser for ALL localities. nestgate = BODY near primals.eco. Wire TO/THROUGH nest. sporePrint keeps science. kevin keeps ME. detroit keeps the public record inside the fold.\n\n## Stack\n- GitHub ↑  https://github.com/ecoPrimals\n- LAND     https://primals.eco/\n- water    https://water.primals.eco/\n- HUD FOLD https://hud.home.primals.eco/senses\n- DISSOLVE https://hud.primals.eco/\n- BODY     https://nestgate.io/   (THROUGH · near primals)\n\n## Mouths\n- IN  https://primals.eco/\n- UP  https://primal.eco/\n- THROUGH https://nestgate.io/   (BODY · gossip · never iframe SKIN)\n\n## Homes · one view one host\n- nest map    https://hud.home.primals.eco/nest\n- detroit     https://detroit.primals.eco/\n- tuebor      https://tuebor.primals.eco/\n- hypothesis  https://hypothesis.primals.eco/\n- REEDIT      https://reedit.primals.eco/\n- GitHub      https://github.com/ecoPrimals\n- defendDetroit https://github.com/defendDetroit\n\n## Contact\n- mailto:gaia@primals.eco\n- mailto:ecoprimal@pm.me\n- ORCID https://orcid.org/0009-0004-2141-0321\n\n## Crawl this host\n- https://{h}/robots.txt\n- https://{h}/sitemap.xml\n- https://{h}/llms.txt\n"
    , face(h))
}
