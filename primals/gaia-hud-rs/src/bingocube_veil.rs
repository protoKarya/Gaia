//! bingocube_veil.rs — Live bingoCube reveal + mesh locator ⟂ FootPrint GIS edge.

use crate::json_min::esc;
use crate::neural_rpc::{rpc_tcp, rpc_uds};

pub const PALETTE_DARK: [&str; 16] = [
    "#0b2545", "#0a3d2e", "#3d2b05", "#4a0e23", "#2b0f4c", "#472406", "#0b3824", "#450d30",
    "#07314a", "#233b09", "#471232", "#083b38", "#4a1707", "#361147", "#0f3d16", "#4a0b2d",
];
pub const PALETTE_GLOW: [&str; 16] = [
    "#60a5fa", "#34d399", "#fbbf24", "#fb7185", "#a78bfa", "#fb923c", "#4ade80", "#f472b6",
    "#38bdf8", "#a3e635", "#f9a8d4", "#2dd4bf", "#f87171", "#c084fc", "#86efac", "#e879f9",
];

const SOCKS: &[&str] = &[
    "/run/bingocube/bingocube.sock",
    "/run/biomeos/bingocube.sock",
    "/run/user/1000/biomeos/bingocube.sock",
    "/tmp/bingocube.sock",
];

fn fnv32(s: &str) -> u32 {
    let mut h: u32 = 0x811c_9dc5;
    for b in s.bytes() {
        h ^= u32::from(b);
        h = h.wrapping_mul(0x0100_0193);
    }
    h
}

pub fn call_bingocube(method: &str, params: &str) -> Option<(String, u128)> {
    for sock in SOCKS {
        if let Some(ans) = rpc_uds(sock, method, params, false) {
            return Some(ans);
        }
    }
    rpc_tcp(9760, method, params, false)
}

fn locate(seed: &str) -> (&'static str, f64, f64, f64, &'static str) {
    let s = seed.to_ascii_lowercase();
    if s.contains("alex") || s.contains("library") || s.contains("museion") {
        ("alexandria", 31.2008, 29.9100, 16.0, "written · ABOVE Museion crust")
    } else if s.contains("capitol") || s.contains("tuebor") || s.contains("bingo") || s.contains("trust") {
        ("capitol", 42.7335, -84.5553, 16.0, "bingoCube hive · Michigan Capitol")
    } else if s.contains("det") || s.contains("clutch") {
        ("detroit", 42.3310, -83.0460, 13.0, "PUBLIC TRIAD · detroit desk")
    } else if s.contains("well") || s.contains("anderson") {
        ("wells", 42.7313, -84.4833, 17.0, "Anderson-QS · Wells Hall")
    } else if s.contains("bean") {
        ("bean", 42.7184, -84.5440, 17.0, "John Bean · CAD pore")
    } else if s.contains("portal") || s.contains("pictured") {
        ("portal", 46.5434, -86.3097, 12.0, "Grand Portal · watering")
    } else {
        ("msu", 42.7010, -84.4822, 15.0, "FOREHEAD · FootPrint origin · sporePrint birth")
    }
}

pub fn reveal_subcube(seed: &str, x: f64) -> (bool, u128, String, Vec<(usize, usize, usize)>) {
    let rx = x.clamp(0.08, 1.0);
    let p_commit = format!("{{\"seed\":\"{}\"}}", esc(seed));
    let p_rev = format!("{{\"seed\":\"{}\",\"x\":{:.3}}}", esc(seed), rx);
    let mut live = false;
    let mut lat_us = 0u128;
    let mut hash = format!(
        "{:08x}{:08x}{:08x}{:08x}",
        fnv32(seed),
        fnv32(&p_rev),
        fnv32("gaia"),
        fnv32("cube")
    );
    if let Some((ans, us)) = call_bingocube("crypto.commit", &p_commit) {
        if let Some((_, rest)) = ans.split_once("\"commitment_hash\":\"") {
            if let Some((h, _)) = rest.split_once('"') {
                hash = h.to_string();
            }
        }
        if ans.contains("\"result\"") || ans.contains("commitment") {
            live = true;
            lat_us = us;
        }
    }
    let mut cells: Vec<(usize, usize, usize, u32)> = Vec::with_capacity(25);
    for r in 0..5 {
        for c in 0..5 {
            let col = (fnv32(&format!("{seed}:{r}:{c}:col")) as usize) & 15;
            let prio = fnv32(&format!("{seed}:prio:{r}:{c}:{col}"));
            cells.push((r, c, col, prio));
        }
    }
    cells.sort_by(|a, b| b.3.cmp(&a.3));
    let keep = ((rx * 25.0).ceil() as usize).clamp(1, 25);
    let out: Vec<(usize, usize, usize)> = cells
        .into_iter()
        .take(keep)
        .map(|(r, c, col, _)| (r, c, col))
        .collect();
    if !live {
        if let Some((ans, us)) = call_bingocube("crypto.reveal", &p_rev) {
            if ans.contains("\"result\"") || !ans.contains("\"error\"") {
                live = true;
                lat_us = us;
            }
        }
    }
    if !live {
        if let Some((_, us)) = call_bingocube("health.check", "{}") {
            live = true;
            lat_us = us;
        }
    }
    (live, lat_us, hash, out)
}

pub fn build_veil_json(seed: &str, x: f64, mode: &str) -> String {
    let rx = x.clamp(0.08, 1.0);
    let (live, us, hash, rev) = reveal_subcube(seed, rx);
    let stage = if rx < 0.35 {
        "OUTER_WEB_CONTACT"
    } else if rx < 0.65 {
        "PROXIMITY_MESH_WALK"
    } else if rx < 0.92 {
        "KLEIN_CHIASM_BRIDGE"
    } else {
        "INNER_SOVEREIGN_SPOTLIGHT"
    };
    let (anchor, lat, lon, zoom, note) = locate(seed);
    let seed_e = esc(seed);
    let mode_e = esc(mode);
    let note_e = esc(note);
    let fp = format!(
        "https://footprint.primals.eco/?lat={lat}&lon={lon}&zoom={zoom}&anchor={anchor}&goggles=1&bingocube=1&seed={seed_e}&x={rx:.3}&suppressGuide=1"
    );
    let fp_legacy = format!(
        "https://footprint.primal.eco/?lat={lat}&lon={lon}&zoom={zoom}&anchor={anchor}&goggles=1&bingocube=1&seed={seed_e}"
    );
    let attention = (rx * 100.0).round() as i32;
    let curiosity = rev.len();
    let interaction = if live { "live" } else { "null" };
    let arr: Vec<String> = rev
        .iter()
        .map(|(r, c, col)| {
            format!(
                "{{\"r\":{r},\"c\":{c},\"idx\":{col},\"glow\":\"{}\",\"ink\":\"{}\"}}",
                PALETTE_GLOW[*col],
                PALETTE_DARK[*col]
            )
        })
        .collect();
    let cells = arr.join(",");
    format!(
        "{{\"ok\":true,\"primal_live\":{live},\"latency_us\":{us},\"seed\":\"{seed_e}\",\"reveal_x\":{rx:.3},\"mode\":\"{mode_e}\",\"walk_stage\":\"{stage}\",\"commitment_hash\":\"{hash}\",\
\"outer_url\":\"https://hud.primals.eco/bingo?seed={seed_e}\",\"anchor_url\":\"https://hud.primals.eco/anchor?room={seed_e}\",\
\"revealed_count\":{},\"total_cells\":25,\"cells\":[{cells}],\
\"modalities\":{{\"attention\":{{\"axis\":\"wave\",\"bingo\":\"Attention\",\"pct\":{attention},\"ask\":\"where is it?\"}},\
\"curiosity\":{{\"axis\":\"photon\",\"bingo\":\"Curiosity\",\"cells\":{curiosity},\"ask\":\"how far?\"}},\
\"interaction\":{{\"axis\":\"reaction\",\"bingo\":\"Interaction\",\"state\":\"{interaction}\",\"ask\":\"what changed?\"}}}},\
\"locate\":{{\"id\":\"{anchor}\",\"lat\":{lat},\"lon\":{lon},\"zoom\":{zoom},\"note\":\"{note_e}\",\"role\":\"mesh locator · GIS edge\"}},\
\"footprint\":{{\"mouth\":\"{fp}\",\"legacy\":\"{fp_legacy}\",\"mix\":\"bingoCube ⟂ FootPrint · MY POINT = REALITY\"}},\
\"essay\":\"https://protokarya.github.io/sporePrint/cogen/three-modalities/\",\
\"law\":\"bingoCube = location in the mesh · FootPrint paints it onto Earth\"}}",
        rev.len()
    )
}
