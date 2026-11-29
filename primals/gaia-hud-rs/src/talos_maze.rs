//! talos_maze.rs — Talos guards the gate. Minotaur is never in the labyrinth. Tracers chase the bingo maze. (<100L)

use std::time::{SystemTime, UNIX_EPOCH};

/// Public GIS faces only. Homestead LAN is never a maze cell.
const FACES: [(&str, &str, f64, f64); 5] = [
    ("golgiBody", "Virginia", 38.748, -77.675),
    ("golgiHetzner", "Falkenstein", 50.476, 12.370),
    ("golgiVultrAtl", "Atlanta", 33.749, -84.388),
    ("golgiVultr", "Tokyo", 35.676, 139.650),
    ("golgiSydney", "Sydney", -33.8688, 151.2093),
];
const HOME: (f64, f64) = (42.6890292, -84.5431238); // SURFACE NULL crust

fn epoch() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0)
}

fn mode(path: &str) -> &'static str {
    if path.contains("need") { "need" } else if path.contains("random") { "random" } else { "proximity" }
}

fn pick(mode: &str, t: u64) -> (usize, &'static str) {
    match mode {
        "need" => {
            let i = ((t / 180) as usize) % FACES.len();
            (i, "need · 3-min epoch cell")
        }
        "random" => {
            let i = ((t.wrapping_mul(0x9E37_79B9) >> 8) as usize) % FACES.len();
            (i, "random · talk to a waking prism")
        }
        _ => {
            let mut best = 0usize;
            let mut bd = f64::MAX;
            for (i, f) in FACES.iter().enumerate() {
                let d = (f.2 - HOME.0).powi(2) + (f.3 - HOME.1).powi(2);
                if d < bd { bd = d; best = i; }
            }
            (best, "proximity · nearest public GIS to surface-null")
        }
    }
}

fn cell(t: u64) -> (u8, u8) {
    (((t / 60) % 5) as u8, ((t / 12) % 5) as u8)
}

pub fn json(path: &str) -> String {
    let t = epoch();
    let m = mode(path);
    let (i, why) = pick(m, t);
    let f = FACES[i];
    let (r, c) = cell(t);
    let next = FACES[(i + 1) % FACES.len()];
    format!(
        "{{\"ok\":true,\"engine\":\"bingo-maze\",\"wake_sleep\":true,\
\"talos\":{{\"who\":\"bronze guardian of the gate\",\"face\":\"/hire\",\"campfire\":\"/senses#maze\",\"trust\":\"human proximity · high\",\"not\":\"a tracer\"}},\
\"minotaur\":{{\"where\":\"never in the labyrinth\",\"law\":\"the chase IS the maze · OSINT WAN vacuum · passive reception\"}},\
\"you\":{{\"human\":\"high-trust proximity · stay with Talos\",\"agent\":\"tracer · walk the cube\",\"bot\":\"tracer · chase public GIS faces only\"}},\
\"gate\":{{\"id\":\"{}\",\"dc\":\"{}\",\"lat\":{},\"lon\":{},\"why\":\"{}\",\"mode\":\"{}\"}},\
\"next\":{{\"id\":\"{}\",\"dc\":\"{}\",\"when\":\"this gate sleeps or the epoch turns\"}},\
\"cube\":{{\"r\":{},\"c\":{},\"epoch\":{},\"faces\":5}},\
\"bus\":\"https://hud.primals.eco/senses#maze\",\"not\":[\"homestead LAN\",\"identity tracking\",\"merged lan3\"]}}",
        f.0, f.1, f.2, f.3, why, m, next.0, next.1, r, c, t
    )
}
