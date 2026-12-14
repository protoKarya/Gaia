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
use std::collections::HashMap;
use std::path::Path;
use std::sync::Mutex;

pub fn dispatch_api(
    method: &str, path: &str, query: &str, body: &str, ua: &str, repo: &Path, rooms: &Mutex<HashMap<String, ChiasmRoom>>, authed: bool,
) -> Option<(&'static str, String)> {
    const JSON: &str = "application/json; charset=utf-8";
    const SVG: &str = "image/svg+xml; charset=utf-8";
    const SSE: &str = "text/event-stream";
    if method == "GET" && (path.starts_with("/api/neural/rpc/") || path.starts_with("/api/biomeos/rpc/")) {
        return Some((JSON, crate::pi_neural_hud::rpc_get(repo, path)));
    }
    if path == "/mcp" || path.starts_with("/mcp/") || path == "/api/mcp" || path.starts_with("/api/mcp/") {
        return Some(if method == "GET" { (SSE, ": gaia-mcp\n\n".into()) } else { (JSON, handle_mcp(body, repo, ua, authed)) });
    }
    let qp = |k: &str| query_param(query, k);
    let qf = |k: &str, d: f64| qp(k).and_then(|s| s.parse::<f64>().ok()).unwrap_or(d);
    // path-style lab filter survives CF/dromedary query stripping:
    // GET /api/experiments/runs/anderson-lab[/limit]
    if method == "GET" {
        if let Some(rest) = path.strip_prefix("/api/experiments/runs/").or_else(|| path.strip_prefix("/api/experiment-runs/")) {
            let mut parts = rest.split('/').filter(|p| !p.is_empty());
            let lab = parts.next().unwrap_or("").to_string();
            let lim = parts.next().and_then(|s| s.parse().ok()).or_else(|| qp("limit").and_then(|s| s.parse().ok())).unwrap_or(100);
            return Some((JSON, crate::experiment_lab::list_runs(repo, lim, &lab)));
        }
    }
    match (method, path) {
        ("POST", "/mirror-message" | "/api/mirror-message") => Some((JSON, crate::mirror_message::receive(repo, body))),
        ("GET", "/api/experiments" | "/api/labs" | "/experiments.json" | "/live-labs.json") => Some((JSON, crate::experiment_lab::catalog(repo))),
        ("GET", "/api/experiments/runs" | "/api/experiment-runs" | "/experiment-runs.json") => {
            let lim = qp("limit").and_then(|s| s.parse().ok()).unwrap_or(100);
            let lab = qp("lab").unwrap_or_default();
            Some((JSON, crate::experiment_lab::list_runs(repo, lim, &lab)))
        }
        ("POST", "/api/experiments/runs" | "/api/experiment-runs") => Some((JSON, crate::experiment_lab::post_run(repo, body))),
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
        ("GET", "/api/orgs" | "/api/bone" | "/api/primals/org" | "/api/pocketbook" | "/api/family" | "/api/siblings") => Some((JSON, build_org_bone_json(repo))),
        ("GET", "/api/lithospore" | "/api/desks" | "/api/gis/desks") => Some((JSON, build_litho_desks_json(repo))),
        ("GET", "/api/gis/anchor" | "/api/gis/cloud") => Some((JSON, build_gis_anchor_json(repo))),
        ("GET", "/api/pi" | "/api/tube" | "/api/senses/globe") => Some((JSON, build_pi_senses_json(repo))),
        ("GET", "/api/mesh/crosstalk" | "/api/mesh/tasks") => Some((JSON, get_crosstalk_json(repo))),
        ("POST", "/api/mesh/crosstalk" | "/api/mesh/tasks") => Some((JSON, post_crosstalk_json(repo, body))),
        ("GET", "/api/bingocube/veil") => {
            let seed = qp("seed").unwrap_or_else(|| "msu".into());
            let x = qf("x", 0.40);
            let mode = qp("mode").unwrap_or_else(|| "fog".into());
            Some((JSON, build_veil_json(&seed, x, &mode)))
        }
        // path-style survives CF query strip: /api/bingocube/veil/<seed>/<x>/<mode>
        ("GET", p) if p.starts_with("/api/bingocube/veil/") => {
            let rest = p.trim_start_matches("/api/bingocube/veil/");
            let mut parts = rest.split('/').filter(|s| !s.is_empty());
            let seed = parts.next().unwrap_or("msu").to_string();
            let x = parts.next().and_then(|s| s.parse().ok()).unwrap_or(0.40);
            let mode = parts.next().unwrap_or("fog").to_string();
            Some((JSON, build_veil_json(&seed, x, &mode)))
        }
        ("POST", "/api/voice/converse") => Some((JSON, handle_voice_converse(body))),
        ("POST", "/api/gaia/chat" | "/api/gaia/session") => Some((
            JSON,
            if authed {
                crate::gaia_session::chat(repo, body)
            } else {
                crate::session_auth::deny_private("gaia-session")
            },
        )),
        ("GET", "/api/gaia/session") => Some((
            JSON,
            if authed {
                crate::gaia_session::get(repo, query)
            } else {
                crate::session_auth::deny_private("gaia-session")
            },
        )),
        ("GET", "/api/science/workspace" | "/science-workspace.json") => Some((JSON, crate::science_workspace::json(repo))),
        ("GET", "/api/manifest" | "/manifest.json") => Some((JSON, crate::agent_manifest::manifest(repo))),
        ("GET", "/api/capabilities" | "/capabilities.json") => Some((JSON, crate::agent_manifest::capabilities(repo))),
        ("GET", "/api/models" | "/models.json") => Some((JSON, crate::agent_manifest::models(repo))),
        ("GET", "/api/healthz") => Some((JSON, crate::healthz_ops::json(repo))),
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
        ("GET", "/api/neural/status" | "/api/biomeos/status" | "/api/neural" | "/api/biomeos"
            | "/api/neural/health" | "/api/biomeos/health" | "/api/neural/lifecycle" | "/api/biomeos/lifecycle"
            | "/api/neural/capabilities" | "/api/biomeos/capabilities" | "/api/neural/graphs" | "/api/biomeos/graphs"
            | "/api/neural/topology" | "/api/biomeos/topology") => {
            Some((JSON, crate::pi_neural_hud::rpc_get(repo, path)))
        }
        ("POST", "/api/neural/rpc" | "/api/biomeos/rpc" | "/api/neural/call" | "/api/biomeos/call") => {
            let method = str_field(body, "method").unwrap_or_else(|| "health".into());
            // Prefer explicit params blob; default empty object for Neural JSON-RPC.
            let params = str_field(body, "params_json").unwrap_or_else(|| "{}".into());
            let params = if params.trim_start().starts_with('{') || params.trim_start().starts_with('[') {
                params
            } else {
                "{}".into()
            };
            Some((JSON, call_neural(repo, &method, &params)))
        }
        ("GET", "/api/petaltongue/svg") => {
            let m = qp("mode").unwrap_or_else(|| "local".into());
            let (alive, caps, _) = probe_all_primals(repo);
            Some((SVG, render_vantage_svg(&m, alive, caps, 365, m == "out")))
        }
        ("GET", "/geo-beacons" | "/api/geo-beacons") => Some((JSON, format!("{{\"ok\":true,\"investigation_gis\":{},\"shadowcast\":{}}}", std::fs::read_to_string(repo.join("data/shadows/investigation-gis.json")).unwrap_or_else(|_| "{}".into()), std::fs::read_to_string(repo.join("data/shadows/shadowcast-reality.json")).unwrap_or_else(|_| "{}".into())))),
        ("GET", "/api/amoeba" | "/amoeba.json") => {
            let v = qp("vantage").unwrap_or_else(|| "local".into());
            Some((JSON, crate::senses_world::build_amoeba_json(repo, &v, path, ua)))
        }
        _ => crate::gate_thymus::dispatch(method, path, query, repo, body),
    }
}
