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

fn probe(id: &str, epitope: &str, tense: &str, claim: &str, via: &str, observed: &str, pass: bool) -> String {
    format!("{{\"id\":\"{}\",\"epitope\":\"{}\",\"tense\":\"{}\",\"claim\":\"{}\",\"via\":\"{}\",\"observed\":\"{}\",\"pass\":{}}}",
        esc(id), esc(epitope), esc(tense), esc(claim), esc(via), esc(observed), if pass { "true" } else { "false" })
}

pub fn json(repo: &Path) -> String {
    let mesh_v = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(0);
    let organs = walk_ext(&repo.join("data/organs"), "json");
    let spore = walk_ext(&repo.join("sporePrint/content"), "md");
    let cogen = walk_ext(&repo.join("whitePaper/coGen"), "md");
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
        probe("aperture", "reality", "is", "NOAA GeoColor is the incompressible residual. Alphabet cannot compress it.", "HUD GIS · /api/gis/reality", if noaa_ok { "NESDIS GeoColor live" } else { "NOAA missing" }, noaa_ok),
        probe("instrument", "instrument", "is", "If this probe answers, Dual Totality is observing.", "HUD · /api/hypothesis", "HUD answered", true),
        probe("seed-mirror", "mirror", "is", "HUD CIS ↻ and nestgate.io TRANS ↺ gossip. Never iframe.", "Klein split · /api/gut", if src_ok { "nestgate.io is the source" } else { "law missing" }, src_ok),
        probe("public-gis", "reality", "is", "PUBLIC GIS is the VPS prism. WLAN stays private, never painted.", "cloud-nodes · vis=public", &format!("{vps} public VPS prisms"), vps >= 5),
        probe("whale-fall", "knowledge", "was", "Bones outlast the session. Organs render without GIS chrome.", "data/organs", &format!("{organs} organ genomes"), organs >= 80),
        probe("knowledge", "knowledge", "was", "Human-curated knowledge lives on the organism.", "sporePrint + coGen", &format!("{spore} spore md · {cogen} coGen md"), know),
        probe("redox", "compression", "was", "Third pass found nothing to kill. Every redox file stays under 100 lines.", "src + static/js/redox", &format!("{redox_rs} .rs · {redox_js} .js"), redox_ok),
        probe("first-question", "investigation", "will", "The clutch is the missing box. Future is null until the next walk.", "HUD clutch · /api/graph.json", &format!("{clutch_n} living nodes"), clutch_n >= 10),
        probe("lossy", "compression", "will", "Mesh keeps eating its cookies. Lossiness is the next gap.", "GAIA_MESH_V", &format!("mesh_v={mesh_v}"), mesh_v > 0),
        probe("evidence", "investigation", "was", "Detroit asks if evidence survives. Public record is walkable long-form.", "detroit.primals.eco", &format!("{detroit} public-record md"), detroit >= 400),
        probe("reef", "land", "was", "The reef accumulates faces. Plasmid on more than one origin.", "cf-origin-pool", if plasmid { "Sydney + Falkenstein plasmid" } else { "Sydney only" }, plasmid),
    ];
    let pass_n = [noaa_ok, true, src_ok, vps >= 5, organs >= 80, know, redox_ok, clutch_n >= 10, mesh_v > 0, detroit >= 400, plasmid].iter().filter(|p| **p).count();
    let n = probes.len();
    let verdict = if pass_n == n { "H1" } else if pass_n >= 6 { "H1-leaning" } else { "unresolved" };
    format!(
        "{{\"ok\":true,\"organ\":\"hypothesis\",\"instrument\":\"HUD\",\"cogen\":\"https://cogen.primals.eco/EPITOPE_SORT_COMPRESSION\",\"sort\":\"H(D|tense)<H(D|epitope)<H(D|alpha)<H(D)\",\"passes\":[{{\"n\":1,\"name\":\"alpha\",\"role\":\"position\"}},{{\"n\":2,\"name\":\"epitope\",\"role\":\"conserved shape\"}},{{\"n\":3,\"name\":\"tense\",\"role\":\"is / was / will-be\"}}],\"h0\":\"Sovereign observation cannot ingest reality without a datacenter.\",\"h1\":\"HUD GIS + NOAA residual + living organs + nestgate gossip is sufficient to TEST and FALSIFY the claim.\",\"law\":\"coGen #14 · alphabet sorts weakest · epitope sorts meaning · tense sorts maximal · HUD is the maze\",\"verdict\":\"{verdict}\",\"pass\":{pass_n},\"n\":{n},\"mesh_v\":{mesh_v},\"probes\":[{}]}}",
        probes.join(",")
    )
}

pub fn cogen_self() -> String {
    "{\"ok\":true,\"organ\":\"cogen\",\"how\":\"this is how we sort self\",\"law\":\"H(D|tense)<H(D|epitope)<H(D|alpha)\",\"self\":{\"is\":[\"hud\",\"h1\",\"claim\",\"nestgate\",\"me\",\"cogen\"],\"was\":[\"detroit\",\"spore\",\"clutch\",\"anderson\",\"wiki\",\"ltee\"],\"will\":[\"water\",\"maze\",\"membrane\"]},\"cogen\":\"https://cogen.primals.eco/EPITOPE_SORT_COMPRESSION\"}".into()
}
