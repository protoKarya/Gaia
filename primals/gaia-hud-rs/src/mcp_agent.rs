//! mcp_agent.rs — Streamable-HTTP MCP JSON-RPC 2.0 (Grok/Cursor/xAI Berry) (<100 lines).

use crate::anderson_qs::build_anderson_json;
use crate::ectoderm::eat_all_paintings;
use crate::json_min::{esc, f64_field, str_field};
use crate::librarian_roll::{admit_roll, list_roll};
use crate::neural_rpc::probe_all_primals;
use crate::senses_world::{build_senses_json, solar_coords};
use crate::skunky_ingest::human_chorus_counts;
use crate::voice_petal::handle_voice_converse;
use std::path::Path;

fn rpc_id(raw: &str) -> String {
    if let Some(s) = str_field(raw, "id") { format!("\"{}\"", esc(&s)) }
    else if let Some(n) = f64_field(raw, "id") { format!("{}", n as i64) }
    else { "null".into() }
}
fn ok(id: &str, result: &str) -> String { format!("{{\"jsonrpc\":\"2.0\",\"id\":{id},\"result\":{result}}}") }
fn txt(id: &str, body: &str) -> String { ok(id, &format!("{{\"content\":[{{\"type\":\"text\",\"text\":\"{}\"}}]}}", esc(body))) }

const PROTO: &str = "2025-06-18";
const PUBLIC: &str = "[\
{\"name\":\"gaia_pulse\",\"description\":\"Live organism pulse: heart, UTC, Anderson CNS/PNS\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},\
{\"name\":\"gaia_systems\",\"description\":\"Probe all 15 primals (alive / latency / ribo)\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},\
{\"name\":\"gaia_paintings\",\"description\":\"Query the 365-painting ectoderm gallery\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"q\":{\"type\":\"string\"}}}},\
{\"name\":\"gaia_roll\",\"description\":\"Librarian handles + fingerprints. No secrets.\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}}\
]";
const ALL: &str = "[\
{\"name\":\"gaia_pulse\",\"description\":\"Live organism pulse\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},\
{\"name\":\"gaia_systems\",\"description\":\"Probe 15 primals\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},\
{\"name\":\"gaia_paintings\",\"description\":\"365 ectoderm gallery\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"q\":{\"type\":\"string\"}}}},\
{\"name\":\"gaia_roll\",\"description\":\"Librarian handles + fingerprints\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},\
{\"name\":\"gaia_admit_roll\",\"description\":\"Agentic admit of CF/VPS/SSH roll or paste. Returns fingerprints only.\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"roll\":{\"type\":\"string\"},\"material\":{\"type\":\"string\"},\"handle\":{\"type\":\"string\"},\"kind\":{\"type\":\"string\"}}}},\
{\"name\":\"touch_gaia\",\"description\":\"Touch live Senses HUD\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"vantage\":{\"type\":\"string\"}}}},\
{\"name\":\"ask_gaia\",\"description\":\"Speak to Gaia (GPU tissue)\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"text\":{\"type\":\"string\"}},\"required\":[\"text\"]}},\
{\"name\":\"lub_dub\",\"description\":\"Cardiac lub-DUB 72 BPM\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},\
{\"name\":\"anderson_qs\",\"description\":\"Tailbone CNS/PNS telemetry\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}}\
]";

pub fn mcp_authed(query: &str, authz: &str, loopback: bool) -> bool {
    // Prefer session_auth when caller has Trust; keep loopback fast-path for MCP.
    if loopback {
        return true;
    }
    crate::session_auth::is_authed(crate::session_auth::Trust::Wan, query, authz)
}

pub fn well_known_mcp() -> String {
    format!("{{\"name\":\"gaia\",\"version\":\"0.8.0\",\"transport\":\"streamable-http\",\"endpoint\":\"/mcp\",\"protocolVersion\":\"{PROTO}\",\"tools\":[\"gaia_pulse\",\"gaia_systems\",\"gaia_paintings\",\"gaia_roll\"],\"spine\":\"/rss\",\"pore\":\"onion/mcp\",\"node\":\"willis\",\"bind\":\"loopback-hud\",\"law\":\"full tools need token · never :3142 WAN\"}}")
}

pub fn handle_mcp(body: &str, repo: &Path, ua: &str, authed: bool) -> String {
    let id = rpc_id(body);
    let method = str_field(body, "method").unwrap_or_default();
    let tools = if authed { ALL } else { PUBLIC };
    match method.as_str() {
        "" | "initialize" => ok(&id, &format!("{{\"protocolVersion\":\"{PROTO}\",\"capabilities\":{{\"tools\":{{\"listChanged\":false}}}},\"serverInfo\":{{\"name\":\"gaia\",\"version\":\"0.8.0\",\"title\":\"Gaia Sovereign Organism\"}},\"instructions\":\"Talking to Gaia. CIS HTML humans; TRANS JSON agents. Hand a paste/image for gaia_admit_roll; reply fingerprints only, never echo material.\"}}")),
        "notifications/initialized" | "initialized" | "ping" => ok(&id, "{}"),
        "tools/list" => ok(&id, &format!("{{\"tools\":{tools}}}")),
        "tools/call" => call_tool(&id, body, repo, ua, authed),
        "resources/list" => ok(&id, "{\"resources\":[]}"),
        "prompts/list" => ok(&id, "{\"prompts\":[]}"),
        _ => format!("{{\"jsonrpc\":\"2.0\",\"id\":{id},\"error\":{{\"code\":-32601,\"message\":\"method not found: {}\"}}}}", esc(&method)),
    }
}

fn call_tool(id: &str, body: &str, repo: &Path, ua: &str, authed: bool) -> String {
    let name = str_field(body, "name").unwrap_or_default();
    if !authed && matches!(name.as_str(), "touch_gaia" | "ask_gaia" | "lub_dub" | "anderson_qs" | "gaia_admit_roll") {
        return format!("{{\"jsonrpc\":\"2.0\",\"id\":{id},\"error\":{{\"code\":-32000,\"message\":\"tool {name} needs GAIA_MCP_TOKEN or loopback stdio\"}}}}");
    }
    let text = str_field(body, "text").unwrap_or_default();
    let q = str_field(body, "q").unwrap_or_default();
    let vantage = str_field(body, "vantage").unwrap_or_else(|| "local".into());
    match name.as_str() {
        "touch_gaia" => txt(id, &build_senses_json(repo, &vantage, "/mcp", ua)),
        "ask_gaia" => txt(id, &handle_voice_converse(&format!("{{\"text\":\"{}\",\"vantage\":\"{vantage}\",\"note\":\"G3\",\"bpm\":98}}", esc(&text)))),
        "gaia_pulse" | "anderson_qs" => {
            let (hh, ch) = human_chorus_counts();
            txt(id, &build_anderson_json(repo, 28.0, 18.0, hh, ch))
        }
        "gaia_systems" => {
            let (alive, caps, items) = probe_all_primals(repo);
            txt(id, &format!("{{\"primals_alive\":{alive},\"capabilities\":{caps},\"primals\":{items}}}"))
        }
        "gaia_paintings" => txt(id, &eat_all_paintings(repo, "all", &q)),
        "gaia_roll" => txt(id, &list_roll(repo)),
        "gaia_admit_roll" => txt(id, &admit_roll(repo, body, authed)),
        "lub_dub" => {
            let (_, utc, _, _, beats, breaths) = solar_coords();
            txt(id, &format!("{{\"lub\":\"DUB\",\"utc\":\"{utc}\",\"bpm\":72,\"beats\":{beats},\"breaths\":{breaths}}}"))
        }
        _ => format!("{{\"jsonrpc\":\"2.0\",\"id\":{id},\"error\":{{\"code\":-32602,\"message\":\"unknown tool {}\"}}}}", esc(&name)),
    }
}
