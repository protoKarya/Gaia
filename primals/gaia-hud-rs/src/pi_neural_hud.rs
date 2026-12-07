//! pi_neural_hud.rs — eaten runtime/_neural_hud.pi · Neural API + biomeOS INTO HUD (<100L)
use crate::neural_rpc::{call_neural, probe_all_primals};
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

fn now() -> u64 {
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0)
}

fn membrane_pids(repo: &Path) -> (usize, usize, String) {
    let Ok(rd) = std::fs::read_dir(repo.join("runtime/membrane")) else {
        return (0, 0, "[]".into());
    };
    let mut items = Vec::new();
    let mut alive = 0usize;
    for e in rd.flatten() {
        let name = e.file_name().to_string_lossy().to_string();
        if !name.ends_with("-gaia-pi.pid") {
            continue;
        }
        let primal = name.trim_end_matches("-gaia-pi.pid");
        let pid = std::fs::read_to_string(e.path())
            .ok()
            .and_then(|s| s.trim().parse::<u32>().ok())
            .unwrap_or(0);
        let up = pid > 0;
        if up {
            alive += 1;
        }
        items.push(format!(
            "{{\"primal\":\"{primal}\",\"pid\":{pid},\"alive\":{up}}}"
        ));
    }
    items.sort();
    let total = items.len();
    (alive, total, format!("[{}]", items.join(",")))
}

/// FULL NUCLEUS snapshot — health + lifecycle + caps + pids (eats _neural_hud.pi::status).
pub fn json(repo: &Path) -> String {
    let health = call_neural(repo, "health", "{}");
    let life = call_neural(repo, "lifecycle.status", "{}");
    let caps = call_neural(repo, "capabilities.list", "{}");
    let (pids_alive, pids_total, pids) = membrane_pids(repo);
    let (primals_alive, caps_n, _) = probe_all_primals(repo);
    let ok = health.contains("\"result\"") || primals_alive > 0;
    format!(
        "{{\"ok\":{ok},\"ts\":{},\"organ\":\"neural-hud\",\"legacy\":\"runtime/_neural_hud.pi\",\
\"redox\":\"gaia-hud-rs/pi_neural_hud.rs\",\"eaten\":true,\"engine\":\"neural-hud\",\"family_id\":\"gaia-pi\",\"node\":\"polaris\",\
\"neural\":{{\"host\":\"127.0.0.1\",\"port\":31415}},\"health\":{health},\"lifecycle\":{life},\"capabilities\":{caps},\
\"pids\":{pids},\"pids_alive\":{pids_alive},\"pids_total\":{pids_total},\"primals_alive\":{primals_alive},\
\"capabilities_count\":{caps_n},\"law\":\"FULL Neural API + biomeOS INTO the HUD · lub-DUB\",\"dogfood\":true}}",
        now()
    )
}

pub fn rpc_get(repo: &Path, path: &str) -> String {
    let p = path.split('?').next().unwrap_or(path).trim_end_matches('/');
    match p {
        "/api/neural" | "/api/neural/status" | "/api/biomeos" | "/api/biomeos/status" => json(repo),
        "/api/neural/health" | "/api/biomeos/health" => call_neural(repo, "health", "{}"),
        "/api/neural/lifecycle" | "/api/biomeos/lifecycle" => {
            call_neural(repo, "lifecycle.status", "{}")
        }
        "/api/neural/capabilities" | "/api/biomeos/capabilities" => {
            call_neural(repo, "capabilities.list", "{}")
        }
        "/api/neural/graphs" | "/api/biomeos/graphs" => call_neural(repo, "graph.list", "{}"),
        "/api/neural/topology" | "/api/biomeos/topology" => {
            call_neural(repo, "topology.rescan", "{}")
        }
        _ if p.starts_with("/api/neural/rpc/") || p.starts_with("/api/biomeos/rpc/") => {
            call_neural(repo, p.rsplit('/').next().unwrap_or("health"), "{}")
        }
        _ => format!("{{\"ok\":false,\"error\":\"unknown neural route: {p}\"}}"),
    }
}
