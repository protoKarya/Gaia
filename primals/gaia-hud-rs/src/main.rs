//! gaia-hud v0.8.0 — Sovereign Meta-Primal Living Code Engine (<100 lines per file).
//! Synthesizes 100% of HTML, Zola (sporePrint), and Hugo/WateringHole live via petalTongue — 0 static HTML files!

mod anderson_3d_svg;
mod anderson_qs;
mod atomic_signal;
mod bingocube_veil;
mod chiasm;
mod clutch_graph;
mod eat_network;
mod ectoderm;
mod g65_rpc;
mod gate_thymus;
mod gut_sphincter;
mod geodesic_atlas;
mod gis_gps_anchor; mod gis_ext;
mod gpu_thermal; mod hubble_nadir;
mod http_srv;
mod hypothesis_lab;
mod json_min; mod librarian_roll; mod book_dewey; mod museum_hall; mod history_atlas;
mod living_organs; mod host_faces;
mod living_shells;
mod litho_desks;
mod md_living;
mod mcp_agent;
mod mesh_crosstalk;
mod neural_rpc;
mod neutrino;
mod noaa_reality;
mod protist_mesh;
mod org_bone;
mod pony; mod mail_prism; mod reedit; mod nest_unify; mod desk_book;
mod petal_human_face;
mod pi_senses;
mod pi_ports;
mod pi_pulse;
mod pi_body;
mod pi_routes;
mod organ_data;
mod pi_sun;
mod pi_temporal;
mod pi_veil;
mod pi_anderson;
mod gate_get;
mod neutrino_smtp;
mod pi_compiler;
mod pi_cortex;
mod local_ai;
mod capability_mesh;
mod hud_version;
mod spring_capabilities;
mod lithium;
mod lithium_thesis;
mod lithium_pages;
mod gaia_session;
mod session_auth;
mod agent_manifest;
mod healthz_ops;
mod science_workspace;
mod local_forge;
mod ollama_fleet;
mod pi_neural_hud;
mod pi_webpi;
mod redox_hunt;
mod petal_svg;
mod petaltongue_live;
mod py_fossils;
mod qr_chromatic_svg;
mod qr_matrix;
mod campfire_travel;
mod mirror_message;
mod rain_flow;
mod renvois_archive;
mod routes_api;
mod senses_world;
mod skunky_ingest;
mod sky_corona_svg;
mod spectrum_guidestone;
mod talos_maze;
mod static_fs;
mod vantage;
mod vine_gossip;
mod numinous_play;
mod watering_hole;
mod seo_protocol; mod shadow_cast; mod mouth_pair; mod llms_door;
mod webb_walk; mod self_walk; mod voice_petal; mod zola_hugo_live; mod corpus_paint; mod tube_feet; mod stack_bench; mod lab_shells; mod kevin_hpc; mod kevin_bay; mod kevin_bill; mod detroit_bill; mod gaia_university; mod willis_circle; mod experiment_lab; mod desk_instruments;

use chiasm::ChiasmRoom;
use std::collections::HashMap;
use std::net::TcpListener;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use std::thread;

fn parse_args() -> (String, u16, PathBuf) {
    let mut bind = String::from("0.0.0.0");
    let mut port: u16 = 8095;
    let mut repo = std::env::current_dir().unwrap_or_else(|_| PathBuf::from("."));
    let args: Vec<String> = std::env::args().skip(1).collect();
    let mut i = 0;
    while i < args.len() {
        match args[i].as_str() {
            "--port" if i + 1 < args.len() => { port = args[i + 1].parse().unwrap_or(port); i += 1; }
            "--bind" if i + 1 < args.len() => { bind = args[i + 1].clone(); i += 1; }
            "--repo" if i + 1 < args.len() => { repo = PathBuf::from(&args[i + 1]); i += 1; }
            _ => {}
        }
        i += 1;
    }
    (bind, port, repo)
}

fn main() {
    let (bind, port, repo) = parse_args();
    let addr = format!("{bind}:{port}");
    let listener = TcpListener::bind(&addr).unwrap_or_else(|e| {
        eprintln!("gaia-hud bind {addr} failed: {e}");
        std::process::exit(1);
    });
    println!("gaia-hud v0.8.0 [33 <100L Rust Modules · 0 Static HTML · Live petalTongue + Zola + Hugo] on http://{addr}");
    gpu_thermal::spawn_watch();
    let repo = Arc::new(repo);
    let rooms: Arc<Mutex<HashMap<String, ChiasmRoom>>> = Arc::new(Mutex::new(HashMap::new()));
    for incoming in listener.incoming().flatten() {
        let r_repo = Arc::clone(&repo);
        let r_rooms = Arc::clone(&rooms);
        thread::spawn(move || {
            http_srv::handle_client(incoming, r_repo, r_rooms);
        });
    }
}
