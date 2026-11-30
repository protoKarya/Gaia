//! hypothesis_lab.rs — coGen #14 epitope sort. HUD is the instrument. Never dump LAN. (<100L)

use crate::json_min::esc;
use crate::gut_sphincter::build_gut_json;
use crate::noaa_reality;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

fn walk_ext(dir: &Path, ext: &str) -> usize {
    let Ok(rd) = std::fs::read_dir(dir) else { return 0 };
    rd.flatten().map(|e| {
        let p = e.path();
        if p.is_dir() { walk_ext(&p, ext) } else if p.extension().and_then(|x| x.to_str()) == Some(ext) { 1 } else { 0 }
    }).sum()
}

fn probe(id: &str, epitope: &str, tense: &str, channel: &str, claim: &str, via: &str, observed: &str, pass: bool) -> String {
    format!("{{\"id\":\"{}\",\"epitope\":\"{}\",\"tense\":\"{}\",\"channel\":\"{}\",\"claim\":\"{}\",\"via\":\"{}\",\"observed\":\"{}\",\"pass\":{}}}",
        esc(id), esc(epitope), esc(tense), esc(channel), esc(claim), esc(via), esc(observed), if pass { "true" } else { "false" })
}

pub fn json(repo: &Path) -> String {
    let mesh_v = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(0);
    let organs = walk_ext(&repo.join("data/organs"), "json");
    let spore = walk_ext(&repo.join("sporePrint/content"), "md");
    let cogen = walk_ext(&repo.join("sporePrint/content/cogen"), "md");
    let redox_rs = walk_ext(&repo.join("primals/gaia-hud-rs/src"), "rs");
    let redox_js = walk_ext(&repo.join("static/js/redox"), "js");
    let noaa = noaa_reality::json();
    let noaa_ok = noaa.contains("nesdis.noaa.gov") && noaa.contains("GEOCOLOR");
    let src_ok = build_gut_json().contains("nestgate.io is the source");
    let clutch_n = crate::clutch_graph::node_n();
    let vps = std::fs::read_to_string(repo.join("data/zk-public/cloud-nodes.json")).unwrap_or_default().matches("\"provider\"").count();
    let detroit = walk_ext(&repo.join("publicRecord/site/content"), "md");
    let pool = std::fs::read_to_string(repo.join("data/zk-public/cf-origin-pool.json")).unwrap_or_default();
    let plasmid = pool.contains("golgiHetzner") && pool.contains("golgiSydney");
    let know = spore >= 400 && cogen >= 20;
    let redox_ok = redox_rs >= 40 && redox_js >= 20;
    let probes = [
        probe("lossy", "compression", "is", "oral", "Lossiness is the generative mechanism. Mesh eating cookies IS creativity. A perfect channel would kill it.", "GAIA_MESH_V · /api/cogen", &format!("mesh_v={mesh_v} · oral ⟂ written = i"), mesh_v > 0),
        probe("seed-mirror", "source", "is", "oral", "nestgate.io is the oral leak. Gossip fills gaps. Never iframe.", "Klein split · /api/gut", if src_ok { "nestgate.io is the source" } else { "law missing" }, src_ok),
        probe("redox", "compression", "is", "oral", "Semantic compression: meaning survives under 100 lines. Bits drop. Shape stays.", "src + static/js/redox", &format!("{redox_rs} .rs · {redox_js} .js"), redox_ok),
        probe("aperture", "reality", "is", "written", "NOAA GeoColor is the incompressible residual. Written exact of Terra.", "HUD GIS · /api/gis/reality", if noaa_ok { "NESDIS GeoColor live" } else { "NOAA missing" }, noaa_ok),
        probe("public-gis", "reality", "is", "written", "PUBLIC GIS is the VPS prism. WLAN stays private, never painted.", "cloud-nodes · vis=public", &format!("{vps} public VPS prisms"), vps >= 5),
        probe("whale-fall", "knowledge", "was", "written", "Bones outlast the session. Written tradition: organs persist without GIS chrome.", "data/organs", &format!("{organs} organ genomes"), organs >= 80),
        probe("knowledge", "knowledge", "was", "written", "Human-curated knowledge lives on the organism.", "sporePrint + coGen", &format!("{spore} spore md · {cogen} coGen md"), know),
        probe("evidence", "investigation", "was", "written", "Detroit asks if evidence survives. Public record is walkable long-form.", "detroit.primals.eco", &format!("{detroit} public-record md"), detroit >= 400),
        probe("reef", "land", "was", "written", "The reef accumulates faces. Plasmid on more than one origin.", "cf-origin-pool", if plasmid { "Sydney + Falkenstein plasmid" } else { "Sydney only" }, plasmid),
        probe("instrument", "instrument", "is", "i", "If this probe answers, Dual Totality is observing. i fills the gap.", "HUD · /api/hypothesis", "HUD answered", true),
        probe("first-question", "investigation", "will", "i", "The clutch is the missing box. Future is not yet real until the next walk.", "HUD clutch · /api/graph.json", &format!("{clutch_n} living nodes"), clutch_n >= 10),
    ];
    let pass_n = [noaa_ok, true, src_ok, vps >= 5, organs >= 80, know, redox_ok, clutch_n >= 10, mesh_v > 0, detroit >= 400, plasmid].iter().filter(|p| **p).count();
    let n = probes.len();
    let verdict = if pass_n == n { "H1" } else if pass_n >= 6 { "H1-leaning" } else { "unresolved" };
    format!(
        "{{\"ok\":true,\"organ\":\"hypothesis\",\"instrument\":\"HUD\",\"cogen\":\"https://sporeprint.primals.eco/cogen/LOSSY_IS_CREATIVE\",\"sort\":\"oral ⟂ written = i\",\"passes\":[{{\"n\":1,\"name\":\"alpha\",\"role\":\"position\"}},{{\"n\":2,\"name\":\"epitope\",\"role\":\"conserved shape\"}},{{\"n\":3,\"name\":\"tense\",\"role\":\"is / was / will-be\"}},{{\"n\":4,\"name\":\"lossy\",\"role\":\"oral / written / i\"}}],\"h0\":\"A perfect channel would kill creativity.\",\"h1\":\"Lossiness is the generative mechanism. NOAA is written exact. Mesh cookies are oral. i fills the gap.\",\"law\":\"coGen #12 · we are our compression artifacts · meaning survives when bits drop\",\"verdict\":\"{verdict}\",\"pass\":{pass_n},\"n\":{n},\"mesh_v\":{mesh_v},\"probes\":[{}]}}",
        probes.join(",")
    )
}

pub fn cogen_self() -> String {
    "{\"ok\":true,\"organ\":\"cogen\",\"how\":\"lossy is creative · we are our compression artifacts\",\"rotate\":\"oral ⟂ written = i\",\"law\":\"H(D|tense)<H(D|epitope)<H(D|alpha)\",\"oral\":[\"hud\",\"nestgate\",\"water\",\"maze\",\"mesh\"],\"written\":[\"detroit\",\"spore\",\"clutch\",\"anderson\",\"wiki\",\"alexandria\"],\"i\":[\"me\",\"h1\",\"claim\",\"cogen\",\"membrane\"],\"cogen\":\"https://sporeprint.primals.eco/cogen/LOSSY_IS_CREATIVE\"}".into()
}
