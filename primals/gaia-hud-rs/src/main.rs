//! gaia-hud — Sovereign Rust Primal Binary (<100 lines per file).
//! Powers 4-Seat Torus HUD, bingoCube Veil/Spotlight/Chromatic QR, petalTongue Voice+Chipmunk, Anderson-QS & Catch-Release.

mod anderson_3d_svg;
mod anderson_qs;
mod atomic_signal;
mod bingocube_veil;
mod chiasm;
mod ectoderm;
mod g65_rpc;
mod geodesic_atlas;
mod http_srv;
mod json_min;
mod neural_rpc;
mod petal_human_face;
mod petal_svg;
mod qr_chromatic_svg;
mod qr_matrix;
mod renvois_archive;
mod routes_api;
mod senses_world;
mod skunky_ingest;
mod sky_corona_svg;
mod static_fs;
mod vantage;
mod vine_gossip;
mod voice_petal;

use chiasm::ChiasmRoom;
use std::collections::HashMap;
use std::net::TcpListener;
use std::path::PathBuf;
use std::sync::{Arc, Mutex};
use std::thread;

fn parse_args() -> (String, u16, PathBuf) {
    let mut bind = String::from("0.0.0.0");
    let mut port: u16 = 8795;
    let mut repo = std::env::current_dir().unwrap_or_else(|_| PathBuf::from("."));
    let args: Vec<String> = std::env::args().skip(1).collect();
    let mut i = 0;
    while i < args.len() {
        match args[i].as_str() {
            "--port" if i + 1 < args.len() => {
                port = args[i + 1].parse().unwrap_or(port);
                i += 1;
            }
            "--bind" if i + 1 < args.len() => {
                bind = args[i + 1].clone();
                i += 1;
            }
            "--repo" if i + 1 < args.len() => {
                repo = PathBuf::from(&args[i + 1]);
                i += 1;
            }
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
    println!("gaia-hud v0.7.0 [24 <100L Rust Modules · Chromatic QR · Fog/Spotlight · Voice+Chipmunk] on http://{addr}");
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
