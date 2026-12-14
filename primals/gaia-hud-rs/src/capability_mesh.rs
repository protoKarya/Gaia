//! capability_mesh.rs — live compose of LAN capability advertisements.
//! Index cache: data/local-ai/mesh-gates-index.json (from probe/advertise). Live TCP = truth.
use crate::json_min::{esc, str_field};
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::Path;
use std::time::{Duration, SystemTime, UNIX_EPOCH};

const TTL_SECS: u64 = 300;

fn now() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0)
}

fn tcp_ok(host: &str, port: u16, path: &str, ms: u64) -> bool {
    let addr = match format!("{host}:{port}").parse() {
        Ok(a) => a,
        Err(_) => return false,
    };
    let mut s = match TcpStream::connect_timeout(&addr, Duration::from_millis(ms)) {
        Ok(s) => s,
        Err(_) => return false,
    };
    let _ = s.set_read_timeout(Some(Duration::from_millis(ms + 200)));
    let req = format!("GET {path} HTTP/1.0\r\nHost: {host}:{port}\r\nConnection: close\r\n\r\n");
    if s.write_all(req.as_bytes()).is_err() {
        return false;
    }
    let mut buf = Vec::new();
    let _ = s.take(4096).read_to_end(&mut buf);
    let raw = String::from_utf8_lossy(&buf);
    raw.contains(" 200 ") || raw.contains(" 200\r")
}

fn parse_index(raw: &str) -> Vec<(String, String, String)> {
    let mut out = Vec::new();
    let mut rest = raw;
    while let Some(i) = rest.find("\"id\"") {
        rest = &rest[i..];
        let id = str_field(rest, "id").unwrap_or_default();
        let layer = str_field(rest, "layer").unwrap_or_else(|| "advertised".into());
        let live_ip = str_field(rest, "live_ip").unwrap_or_default();
        if !id.is_empty() && !id.contains('.') {
            // skip capability ids like inference.ollama
            out.push((id, layer, live_ip));
        }
        if out.len() > 32 {
            break;
        }
        rest = &rest[4..];
    }
    out
}

fn probe_gate(id: &str, ip: &str) -> (&'static str, Vec<&'static str>) {
    let mut caps = Vec::new();
    let mut any = false;
    match id {
        "polaris_desk" | "northGate" => {
            if tcp_ok("127.0.0.1", 11434, "/api/tags", 600) {
                any = true;
                caps.push("inference.ollama");
            }
            if tcp_ok("127.0.0.1", 11435, "/api/tags", 400) {
                any = true;
                caps.push("inference.fleet");
            }
            if tcp_ok("127.0.0.1", 7780, "/v1/models", 400) {
                any = true;
                caps.push("inference.atomic");
            }
            if tcp_ok("127.0.0.1", 6333, "/readyz", 400) {
                any = true;
                caps.push("storage.qdrant");
            }
            if tcp_ok("127.0.0.1", 8188, "/system_stats", 400) {
                any = true;
                caps.push("creative.comfy");
            }
            if tcp_ok("127.0.0.1", 8095, "/api/local-ai", 400) {
                any = true;
                caps.push("hud.loopback");
            }
        }
        "eastGate" => {
            let host = if ip.is_empty() { "192.168.4.248" } else { ip };
            if tcp_ok(host, 11436, "/api/tags", 800) {
                any = true;
                caps.push("inference.ollama");
            }
            if tcp_ok(host, 8443, "/pulse", 800) {
                any = true;
                caps.push("gate.pulse");
            }
            if tcp_ok(host, 3000, "/api/v1/version", 800) {
                any = true;
                caps.push("coding.forgejo");
            }
        }
        "biomeGate" => {
            let host = if ip.is_empty() { "192.168.4.114" } else { ip };
            if tcp_ok(host, 11434, "/api/tags", 800) {
                any = true;
                caps.push("inference.ollama");
                caps.push("compute.hpc");
            }
            if tcp_ok(host, 8097, "/", 800) {
                any = true;
                caps.push("compute.hpc.plate");
            }
        }
        "sporeGate" => {
            let host = if ip.is_empty() { "192.168.4.3" } else { ip };
            if tcp_ok(host, 11434, "/api/tags", 500) {
                any = true;
                caps.push("inference.ollama");
            } else if !ip.is_empty() {
                // reachable ICMP-only seats stay advertised, not validated
                return ("advertised", caps);
            }
        }
        "willis" => {
            caps.push("wan.origin");
            return ("validated", caps); // public origin validated separately; no LAN claim
        }
        "demoGate" => return ("unavailable", caps),
        _ => {
            if !ip.is_empty() && tcp_ok(ip, 11434, "/api/tags", 400) {
                any = true;
                caps.push("inference.ollama");
            }
        }
    }
    (if any { "validated" } else { "unavailable" }, caps)
}

pub fn place(repo: &Path, body: &str) -> String {
    let workload = str_field(body, "workload").unwrap_or_else(|| "general_conversation".into());
    let mesh = json(repo);
    let want = match workload.as_str() {
        "coding" | "rust_development" => "coding.forgejo",
        "embeddings" | "rag" => "storage.qdrant",
        "creative" | "t2i" => "creative.comfy",
        "hpc" => "compute.hpc",
        "bioinformatics" | "wetSpring" | "diversity" | "16s" => "inference.ollama",
        "uncertainty" | "groundSpring" => "inference.ollama",
        _ => "inference.ollama",
    };
    // Prefer chair for interactive/literature; then biome HPC; then east — never permanent bind
    let order = match want {
        "coding.forgejo" => ["eastGate", "polaris_desk", "biomeGate"],
        "compute.hpc" => ["biomeGate", "polaris_desk", "eastGate"],
        "creative.comfy" | "storage.qdrant" => ["polaris_desk", "eastGate", "biomeGate"],
        _ => ["polaris_desk", "biomeGate", "eastGate"],
    };
    let mut gate = "";
    let mut chosen = "capability_unavailable";
    for g in order {
        if let Some(idx) = mesh.find(&format!("\"id\":\"{g}\"")) {
            let end = (idx + 900).min(mesh.len());
            let slice = &mesh[idx..end];
            if slice.contains("\"live_layer\":\"validated\"") && slice.contains(want) {
                gate = g;
                chosen = want;
                break;
            }
        }
    }
    if gate.is_empty() {
        for g in ["polaris_desk", "biomeGate", "eastGate"] {
            if let Some(idx) = mesh.find(&format!("\"id\":\"{g}\"")) {
                let end = (idx + 700).min(mesh.len());
                let slice = &mesh[idx..end];
                if slice.contains("\"live_layer\":\"validated\"") && slice.contains("inference.ollama") {
                    gate = g;
                    chosen = "inference.ollama";
                    break;
                }
            }
        }
    }
    format!(
        "{{\"ok\":{},\"organ\":\"capability-place\",\"workload\":\"{}\",\"capability\":\"{}\",\"provider_gate\":\"{}\",\"law\":\"discover·compose·no permanent bind·no silent cloud\",\"authorize\":\"human\",\"execute\":\"not_implied_by_discovery\"}}",
        !gate.is_empty(),
        esc(&workload),
        esc(chosen),
        esc(gate)
    )
}

pub fn json(repo: &Path) -> String {
    let index_path = repo.join("data/local-ai/mesh-gates-index.json");
    let surface = repo.join("data/local-ai/capability-surface.json");
    let raw = std::fs::read_to_string(&index_path)
        .or_else(|_| std::fs::read_to_string(&surface))
        .unwrap_or_default();
    let ts = str_field(&raw, "ts").unwrap_or_default();
    let gates = parse_index(&raw);
    let mut parts = Vec::new();
    let mut by_cap: Vec<(String, Vec<String>)> = Vec::new();
    for (id, adv_layer, ip) in &gates {
        let (live, caps) = probe_gate(id, ip);
        for c in &caps {
            if let Some((_, gs)) = by_cap.iter_mut().find(|(k, _)| k == c) {
                if !gs.iter().any(|x| x == id) {
                    gs.push(id.clone());
                }
            } else {
                by_cap.push(((*c).to_string(), vec![id.clone()]));
            }
        }
        let caps_json = caps.iter().map(|c| format!("\"{c}\"")).collect::<Vec<_>>().join(",");
        parts.push(format!(
            "{{\"id\":\"{}\",\"advertised_layer\":\"{}\",\"live_layer\":\"{}\",\"live_ip_present\":{},\"capabilities\":[{caps_json}],\"freshness\":\"live_tcp\",\"claim\":\"advertisement_not_execution_proof\"}}",
            esc(id),
            esc(adv_layer),
            live,
            if ip.is_empty() { "false" } else { "true" }
        ));
    }
    let caps_idx = by_cap
        .iter()
        .map(|(c, gs)| {
            format!(
                "{{\"capability\":\"{}\",\"providers\":[{}]}}",
                esc(c),
                gs.iter().map(|g| format!("\"{}\"", esc(g))).collect::<Vec<_>>().join(",")
            )
        })
        .collect::<Vec<_>>()
        .join(",");
    format!(
        "{{\"ok\":true,\"organ\":\"mesh-capabilities\",\"law\":\"advertise≠proof · index=cache · live=discovery · no hardcoded permanent roles\",\
\"ttl_secs\":{TTL_SECS},\"snapshot_ts\":\"{}\",\"now\":{},\"gates\":[{}],\"by_capability\":[{caps_idx}],\
\"consumers\":[\"hud\",\"gaia\",\"toadStool\"],\
\"water\":{{\"live\":\"/api/mesh-capabilities\",\"place\":\"POST /api/capability-place\",\"surface\":\"/api/capability-surface\",\"local_ai\":\"/api/local-ai\",\"public\":\"/api/commercial-capabilities\"}}}}",
        esc(&ts),
        now(),
        parts.join(",")
    )
}

pub fn public_projection(repo: &Path) -> String {
    let stamped = repo.join("data/gut/commercial-capability-projection.json");
    if let Ok(s) = std::fs::read_to_string(&stamped) {
        if s.contains("\"ok\"") {
            return s;
        }
    }
    let mesh = json(repo);
    let has = |c: &str| mesh.contains(c);
    format!(
        "{{\"ok\":true,\"organ\":\"commercial-capability-projection\",\"law\":\"public claim from validated portfolio · discovery≠authorization · no LAN endpoints\",\
\"services\":[\
{{\"id\":\"scientific_ai_evaluation\",\"available\":{}}},\
{{\"id\":\"research_literature_intelligence\",\"available\":{}}},\
{{\"id\":\"bioinformatics\",\"available\":true}},\
{{\"id\":\"analytical_chemistry_processing\",\"available\":true}},\
{{\"id\":\"gpu_accelerated_computation\",\"available\":{}}},\
{{\"id\":\"scientific_software_development\",\"available\":{}}},\
{{\"id\":\"private_ai_deployment\",\"available\":{}}},\
{{\"id\":\"creative_generation\",\"available\":{}}}\
],\"authorize\":\"human\",\"execute_requires\":\"contract_workspace\",\"private_infrastructure_exposed\":false}}",
        has("inference.ollama"),
        has("inference.ollama"),
        has("inference.ollama"),
        has("coding.forgejo") || has("inference.ollama"),
        has("hud.loopback") || has("inference.ollama"),
        has("creative.comfy"),
    )
}
