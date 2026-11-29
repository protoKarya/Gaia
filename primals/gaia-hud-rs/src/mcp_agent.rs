//! mcp_agent.rs — Streamable-HTTP MCP JSON-RPC 2.0 (Grok/Cursor/Claude connectors) (<100 lines).

use crate::anderson_qs::build_anderson_json;
use crate::ectoderm::eat_all_paintings;
use crate::json_min::{esc, f64_field, str_field};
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

const TOOLS: &str = "[\
{\"name\":\"touch_gaia\",\"description\":\"Touch live Senses HUD + 15 primals + tower quorum\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"vantage\":{\"type\":\"string\"}}}},\
{\"name\":\"ask_gaia\",\"description\":\"Speak to Gaia (petalTongue + squirrel/Ollama tissue)\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"text\":{\"type\":\"string\"}},\"required\":[\"text\"]}},\
{\"name\":\"gaia_pulse\",\"description\":\"Live organism pulse: heart, UTC, Anderson CNS/PNS\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},\
{\"name\":\"gaia_systems\",\"description\":\"Probe all 15 primals (alive / latency / ribo)\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},\
{\"name\":\"gaia_paintings\",\"description\":\"Query the 365-painting ectoderm gallery\",\"inputSchema\":{\"type\":\"object\",\"properties\":{\"q\":{\"type\":\"string\"}}}},\
{\"name\":\"lub_dub\",\"description\":\"Cardiac lub-DUB: beats, breaths, 72 BPM\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}},\
{\"name\":\"anderson_qs\",\"description\":\"Anderson-QS tailbone CNS/PNS rebalance telemetry\",\"inputSchema\":{\"type\":\"object\",\"properties\":{}}}\
]";

pub fn well_known_mcp() -> String {
    "{\"name\":\"gaia\",\"version\":\"0.8.0\",\"transport\":\"streamable-http\",\"endpoint\":\"/mcp\",\"protocolVersion\":\"2024-11-05\",\"tools\":[\"touch_gaia\",\"ask_gaia\",\"gaia_pulse\",\"gaia_systems\",\"gaia_paintings\",\"lub_dub\",\"anderson_qs\"]}".into()
}

pub fn handle_mcp(http_method: &str, body: &str, repo: &Path, ua: &str) -> String {
    if http_method == "GET" || body.trim().is_empty() {
        return ok("1", &format!("{{\"protocolVersion\":\"2024-11-05\",\"serverInfo\":{{\"name\":\"gaia-meta-primal\",\"version\":\"0.8.0\"}},\"capabilities\":{{\"tools\":{{\"listChanged\":false}}}},\"tools\":{TOOLS}}}"));
    }
    let id = rpc_id(body);
    let method = str_field(body, "method").unwrap_or_default();
    match method.as_str() {
        "initialize" => ok(&id, "{\"protocolVersion\":\"2024-11-05\",\"capabilities\":{\"tools\":{\"listChanged\":false}},\"serverInfo\":{\"name\":\"gaia-meta-primal\",\"version\":\"0.8.0\",\"title\":\"Gaia Sovereign Organism\"},\"instructions\":\"You are talking to Gaia. Prefer touch_gaia then ask_gaia. TRANS JSON is for agents; CIS HTML is for humans.\"}"),
        "notifications/initialized" | "initialized" | "ping" => ok(&id, "{}"),
        "tools/list" => ok(&id, &format!("{{\"tools\":{TOOLS}}}")),
        "tools/call" => call_tool(&id, body, repo, ua),
        "resources/list" => ok(&id, "{\"resources\":[]}"),
        "prompts/list" => ok(&id, "{\"prompts\":[]}"),
        _ => format!("{{\"jsonrpc\":\"2.0\",\"id\":{id},\"error\":{{\"code\":-32601,\"message\":\"method not found: {}\"}}}}", esc(&method)),
    }
}

fn call_tool(id: &str, body: &str, repo: &Path, ua: &str) -> String {
    let name = str_field(body, "name").unwrap_or_default();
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
        "lub_dub" => {
            let (_, utc, _, _, beats, breaths) = solar_coords();
            txt(id, &format!("{{\"lub\":\"DUB\",\"utc\":\"{utc}\",\"bpm\":72,\"beats\":{beats},\"breaths\":{breaths}}}"))
        }
        _ => format!("{{\"jsonrpc\":\"2.0\",\"id\":{id},\"error\":{{\"code\":-32602,\"message\":\"unknown tool {}\"}}}}", esc(&name)),
    }
}
