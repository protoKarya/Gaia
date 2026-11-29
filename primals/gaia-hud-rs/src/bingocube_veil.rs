//! bingocube_veil.rs — Live bingoCube v0.5.0 Progressive Reveal, Fog-of-War & Spotlight Engine (<100 lines).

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

fn fnv32(s: &str) -> u32 {
    let mut h: u32 = 0x811c_9dc5;
    for b in s.bytes() {
        h ^= u32::from(b);
        h = h.wrapping_mul(0x0100_0193);
    }
    h
}

pub fn call_bingocube(method: &str, params: &str) -> Option<(String, u128)> {
    rpc_uds("/run/user/1000/biomeos/bingocube.sock", method, params, false)
        .or_else(|| rpc_tcp(9760, method, params, false))
}

pub fn reveal_subcube(seed: &str, x: f64) -> (bool, u128, String, Vec<(usize, usize, usize)>) {
    let rx = x.clamp(0.08, 1.0);
    let p_commit = format!("{{\"seed\":\"{}\"}}", esc(seed));
    let p_rev = format!("{{\"seed\":\"{}\",\"x\":{:.3}}}", esc(seed), rx);
    let mut live = false;
    let mut lat = 0u128;
    let mut hash = format!("{:08x}{:08x}{:08x}{:08x}", fnv32(seed), fnv32(&p_rev), fnv32("gaia"), fnv32("cube"));
    if let Some((ans, us)) = call_bingocube("crypto.commit", &p_commit) {
        if let Some((_, rest)) = ans.split_once("\"commitment_hash\":\"") {
            if let Some((h, _)) = rest.split_once('"') {
                hash = h.to_string();
                live = true;
                lat = us;
            }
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
    let out: Vec<(usize, usize, usize)> = cells.into_iter().take(keep).map(|(r, c, col, _)| (r, c, col)).collect();
    if !live {
        if let Some((_, us)) = call_bingocube("crypto.reveal", &p_rev) {
            live = true;
            lat = us;
        }
    }
    (live, lat, hash, out)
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
    let arr: Vec<String> = rev
        .iter()
        .map(|(r, c, col)| format!("{{\"r\":{r},\"c\":{c},\"idx\":{col},\"glow\":\"{}\",\"ink\":\"{}\"}}", PALETTE_GLOW[*col], PALETTE_DARK[*col]))
        .collect();
    format!(
        "{{\"ok\":true,\"primal_live\":{},\"latency_us\":{},\"seed\":\"{}\",\"reveal_x\":{:.3},\"mode\":\"{}\",\"walk_stage\":\"{}\",\"commitment_hash\":\"{}\",\"outer_url\":\"https://hud.primals.eco/anchor?room={}\",\"revealed_count\":{},\"total_cells\":25,\"cells\":[{}]}}",
        live, us, esc(seed), rx, esc(mode), stage, hash, esc(seed), rev.len(), arr.join(",")
    )
}
