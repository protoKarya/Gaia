//! ollama_fleet.rs — native roster mirror · biomeGate HEART prio 0 · HUD AI (<100L)
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::Path;
use std::time::Duration;

const GATES: &[(&str, &str, u16, &str, u8)] = &[
    ("biomeGate", "192.168.4.114", 11434, "RTX 3090 HEART", 0),
    ("polarisLocal", "127.0.0.1", 11434, "local-ollama", 1),
    ("eastGate", "192.168.4.248", 11436, "RTX 4070", 2),
    ("northGate", "192.168.4.147", 11434, "RTX 5090·pi.gaia", 3),
    ("ironGate", "192.168.4.237", 11434, "RTX 5070", 4),
    ("southGate", "192.168.4.148", 11434, "RTX 4060", 5),
    ("graftGate", "192.168.4.107", 11434, "M4", 6),
    ("blueGate", "192.168.4.100", 11434, "desk-mesh", 7),
];

fn tags(host: &str, port: u16) -> Option<String> {
    let mut s = TcpStream::connect_timeout(
        &format!("{host}:{port}").parse().ok()?,
        Duration::from_millis(700),
    )
    .ok()?;
    let _ = s.set_read_timeout(Some(Duration::from_millis(900)));
    let _ = s.set_write_timeout(Some(Duration::from_millis(500)));
    let req = format!("GET /api/tags HTTP/1.0\r\nHost: {host}:{port}\r\nConnection: close\r\n\r\n");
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
    TcpStream::connect_timeout(&"127.0.0.1:11435".parse().unwrap(), Duration::from_millis(250)).is_ok()
}

pub fn json(repo: &Path) -> String {
    let catalog = std::fs::read_to_string(repo.join("data/local-ai/fleet-gates.json")).unwrap_or_default();
    let mut gates = Vec::new();
    let mut alive = 0usize;
    let mut models = 0usize;
    let mut heart_ok = false;
    for (id, host, port, gpu, pri) in GATES {
        match tags(host, *port) {
            Some(body) => {
                let n = count_models(&body);
                alive += 1;
                models += n;
                if *id == "biomeGate" {
                    heart_ok = true;
                }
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
\"law\":\"HUD AI = biomeGate HEART · fleet :11435 · intraphase o.69.0.96.O\",\
\"hud_ai\":{{\"backend\":\"biomeGate\",\"alive\":{heart_ok},\"url\":\"http://192.168.4.114:11434\",\"openai\":\"http://127.0.0.1:11435/v1\"}},\
\"intraphase\":{{\"id\":\"GAIA@HOME\",\"glyph\":\"o.69.0.96.O\",\"pi\":\"pi.gaia\"}},\
\"fleet_proxy\":{{\"port\":11435,\"alive\":{px},\"openai\":\"http://127.0.0.1:11435/v1\",\"role\":\"native gates.json · heart first\"}},\
\"cursor\":{{\"base_url\":\"http://127.0.0.1:11435/v1\",\"heart\":\"http://192.168.4.114:11434\",\"api_key\":\"ollama\",\"preferred\":\"gaia-tissue-code:2026-12-05\"}},\
\"alive_gates\":{alive},\"model_instances\":{models},\"gates\":[{}],\
\"catalog_seed\":{},\"dogfood\":true}}",
        gates.join(","),
        catalog.trim().starts_with('{')
    )
}
