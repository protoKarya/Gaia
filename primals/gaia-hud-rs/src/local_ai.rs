//! local_ai.rs — HUD AI backend = biomeGate HEART · fleet · desk mouths (<100L)
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::Path;
use std::time::Duration;

const HEART: (&str, u16) = ("192.168.4.114", 11434);
const FLEET: (&str, u16) = ("127.0.0.1", 11435);
const DESK: (&str, u16) = ("127.0.0.1", 11434);
const PREF: &str = "gaia-tissue-code:2026-12-05";

fn http_get(host: &str, port: u16, path: &str) -> Option<String> {
    let mut s = TcpStream::connect_timeout(
        &format!("{host}:{port}").parse().ok()?,
        Duration::from_millis(700),
    )
    .ok()?;
    let _ = s.set_read_timeout(Some(Duration::from_millis(900)));
    let _ = s.set_write_timeout(Some(Duration::from_millis(500)));
    let req = format!("GET {path} HTTP/1.0\r\nHost: {host}:{port}\r\nConnection: close\r\n\r\n");
    s.write_all(req.as_bytes()).ok()?;
    let mut buf = Vec::new();
    s.take(64_000).read_to_end(&mut buf).ok()?;
    let raw = String::from_utf8_lossy(&buf);
    if raw.contains(" 200 ") || raw.contains(" 200\r") {
        Some(raw.split("\r\n\r\n").nth(1).unwrap_or("").to_string())
    } else {
        None
    }
}

fn alive(port: u16, path: &str) -> bool {
    http_get("127.0.0.1", port, path).is_some()
}

fn count_models(body: &str) -> usize {
    body.matches("\"name\"").count().max(body.matches("\"model\"").count())
}

fn probe(host: &str, port: u16) -> (bool, usize, usize) {
    match http_get(host, port, "/api/tags") {
        Some(b) => (true, count_models(&b), b.matches("gaia-tissue").count()),
        None => (false, 0, 0),
    }
}

pub fn json(repo: &Path) -> String {
    let (h_ok, h_n, h_t) = probe(HEART.0, HEART.1);
    let (f_ok, f_n, _) = probe(FLEET.0, FLEET.1);
    let (d_ok, d_n, d_t) = probe(DESK.0, DESK.1);
    let comfy = alive(8188, "/system_stats");
    let forge = alive(7860, "/internal/ping") || alive(7860, "/");
    let forge_api = alive(7860, "/sdapi/v1/sd-models");
    let mut llama_port = 8741u16;
    let mut llama_ok = false;
    for p in [8741u16, 8081, 1234] {
        if alive(p, "/v1/models") || alive(p, "/health") {
            llama_ok = true;
            llama_port = p;
            break;
        }
    }
    let catalog = std::fs::read_to_string(repo.join("data/gut/local-ai.json")).unwrap_or_default();
    let forge_cat = repo.join("data/local-ai/webui-forge.json").is_file();
    let backend = if h_ok { "biomeGate" } else if f_ok { "fleet" } else if d_ok { "polarisLocal" } else { "down" };
    let cursor_ready = h_ok || f_ok || d_ok;
    format!(
        "{{\"ok\":true,\"organ\":\"local-ai\",\"law\":\"HUD AI backend = biomeGate HEART · fleet :11435 · desk fallback\",\
\"gate\":\"biomeGate\",\"home\":\"GAIA@HOME\",\"glyph\":\"o.69.0.96.O\",\"dogfood\":true,\"cursor_ready\":{cursor_ready},\
\"hud_ai\":{{\"backend\":\"{backend}\",\"heart\":\"http://192.168.4.114:11434\",\"fleet\":\"http://127.0.0.1:11435/v1\",\"preferred\":\"{PREF}\",\"alive\":{h_ok}}},\
\"backends\":{{\
\"biomeGate\":{{\"alive\":{h_ok},\"url\":\"http://192.168.4.114:11434\",\"openai\":\"http://192.168.4.114:11434/v1\",\"models\":{h_n},\"tissue\":{h_t},\"priority\":0,\"role\":\"HEART · HUD TEXT\"}},\
\"fleet\":{{\"alive\":{f_ok},\"url\":\"http://127.0.0.1:11435\",\"openai\":\"http://127.0.0.1:11435/v1\",\"models\":{f_n},\"role\":\"water fleet → heart first\"}},\
\"ollama\":{{\"alive\":{d_ok},\"url\":\"http://127.0.0.1:11434\",\"openai\":\"http://127.0.0.1:11434/v1\",\"lan\":\"http://192.168.4.147:11434\",\"models\":{d_n},\"tissue\":{d_t},\"role\":\"desk fallback\"}},\
\"comfyui\":{{\"alive\":{comfy},\"url\":\"http://127.0.0.1:8188\",\"role\":\"pixels·video\"}},\
\"forge\":{{\"alive\":{forge},\"api\":{forge_api},\"url\":\"http://127.0.0.1:7860\",\"role\":\"Forge UI\",\"catalog\":{forge_cat}}},\
\"llamacpp\":{{\"alive\":{llama_ok},\"port\":{llama_port},\"openai\":\"http://127.0.0.1:{llama_port}/v1\",\"role\":\"GGUF alt\"}}\
}},\
\"tissue_mix\":[\"gaia-tissue-code\",\"gaia-tissue-heart\",\"gaia-tissue-cortex\",\"gaia-tissue-reason\"],\
\"tag_law\":\"YYYY-MM-DD · never latest\",\
\"cursor\":{{\"base_url\":\"http://127.0.0.1:11435/v1\",\"api_key\":\"ollama\",\"preferred\":\"{PREF}\",\"heart\":\"http://192.168.4.114:11434\"}},\
\"water\":{{\"local\":\"/api/local-ai\",\"forge\":\"/api/local-forge\",\"tissue\":\"/api/tissue\",\"fleet\":\"/api/fleet\"}},\
\"catalog\":{},\"depend\":\"biomeGate is the HUD AI backend\"}}",
        catalog.trim().starts_with('{')
    )
}
