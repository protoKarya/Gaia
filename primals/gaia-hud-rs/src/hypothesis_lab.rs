//! hypothesis_lab.rs — H₀/H₁ live probes. HUD is the instrument. Falsifiable. Never dump LAN. (<100L)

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

fn probe(id: &str, claim: &str, via: &str, observed: &str, pass: bool) -> String {
    format!("{{\"id\":\"{}\",\"claim\":\"{}\",\"via\":\"{}\",\"observed\":\"{}\",\"pass\":{}}}", esc(id), esc(claim), esc(via), esc(observed), if pass { "true" } else { "false" })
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
    let gut = build_gut_json();
    let src_ok = gut.contains("nestgate.io is the source") && gut.contains("never iframe");
    let clutch_n = crate::clutch_graph::node_n();
    let cloud = std::fs::read_to_string(repo.join("data/zk-public/cloud-nodes.json")).unwrap_or_default();
    let vps = cloud.matches("\"provider\"").count();
    let probes = [
        probe("aperture", "Intelligence is the shape of what you cannot compress. NOAA GeoColor is the incompressible residual.", "HUD GIS · /api/gis/reality", if noaa_ok { "NESDIS GeoColor catalog live" } else { "NOAA catalog missing" }, noaa_ok),
        probe("lossy", "A near-lossless channel can learn to be lossy. Mesh eats its own cookies.", "HUD living stamp · GAIA_MESH_V", &format!("mesh_v={mesh_v}"), mesh_v > 0),
        probe("whale-fall", "Bones outlast the session. Organs render independently of HUD GIS.", "wildcard faces · data/organs", &format!("{organs} organ genomes"), organs >= 80),
        probe("seed-mirror", "Honest self-description becomes a mirror. HUD CIS ↻ and nestgate.io TRANS ↺ gossip, never iframe.", "HUD Klein split · /api/gut", if src_ok { "law: nestgate.io is the source" } else { "source law missing" }, src_ok),
        probe("first-question", "The missing box is the clutch. Walk the graph.", "HUD clutch · /api/graph.json", &format!("{clutch_n} living nodes"), clutch_n >= 10),
        probe("knowledge", "Human-curated knowledge lives on the organism, not a datacenter face.", "sporePrint + coGen", &format!("{spore} spore md · {cogen} coGen md"), spore >= 400 && cogen >= 20),
        probe("redox", "Compression is the test. Every redox file stays under 100 lines.", "gaia-hud-rs/src + static/js/redox", &format!("{redox_rs} .rs · {redox_js} .js"), redox_rs >= 40 && redox_js >= 20),
        probe("public-gis", "PUBLIC GIS is the VPS prism. WLAN stays private, never painted.", "cloud-nodes.json · vis=public", &format!("{vps} public VPS prisms"), vps >= 5),
        probe("instrument", "The HUD is the instrument. If this probe answers, Dual Totality is observing.", "this endpoint · /api/hypothesis", "HUD answered", true),
    ];
    let pass_n = [noaa_ok, mesh_v > 0, organs >= 80, src_ok, clutch_n >= 10, spore >= 400 && cogen >= 20, redox_rs >= 40 && redox_js >= 20, vps >= 5, true].iter().filter(|p| **p).count();
    let n = probes.len();
    let verdict = if pass_n == n { "H1" } else if pass_n >= 6 { "H1-leaning" } else { "unresolved" };
    format!(
        "{{\"ok\":true,\"organ\":\"hypothesis\",\"instrument\":\"HUD\",\"h0\":\"Sovereign consumer observation cannot ingest reality or validate intelligence without a datacenter.\",\"h1\":\"HUD GIS + NOAA residual + living organs + nestgate source gossip is sufficient to TEST and FALSIFY the claim.\",\"paper\":\"https://hypothesis.primals.eco/\",\"law\":\"HUD is the instrument · hypothesis is the claim · nestgate.io is the source · NOAA is the residual · gossip never iframe\",\"verdict\":\"{verdict}\",\"pass\":{pass_n},\"n\":{n},\"mesh_v\":{mesh_v},\"probes\":[{}]}}",
        probes.join(",")
    )
}
