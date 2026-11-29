//! routes_api.rs — Pure-Rust API Dispatch Table (<100 lines).

use crate::anderson_qs::build_anderson_json;
use crate::atomic_signal::build_atomic_signal_json;
use crate::bingocube_veil::build_veil_json;
use crate::chiasm::{apply_post, render_room, ChiasmRoom};
use crate::ectoderm::eat_all_paintings;
use crate::geodesic_atlas::build_geodesic_json;
use crate::gut_sphincter::{build_gut_json, build_spine_rss};
use crate::gis_gps_anchor::build_gis_anchor_json;
use crate::hubble_nadir::build_hubble_json;
use crate::json_min::{query_param, str_field};
use crate::librarian_roll::{admit_roll, list_roll};
use crate::litho_desks::build_litho_desks_json;
use crate::mcp_agent::{handle_mcp, well_known_mcp};
use crate::mesh_crosstalk::{build_gate_mesh_json, get_crosstalk_json, post_crosstalk_json};
use crate::neural_rpc::{call_neural, probe_all_primals};
use crate::org_bone::build_org_bone_json;
use crate::petal_svg::render_vantage_svg;
use crate::pi_senses::build_pi_senses_json;
use crate::qr_chromatic_svg::render_chromatic_qr_svg;
use crate::rain_flow::build_rain_json;
use crate::renvois_archive::build_renvois_json;
use crate::senses_world::{build_senses_json, render_solar_atlas_svg, solar_coords};
use crate::skunky_ingest::{human_chorus_counts, render_hex_membrane_svg};
use crate::sky_corona_svg::build_nestgate_corona_json;
use crate::spectrum_guidestone::build_spectrum_json;
use crate::vantage::build_vantage_json;
use crate::vine_gossip::query_all_senses_gossip;
use crate::voice_petal::handle_voice_converse;
use crate::watering_hole::build_watering_hole_json;
use crate::pony_lan::{get_pony_json, post_pony_json};
use std::collections::HashMap;
use std::path::Path;
use std::sync::Mutex;

pub fn dispatch_api(
    method: &str, path: &str, query: &str, body: &str, ua: &str, repo: &Path, rooms: &Mutex<HashMap<String, ChiasmRoom>>, authed: bool,
) -> Option<(&'static str, String)> {
    const JSON: &str = "application/json; charset=utf-8";
    const SVG: &str = "image/svg+xml; charset=utf-8";
    const SSE: &str = "text/event-stream";
    if path == "/mcp" || path.starts_with("/mcp/") || path == "/api/mcp" || path.starts_with("/api/mcp/") {
        return Some(if method == "GET" { (SSE, ": gaia-mcp\n\n".into()) } else { (JSON, handle_mcp(body, repo, ua, authed)) });
    }
    let qp = |k: &str| query_param(query, k);
    let qf = |k: &str, d: f64| qp(k).and_then(|s| s.parse::<f64>().ok()).unwrap_or(d);
    match (method, path) {
        ("POST", "/chiasm" | "/api/chiasm") => Some((JSON, apply_post(&mut rooms.lock().unwrap(), body))),
        ("GET", "/chiasm" | "/api/chiasm") => {
            let rid = qp("chiasm").or_else(|| qp("room")).unwrap_or_else(|| "house".into());
            let mut g = rooms.lock().unwrap();
            Some((JSON, render_room(&rid, g.entry(rid.clone()).or_default())))
        }
        ("GET", "/.well-known/mcp.json" | "/mcp.json") => Some((JSON, well_known_mcp())),
        ("GET", "/rss" | "/feed" | "/rss.xml" | "/feed.xml") => Some(("application/rss+xml; charset=utf-8", build_spine_rss())),
        ("GET", "/api/gut" | "/api/pore" | "/api/sphincter") => Some((JSON, build_gut_json())),
        ("GET", "/api/qr/svg") => Some((SVG, render_chromatic_qr_svg(&qp("room").unwrap_or_else(|| "house".into()), qf("x", 0.36)))),
        ("GET", "/api/rain" | "/api/thymus/surface") => Some((JSON, build_rain_json(qp("since").and_then(|s| s.parse().ok()).unwrap_or(0)))),
        ("GET", "/api/gate-mesh") => Some((JSON, build_gate_mesh_json(repo))),
        ("GET", "/api/orgs" | "/api/bone" | "/api/primals/org" | "/api/pocketbook") => Some((JSON, build_org_bone_json(repo))),
        ("GET", "/api/lithospore" | "/api/desks" | "/api/gis/desks") => Some((JSON, build_litho_desks_json(repo))),
        ("GET", "/api/gis/anchor" | "/api/gis/cloud") => Some((JSON, build_gis_anchor_json(repo))),
        ("GET", "/api/pi" | "/api/tube" | "/api/senses/globe") => Some((JSON, build_pi_senses_json(repo))),
        ("GET", "/api/mesh/crosstalk" | "/api/mesh/tasks") => Some((JSON, get_crosstalk_json(repo))),
        ("POST", "/api/mesh/crosstalk" | "/api/mesh/tasks") => Some((JSON, post_crosstalk_json(repo, body))),
        ("GET", "/api/bingocube/veil") => Some((JSON, build_veil_json(&qp("seed").unwrap_or_else(|| "house".into()), qf("x", 0.40), &qp("mode").unwrap_or_else(|| "fog".into())))),
        ("POST", "/api/voice/converse") => Some((JSON, handle_voice_converse(body))),
        ("GET", "/api/anderson" | "/anderson.json") => { let (hh, ch) = human_chorus_counts(); Some((JSON, build_anderson_json(repo, qf("theta", 28.0), qf("phi", 18.0), hh, ch))) }
        ("GET", "/api/nestgate/corona" | "/api/corona") => Some((JSON, build_nestgate_corona_json(repo, qp("klein").is_some_and(|v| v == "1" || v == "true")))),
        ("GET", "/api/signal" | "/signal.json") => Some((JSON, build_atomic_signal_json())),
        ("GET", "/api/geodesic" | "/geodesic.json") => Some((JSON, build_geodesic_json(qf("ahead_hours", 0.0)))),
        ("GET", "/api/hubble" | "/api/nadir") => Some((JSON, build_hubble_json(repo))),
        ("GET", "/api/renvois" | "/renvois.json") => Some((JSON, build_renvois_json(repo, &qp("code").unwrap_or_else(|| "GAIA".into())))),
        (_, "/api/senses" | "/senses.json" | "/api/skunky/ingest") => {
            let v = qp("vantage").or_else(|| str_field(body, "vantage")).unwrap_or_else(|| "local".into());
            Some((JSON, build_senses_json(repo, &v, path, ua)))
        }
        ("GET", "/api/vine/gossip" | "/api/gossip") => Some((JSON, query_all_senses_gossip())),
        ("GET", "/api/membrane/svg") => Some((SVG, render_hex_membrane_svg())),
        ("GET", "/api/atlas/svg") => { let (_, utc, slat, slon, _, _) = solar_coords(); Some((SVG, render_solar_atlas_svg(slat, slon, &utc))) }
        ("GET", "/api/roll" | "/api/librarian") => Some((JSON, list_roll(repo))),
        ("POST", "/api/roll" | "/api/librarian") => Some((JSON, admit_roll(repo, body, authed))),
        (_, "/api/vantage" | "/vantage") => {
            let m = qp("mode").or_else(|| str_field(body, "mode")).unwrap_or_else(|| "local".into());
            Some((JSON, build_vantage_json(repo, &m)))
        }
        ("GET", "/api/paintings" | "/paintings.json") => Some((JSON, eat_all_paintings(repo, &qp("band").unwrap_or_else(|| "all".into()), &qp("q").unwrap_or_default()))),
        ("GET", "/api/spectrum" | "/api/guidestones" | "/spectrum.json") => Some((JSON, build_spectrum_json(repo))),
        ("GET", "/api/neural/status") => Some((JSON, build_vantage_json(repo, "in"))),
        ("POST", "/api/neural/rpc") => Some((JSON, call_neural(repo, &str_field(body, "method").unwrap_or_else(|| "health.check".into()), "{}"))),
        ("GET", "/api/petaltongue/svg") => {
            let m = qp("mode").unwrap_or_else(|| "local".into());
            let (alive, caps, _) = probe_all_primals(repo);
            Some((SVG, render_vantage_svg(&m, alive, caps, 365, m == "out")))
        }
        ("GET", "/api/wateringhole" | "/api/watering-hole" | "/api/hole") => Some((JSON, build_watering_hole_json(repo))),
        ("GET", "/api/pony" | "/api/pony-express" | "/pony-express") => Some((JSON, get_pony_json(repo))),
        ("POST", "/api/pony" | "/api/pony-express" | "/pony-express") => Some((JSON, post_pony_json(repo, body, qp("relay").as_deref() == Some("1") || str_field(body, "relay").as_deref() == Some("true")))),
        ("GET", "/geo-beacons" | "/api/geo-beacons") => Some((JSON, format!("{{\"ok\":true,\"investigation_gis\":{},\"shadowcast\":{}}}", std::fs::read_to_string(repo.join("data/shadows/investigation-gis.json")).unwrap_or_else(|_| "{}".into()), std::fs::read_to_string(repo.join("data/shadows/shadowcast-reality.json")).unwrap_or_else(|_| "{}".into())))),
        ("GET", "/amoeba") => { let (_, utc, _, _, beats, breaths) = solar_coords(); Some((JSON, format!("{{\"temporal\":{{\"sexagesimal\":\"{utc}\",\"golden_phase\":0.618,\"active_cron_rings\":[\"R0\",\"R1\",\"R3\",\"R6\"]}},\"heart\":{{\"beats\":{beats},\"breaths\":{breaths},\"bpm\":72}},\"visitors\":3}}"))) }
        _ => crate::gate_thymus::dispatch(method, path, repo),
    }
}
