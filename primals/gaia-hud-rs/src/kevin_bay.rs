//! kevin_bay.rs — live press on thesis + kantheosis. bearDog + ZK hold. Never IPs. Never LAN. (<100L)

use crate::json_min::esc;
use crate::neural_rpc::rpc_uds;
use crate::rain_flow::snapshot;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

fn now_ms() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_millis() as u64) }

fn vault(host: &str, path: &str) -> &'static str {
    let h = host.to_ascii_lowercase();
    let p = path.to_ascii_lowercase();
    if h.contains("thesis") || p.contains("/thesis") { "thesis" }
    else if h.contains("kantheosis") || h.contains("knome") || p.contains("knowledge_numeric") || p.contains("kantheosis") { "kantheosis" }
    else if p.contains("philosophy") || p.contains("atlashugged") { "atlasHugged" }
    else if h.contains("spore") || p.contains("sporeprint") { "sporePrint" }
    else { "" }
}

fn beardog() -> bool {
    rpc_uds("/run/user/1000/biomeos/beardog.sock", "health.check", "{}", false).is_some()
        || rpc_uds("/run/gaia/beardog.sock", "health.check", "{}", false).is_some()
}

pub fn json(repo: &Path) -> String {
    let t = now_ms();
    let bd = beardog();
    let zk = std::fs::read_to_string(repo.join("data/zk-public/northgate-proof.json")).map(|s| s.len() > 8 && !s.contains("\"error\"")).unwrap_or(false);
    let mesh = std::fs::read_to_string(repo.join("data/zk-public/gate-mesh.json")).map(|s| s.contains("enrolled")).unwrap_or(false);
    let hold = bd || zk;
    let mut press = 0u32;
    let mut held = 0u32;
    let mut readers = 0u32;
    let mut rows = Vec::new();
    for d in snapshot().into_iter().rev() {
        if d.loc.eq_ignore_ascii_case("lan") { continue; }
        let v = vault(&d.host, &d.path);
        if v.is_empty() && d.kind == "human" { continue; }
        if v.is_empty() && rows.len() >= 8 { continue; }
        let probe = d.kind == "agent" || d.kind == "crawler" || (d.kind != "human" && !v.is_empty());
        let bay = if probe && !v.is_empty() { if hold { press += 1; held += 1; "held" } else { press += 1; "watching" } }
            else if !v.is_empty() { readers += 1; "reader" }
            else if probe { "surface" } else { continue; };
        rows.push(format!(
            "{{\"age_ms\":{},\"veil\":\"{}\",\"kind\":\"{}\",\"vault\":\"{}\",\"bay\":\"{bay}\",\"where\":\"{}\",\"why\":\"{}\"}}",
            t.saturating_sub(d.ts_ms), esc(&d.veil), d.kind, v, esc(&d.loc), esc(&d.path)
        ));
        if rows.len() >= 28 { break; }
    }
    format!(
        "{{\"ok\":true,\"organ\":\"bay\",\"law\":\"never IP · never LAN · ZK keeps the thesis\",\"beardog\":{bd},\"zk\":{zk},\"mesh\":{mesh},\"hold\":{hold},\"press\":{press},\"held\":{held},\"readers\":{readers},\
\"vaults\":[{{\"id\":\"thesis\",\"href\":\"https://thesis.primals.eco/\",\"what\":\"constrained evolution\"}},{{\"id\":\"kantheosis\",\"href\":\"https://kantheosis.primals.eco/\",\"what\":\"K-NOME theosis · knowledge numeric\"}},{{\"id\":\"atlasHugged\",\"href\":\"https://sporeprint.primals.eco/philosophy/\",\"what\":\"atlasHugged essays\"}},{{\"id\":\"sporePrint\",\"href\":\"https://sporeprint.primals.eco/\",\"what\":\"immortal library\"}}],\
\"flows\":[{}],\"story\":\"bearDog + mitoBeacon ZK hold the press at the membrane. thesis.primals.eco and kantheosis stay sealed. Readers walk. Probes stay in the bay.\"}}",
        rows.join(",")
    )
}
