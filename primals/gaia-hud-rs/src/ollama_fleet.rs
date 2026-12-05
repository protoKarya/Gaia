//! ollama_fleet.rs — eaten ollama-fleet-proxy.py · live gate probe · Cursor :11435 map (<100L)
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::Path;
use std::time::Duration;

const GATES: &[(&str, &str, u16, &str, u8)] = &[
    // eastGate metal is .248 (SSH host eastgate); Ollama listens :11436 there
    ("eastGate", "192.168.4.248", 11436, "RTX 4070", 1),
    ("eastGateLoop", "127.0.0.1", 11436, "RTX 4070-tunnel", 1),
    ("northGate", "192.168.4.147", 11434, "RTX 5090", 2),
    ("ironGate", "192.168.4.237", 11434, "RTX 5070", 3),
    ("southGate", "192.168.4.148", 11434, "RTX 4060", 4),
    ("graftGate", "192.168.4.107", 11434, "M4", 5),
    ("polarisLocal", "127.0.0.1", 11434, "local-ollama", 0),
];

fn tags(host: &str, port: u16) -> Option<String> {
    let mut s = TcpStream::connect_timeout(
        &format!("{host}:{port}").parse().ok()?,
        Duration::from_millis(700),
    )
    .ok()?;
    s.set_read_timeout(Some(Duration::from_millis(900))).ok()?;
    s.set_write_timeout(Some(Duration::from_millis(500))).ok()?;
    let req = format!(
        "GET /api/tags HTTP/1.0\r\nHost: {host}:{port}\r\nConnection: close\r\n\r\n"
    );
    s.write_all(req.as_bytes()).ok()?;
    let mut buf = Vec::new();
    s.take(96_000).read_to_end(&mut buf).ok()?;
    let raw = String::from_utf8_lossy(&buf);
    if !(raw.contains(" 200 ") || raw.contains(" 200\r")) {
        return None;
    }
    Some(raw.split("\r\n\r\n").nth(1).unwrap_or("").to_string())
}

fn count_models(body: &str) -> usize {
    body.matches("\"name\"").count()
}

fn proxy_alive() -> bool {
    TcpStream::connect_timeout(
        &"127.0.0.1:11435".parse().unwrap(),
        Duration::from_millis(250),
    )
    .is_ok()
}

/// Live fleet map — proxy chat still optional on :11435; organ lives in Rust.
pub fn json(repo: &Path) -> String {
    let catalog = std::fs::read_to_string(repo.join("data/body/ollama-fleet.json")).unwrap_or_default();
    let mut gates = Vec::new();
    let mut alive = 0usize;
    let mut models = 0usize;
    for (id, host, port, gpu, pri) in GATES {
        match tags(host, *port) {
            Some(body) => {
                let n = count_models(&body);
                alive += 1;
                models += n;
                gates.push(format!(
                    "{{\"id\":\"{id}\",\"alive\":true,\"url\":\"http://{host}:{port}\",\"gpu\":\"{gpu}\",\"priority\":{pri},\"models\":{n}}}"
                ));
            }
            None => gates.push(format!(
                "{{\"id\":\"{id}\",\"alive\":false,\"url\":\"http://{host}:{port}\",\"gpu\":\"{gpu}\",\"priority\":{pri},\"models\":0}}"
            )),
        }
    }
    let px = proxy_alive();
    format!(
        "{{\"ok\":true,\"organ\":\"ollama-fleet\",\"legacy\":\"ollama-fleet-proxy.py\",\"redox\":\"gaia-hud-rs/ollama_fleet.rs\",\"eaten\":true,\
\"law\":\"One port to rule them · Cursor→fleet · LOCAL mouths\",\
\"fleet_proxy\":{{\"port\":11435,\"alive\":{px},\"openai\":\"http://127.0.0.1:11435/v1\",\"role\":\"optional PY shim · organ map is Rust\"}},\
\"cursor\":{{\"base_url\":\"http://127.0.0.1:11434/v1\",\"alt_fleet\":\"http://127.0.0.1:11435/v1\",\"api_key\":\"ollama\"}},\
\"alive_gates\":{alive},\"model_instances\":{models},\"gates\":[{}],\
\"catalog_seed\":{},\"dogfood\":true}}",
        gates.join(","),
        catalog.trim().starts_with('{')
    )
}
