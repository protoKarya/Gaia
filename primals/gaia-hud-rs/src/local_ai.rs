//! local_ai.rs — live discovery for HUD. Advertised snapshot = data/local-ai/capability-surface.json (not a second inventory).
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::Path;
use std::time::Duration;

const HEART: (&str, u16) = ("192.168.4.114", 11434);
const FLEET: (&str, u16) = ("127.0.0.1", 11435);
const DESK: (&str, u16) = ("127.0.0.1", 11434);
const PREF: &str = "hermes4:14b";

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

fn alive(host: &str, port: u16, path: &str) -> bool {
    http_get(host, port, path).is_some()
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

fn layer(ok: bool) -> &'static str {
    if ok {
        "reachable"
    } else {
        "capability_unavailable"
    }
}

pub fn json(repo: &Path) -> String {
    let (h_ok, h_n, h_t) = probe(HEART.0, HEART.1);
    let (f_ok, f_n, _) = probe(FLEET.0, FLEET.1);
    let (d_ok, d_n, d_t) = probe(DESK.0, DESK.1);
    let comfy = alive("127.0.0.1", 8188, "/system_stats");
    let qdrant = alive("127.0.0.1", 6333, "/readyz");
    let atomic = alive("127.0.0.1", 7780, "/v1/models");
    let basalt = alive("127.0.0.1", 18080, "/v1/models");
    let forgejo = alive("192.168.4.248", 3000, "/");
    let east = alive("192.168.4.248", 11436, "/api/tags");
    let advertised = repo.join("data/local-ai/capability-surface.json").is_file();
    let backend = if h_ok {
        "biomeGate"
    } else if f_ok {
        "fleet"
    } else if d_ok {
        "polarisLocal"
    } else {
        "down"
    };
    let cursor_ready = h_ok || f_ok || d_ok;
    format!(
        "{{\"ok\":true,\"organ\":\"local-ai\",\"law\":\"live probe = discovered/reachable · capability-surface.json = advertised snapshot · open models only\",\
\"preferred\":\"{PREF}\",\"cursor_ready\":{cursor_ready},\
\"layers\":{{\"advertised_file\":{advertised},\"discovered\":\"live_tcp\",\"validated\":\"probe_http_200\"}},\
\"hud_ai\":{{\"backend\":\"{backend}\",\"heart\":\"http://192.168.4.114:11434\",\"fleet\":\"http://127.0.0.1:11435/v1\",\"preferred\":\"{PREF}\",\"alive\":{h_ok}}},\
\"backends\":{{\
\"biomeGate\":{{\"alive\":{h_ok},\"layer\":\"{h}\",\"url\":\"http://192.168.4.114:11434\",\"models\":{h_n},\"tissue_tags\":{h_t},\"role\":\"HPC\"}},\
\"fleet\":{{\"alive\":{f_ok},\"layer\":\"{f}\",\"url\":\"http://127.0.0.1:11435\",\"openai\":\"http://127.0.0.1:11435/v1\",\"models\":{f_n}}},\
\"ollama\":{{\"alive\":{d_ok},\"layer\":\"{d}\",\"url\":\"http://127.0.0.1:11434\",\"models\":{d_n},\"tissue_tags\":{d_t},\"role\":\"chair\"}},\
\"atomic\":{{\"alive\":{atomic},\"layer\":\"{a}\",\"url\":\"http://127.0.0.1:7780/v1\"}},\
\"basalt\":{{\"alive\":{basalt},\"layer\":\"{b}\",\"url\":\"http://127.0.0.1:18080/v1\"}},\
\"qdrant\":{{\"alive\":{qdrant},\"layer\":\"{q}\",\"url\":\"http://127.0.0.1:6333\"}},\
\"comfyui\":{{\"alive\":{comfy},\"layer\":\"{c}\",\"url\":\"http://127.0.0.1:8188\"}},\
\"forgejo\":{{\"alive\":{forgejo},\"layer\":\"{g}\",\"url\":\"http://192.168.4.248:3000\"}},\
\"eastGate\":{{\"alive\":{east},\"layer\":\"{e}\",\"url\":\"http://192.168.4.248:11436\"}}\
}},\
\"water\":{{\"local\":\"/api/local-ai\",\"surface\":\"/api/capability-surface\",\"fleet\":\"/api/fleet\"}},\
\"tag_law\":\"open catalog · never gaia-tissue-* for commercial\"}}",
        h = layer(h_ok),
        f = layer(f_ok),
        d = layer(d_ok),
        a = layer(atomic),
        b = layer(basalt),
        q = layer(qdrant),
        c = layer(comfy),
        g = layer(forgejo),
        e = layer(east),
    )
}
