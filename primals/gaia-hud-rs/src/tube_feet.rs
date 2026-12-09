//! tube_feet.rs — triads + science constellation + github.io UPPER · CATCH fail→HUD. (<100L)
use crate::json_min::esc;
use std::path::Path;
/// href, title, src, parent
const FEET: &[(&str, &str, &str, &str)] = &[
    ("https://primals.eco/", "LANDING ABOVE water", "data/seo.json", "/"),
    ("https://water.primals.eco/", "water BELOW land", "", "https://primals.eco/"),
    ("https://kevin.primals.eco/", "I AM MY OWN NULL CENTER", "whitePaper/attsi/non-anon/who_what_where_why.md", "https://primals.eco/"),
    ("https://hud.primals.eco/webb", "self walk · null center graph", "primals/gaia-hud-rs/src/self_walk.rs", "https://kevin.primals.eco/"),
    ("https://cogen.primals.eco/NULL_IS_BANG/", "coGen · NULL IS BANG", "sporePrint/content/cogen/NULL_IS_BANG.md", "https://kevin.primals.eco/"),
    ("https://cogen.primals.eco/LOSSY_IS_CREATIVE/", "coGen · LOSSY IS CREATIVE", "sporePrint/content/cogen/LOSSY_IS_CREATIVE.md", "https://kevin.primals.eco/"),
    ("https://sporeprint.primals.eco/science/", "sporePrint science", "sporePrint/content/science/_index.md", "https://kevin.primals.eco/"),
    ("https://hud.home.primals.eco/senses", "Klein fold HUD IDE", "data/gut/klein-fold-hud-browser.json", "https://primals.eco/"),
    ("https://hud.primals.eco/", "HUD DISSOLVE page", "", "https://primals.eco/"),
    ("https://home.primals.eco/", "GAIA@HOME fold apex", "", "https://hud.home.primals.eco/senses"),
    ("http://hud.gaia:8795/water", "Gaia@HOME Old Faithful", "wateringHole/handoffs/OLD_FAITHFUL_WATER_2026-11-30.md", "https://water.primals.eco/"),
    ("http://hud.gaia:8795/api/tissue", "Gaia tissue AI · o.69.0.96.O", "data/gaia-tissue/manifest.json", "http://hud.gaia:8795/water"),
    ("http://hud.gaia:8795/api/tideglass", "tideGlass · shared mesh", "gardens/proto/tideGlass/README.md", "https://protokarya.github.io/sporePrint/"),
    ("https://tideglass.primals.eco/", "tideGlass mouth", "gardens/proto/tideGlass/README.md", "https://protokarya.github.io/sporePrint/"),
    ("https://sporeprint.primals.eco/", "sporePrint door", "sporePrint/content/_index.md", "https://kevin.primals.eco/"),
    ("https://protokarya.github.io/sporePrint/", "UPPER sporePrint", "sporePrint/content/_index.md", "https://sporeprint.primals.eco/"),
    ("https://protokarya.github.io/sporePrint/thesis/", "thesis UPPER", "sporePrint/content/thesis/_index.md", "https://protokarya.github.io/sporePrint/"),
    ("https://protokarya.github.io/sporePrint/philosophy/", "philosophy UPPER", "sporePrint/content/philosophy/_index.md", "https://protokarya.github.io/sporePrint/"),
    ("https://protokarya.github.io/sporePrint/methodology/k-nome-programming/", "kantheosis UPPER", "sporePrint/content/methodology/_index.md", "https://protokarya.github.io/sporePrint/"),
    ("https://protokarya.github.io/sporePrint/methodology/knome-evolution/", "knome UPPER", "sporePrint/content/methodology/_index.md", "https://protokarya.github.io/sporePrint/"),
    ("https://protokarya.github.io/sporePrint/lab/living-systems/", "living-systems UPPER", "sporePrint/content/lab/living-systems.md", "https://protokarya.github.io/sporePrint/"),
    ("https://protokarya.github.io/sporePrint/pseudospore/", "pseudospore UPPER", "sporePrint/content/pseudospore/_index.md", "https://protokarya.github.io/sporePrint/"),
    ("https://thesis.primals.eco/", "thesis door", "sporePrint/content/thesis/_index.md", "https://sporeprint.primals.eco/"),
    ("https://hypothesis.primals.eco/", "hypothesis door", "sporePrint/content/hypothesis/_index.md", "https://sporeprint.primals.eco/"),
    ("https://cogen.primals.eco/", "cogen door", "sporePrint/content/cogen/LOSSY_IS_CREATIVE.md", "https://sporeprint.primals.eco/"),
    ("https://philosophy.primals.eco/", "philosophy door", "sporePrint/content/philosophy/_index.md", "https://sporeprint.primals.eco/"),
    ("https://kantheosis.primals.eco/", "kantheosis door", "", "https://sporeprint.primals.eco/"),
    ("https://knome.primals.eco/", "knome door", "", "https://sporeprint.primals.eco/"),
    ("https://hud.primals.eco/senses#hypothesis", "HUD instrument", "", "https://hypothesis.primals.eco/"),
    ("https://hud.primals.eco/senses#mesh", "HUD mesh catch", "", "https://protokarya.github.io/sporePrint/"),
    ("https://nestgate.io/", "THROUGH nestgate BODY", "wateringHole/handoffs/INGEST_NUMINOUS_BLISSPIXEL_2026-12-06.md", "https://primals.eco/"),
    ("https://nestgate.io/play", "PLAY Numinous rooms", "data/gut/numinous-rooms.json", "https://nestgate.io/"),
    ("https://nestgate.io/play?room=times-tables", "flagship times-tables", "ingested/blisspixel/numinous/README.md", "https://nestgate.io/play"),
    ("https://primal.eco/", "UP primal.eco", "", "https://primals.eco/"),
    ("http://192.168.4.114:8096/footprint/", "FootPrint IDE · biomeGate tip", "data/gut/biomegate-footprint-orrery.json", "https://footprint.primals.eco/footprint/"),
    ("http://192.168.4.114:8096/data/reality/globe-land.json", "GLOBE land · reality pack", "data/reality/globe-land-meta.json", "http://192.168.4.114:8096/gardens/proto/footPrint/"),
    ("http://192.168.4.114:8096/data/reality/solar-celestial-triad.json", "CELESTIAL triad · orrery sky", "data/reality/solar-celestial-triad.json", "http://192.168.4.114:8096/data/reality/globe-land.json"),
    ("http://192.168.4.114:8096/footprint/?view=orrery&keepView=1&cis=1", "ORRERY · FootPrint CIS", "data/gut/biomegate-footprint-orrery.json", "https://footprint.primals.eco/footprint/?view=orrery"),
    ("https://footprint.primals.eco/", "FootPrint WAN mouth", "gardens/proto/footPrint/README.md", "https://hud.primals.eco/senses"),
    ("https://primals.eco/anderson-lab#transition", "Anderson lab · transition", "data/gut/live-labs.json", "https://primals.eco/experiments"),
    ("https://primals.eco/experiments", "Live labs · queryable runs", "data/gut/experiment-runs.jsonl", "https://hud.primals.eco/api/experiments/runs"),
    ("https://hud.primals.eco/gps", "GPS preprint living · Zenodo 17653393", "data/gut/gps-zenodo-17653393.json", "https://doi.org/10.5281/zenodo.17653393"),
    ("https://hud.primals.eco/gps#redox", "tideGlass redox · Numinous+labs doors", "data/gut/tideglass-kingdom.json", "https://nestgate.io/play"),
    ("https://nestgate.io/play?room=menagerie", "Numinous menagerie · kingdom rhyme", "data/gut/numinous-rooms.json", "https://hud.primals.eco/gps"),
    ("https://nestgate.io/play?room=cellular-automata", "Numinous cellular automata · tissue", "data/gut/numinous-rooms.json", "https://hud.primals.eco/gps"),
    ("https://nestgate.io/play?room=gray-scott", "Numinous Gray–Scott · morphogen", "data/gut/numinous-rooms.json", "https://hud.primals.eco/gps"),
    ("https://zenodo.org/records/17653393", "GPS software deposit · RCL GPS4Drug MolSearch", "data/gut/gps-zenodo-17653393.json", "http://apps.octad.org/GPS/"),
    ("http://192.168.4.114:8095/api/experiments", "biomeGate experiment HEART", "data/gut/live-labs.json", "http://170.64.190.68:8097/thin/experiments/"),
    ("https://crates.io/users/ecoPrimal", "crates.io OPEN CLUB mouth", "data/gut/crates-io-ecoPrimal.json", "https://primals.eco/"),
    ("https://crates.io/crates/primal-barracuda", "primal-barracuda WGSL", "data/gut/crates-io-ecoPrimal.json", "https://crates.io/users/ecoPrimal"),
    ("https://crates.io/crates/membrane-lens", "membrane-lens MCP", "data/gut/crates-io-ecoPrimal.json", "https://crates.io/users/ecoPrimal"),
    ("https://github.com/ecoPrimals/squirrel", "squirrel · starred by peers", "wateringHole/handoffs/OPEN_CLUB_CRATES_STARS_FOLLOWBACK_2026-12-06.md", "https://crates.io/users/ecoPrimal"),
    ("https://detroit.primals.eco/", "detroit public record", "publicRecord/site/content/_index.md", "/"),
    ("https://detroit.hud.home.primals.eco/", "detroit in Klein fold", "", "https://detroit.primals.eco/"),
    ("https://github.com/defendDetroit/publicRecord", "publicRecord evidence", "publicRecord/README.md", "https://detroit.primals.eco/"),
    ("https://tuebor.primals.eco/", "tuebor defend", "tuebor/site/content/_index.md", "https://detroit.primals.eco/"),
    ("https://tuebor.hud.home.primals.eco/", "tuebor tube in fold", "", "https://detroit.hud.home.primals.eco/"),
];
/// fail → live UPPER/HUD (404/502/521 · unpublished UPPER)
const CATCH: &[(&str, &str, &str)] = &[
    ("https://protokarya.github.io/thesis/", "https://protokarya.github.io/sporePrint/thesis/", "https://hud.primals.eco/senses#hypothesis"),
    ("https://protokarya.github.io/sporePrint/hypothesis/", "https://hypothesis.primals.eco/", "https://hud.primals.eco/senses#hypothesis"),
    ("https://protokarya.github.io/sporePrint/cogen/", "https://cogen.primals.eco/", "https://hud.primals.eco/senses"),
    ("https://protokarya.github.io/sporePrint/kantheosis/", "https://protokarya.github.io/sporePrint/methodology/k-nome-programming/", "https://hud.primals.eco/senses"),
    ("https://thesis.primals.eco/", "https://protokarya.github.io/sporePrint/thesis/", "https://hud.primals.eco/senses"),
    ("https://hypothesis.primals.eco/", "https://hypothesis.primals.eco/", "https://hud.primals.eco/senses#hypothesis"),
    ("https://cogen.primals.eco/", "https://cogen.primals.eco/", "https://hud.primals.eco/senses"),
    ("https://kantheosis.primals.eco/", "https://protokarya.github.io/sporePrint/methodology/k-nome-programming/", "https://hud.primals.eco/senses"),
    ("https://knome.primals.eco/", "https://protokarya.github.io/sporePrint/methodology/knome-evolution/", "https://hud.primals.eco/senses"),
    ("https://detroit.primals.eco/", "https://detroit.primals.eco/", "https://hud.home.primals.eco/senses#detroit"),
    ("https://hud.primals.eco/senses", "https://hud.primals.eco/", "https://primals.eco/"),
    ("https://hud.primals.eco/", "https://hud.primals.eco/", "https://primals.eco/"),
];
fn canon(h: &str) -> String { h.trim_end_matches('/').to_string() }
fn bite(repo: &Path, src: &str) -> (u32, String) {
    if src.is_empty() { return (0, String::new()); }
    let path = src.split('#').next().unwrap_or(src);
    let raw = match std::fs::read_to_string(repo.join(path)) { Ok(s) => s, Err(_) => return (0, "barren · catch → HUD mesh".into()) };
    let body = raw.split("+++\n").nth(2).unwrap_or(&raw);
    let words = body.split_whitespace().count() as u32;
    let mut out = String::new();
    for line in body.lines() {
        let l = line.trim();
        if l.is_empty() || l.starts_with('#') || l.contains("192.168") { continue; }
        if !out.is_empty() { out.push(' '); }
        out.push_str(l);
        if out.len() > 160 { break; }
    }
    (words, out.chars().take(140).collect())
}
pub fn json(repo: &Path) -> String {
    let mut seen_h: Vec<String> = Vec::new();
    let mut seen_s: Vec<&str> = Vec::new();
    let mut parts = Vec::new();
    let (mut dup, mut cycle, mut orphan) = (0u32, 0u32, 0u32);
    for (href, title, src, parent) in FEET {
        let c = canon(href);
        if seen_h.iter().any(|h| h == &c) { dup += 1; continue; }
        seen_h.push(c);
        if parent.is_empty() { orphan += 1; }
        if !src.is_empty() && seen_s.iter().any(|s| s == src) { cycle += 1; } else if !src.is_empty() { seen_s.push(*src); }
        let (words, bite) = bite(repo, src);
        let par = if parent.is_empty() { "/senses" } else { *parent };
        parts.push(format!("{{\"href\":\"{}\",\"title\":\"{}\",\"src\":\"{}\",\"parent\":\"{}\",\"words\":{words},\"bite\":\"{}\"}}", esc(href), esc(title), esc(src), esc(par), esc(&bite)));
    }
    let catch: Vec<String> = CATCH.iter().map(|(f, live, hud)| format!("{{\"fail\":\"{}\",\"live\":\"{}\",\"hud\":\"{}\"}}", esc(f), esc(live), esc(hud))).collect();
    format!("{{\"ok\":true,\"organ\":\"thymus\",\"law\":\"science constellation · UPPER github.io ↔ Klein-fold HUD · FootPrint tubes · CATCH unpublished/502/521 · ≤3 hops\",\"self\":{},\"dup\":{dup},\"cycle\":{cycle},\"orphan\":{orphan},\"catch\":[{}],\"feet\":[{}]}}", seen_h.len(), catch.join(","), parts.join(","))
}
