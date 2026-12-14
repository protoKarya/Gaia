//! gaia_session.rs — loopback daily mouth. Preserves thinking + response (no global think=false).
use crate::json_min::{esc, str_field};
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::Path;
use std::time::{Duration, SystemTime, UNIX_EPOCH};

fn now() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0)
}

fn json_str(raw: &str, key: &str) -> String {
    str_field(raw, key).unwrap_or_default()
}

fn ollama_generate(model: &str, prompt: &str) -> String {
    let body = format!(
        "{{\"model\":\"{}\",\"prompt\":\"{}\",\"stream\":false,\"options\":{{\"num_predict\":512}}}}",
        esc(model),
        esc(prompt)
    );
    let mut s = match TcpStream::connect_timeout(&"127.0.0.1:11434".parse().unwrap(), Duration::from_secs(2)) {
        Ok(s) => s,
        Err(_) => return "{\"ok\":false,\"status\":\"capability_unavailable\",\"hint\":\"ollama :11434\"}".into(),
    };
    let _ = s.set_read_timeout(Some(Duration::from_secs(180)));
    let req = format!(
        "POST /api/generate HTTP/1.0\r\nHost: 127.0.0.1:11434\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
        body.len()
    );
    if s.write_all(req.as_bytes()).is_err() {
        return "{\"ok\":false,\"status\":\"capability_unavailable\"}".into();
    }
    let mut buf = Vec::new();
    let _ = s.take(2_000_000).read_to_end(&mut buf);
    let raw = String::from_utf8_lossy(&buf);
    raw.split("\r\n\r\n").nth(1).unwrap_or("{}").to_string()
}

fn session_path(repo: &Path, id: &str) -> std::path::PathBuf {
    let safe: String = id.chars().filter(|c| c.is_ascii_alphanumeric() || *c == '-' || *c == '_').take(64).collect();
    repo.join("data/gut/gaia-sessions").join(format!("{safe}.json"))
}

pub fn get(repo: &Path, query: &str) -> String {
    let id = query.split("id=").nth(1).unwrap_or("").split('&').next().unwrap_or("").to_string();
    if id.is_empty() {
        return "{\"ok\":false,\"error\":\"id required\"}".into();
    }
    std::fs::read_to_string(session_path(repo, &id)).unwrap_or_else(|_| "{\"ok\":false,\"status\":\"capability_unavailable\",\"error\":\"session missing\"}".into())
}

pub fn chat(repo: &Path, body: &str) -> String {
    let mut prompt = json_str(body, "prompt");
    if prompt.is_empty() {
        prompt = json_str(body, "message"); // HUD / agents often send message=
    }
    if prompt.is_empty() {
        return "{\"ok\":false,\"error\":\"prompt required\"}".into();
    }
    let model = {
        let m = json_str(body, "model");
        // Wave L: production pin — hermes demoted; empty → qwen3:8b
        if m.is_empty() || m.starts_with("hermes") || m.starts_with("gaia-tissue") {
            "qwen3:8b".into()
        } else {
            m
        }
    };
    let mut sid = json_str(body, "session_id");
    if sid.is_empty() {
        sid = format!("sess-{}", now());
    }
    let dir = repo.join("data/gut/gaia-sessions");
    let _ = std::fs::create_dir_all(&dir);
    let path = session_path(repo, &sid);
    let mut hist = std::fs::read_to_string(&path).unwrap_or_else(|_| format!("{{\"ok\":true,\"id\":\"{}\",\"turns\":[]}}", esc(&sid)));
    let ol = ollama_generate(&model, &prompt);
    let thinking = json_str(&ol, "thinking");
    let response = json_str(&ol, "response");
    let done = json_str(&ol, "done_reason");
    let answer = if !response.trim().is_empty() { response.clone() } else { String::new() };
    let empty_note = if answer.is_empty() && !thinking.is_empty() {
        "reasoning_present_response_empty · raise num_predict or read thinking — not globally disabling think"
    } else {
        ""
    };
    let turn = format!(
        "{{\"ts\":{},\"model\":\"{}\",\"prompt\":\"{}\",\"thinking\":\"{}\",\"response\":\"{}\",\"done_reason\":\"{}\",\"empty_note\":\"{}\"}}",
        now(),
        esc(&model),
        esc(&prompt),
        esc(&thinking),
        esc(&answer),
        esc(&done),
        esc(empty_note)
    );
    if !hist.contains("\"turns\"") {
        hist = format!("{{\"ok\":true,\"id\":\"{}\",\"turns\":[]}}", esc(&sid));
    }
    let hist = if let Some(i) = hist.rfind(']') {
        let (a, b) = hist.split_at(i);
        let comma = if a.contains('{') && a.contains("prompt") { "," } else { "" };
        format!("{a}{comma}{turn}{b}")
    } else {
        format!("{{\"ok\":true,\"id\":\"{}\",\"turns\":[{turn}]}}", esc(&sid))
    };
    let _ = std::fs::write(&path, &hist);
    format!(
        "{{\"ok\":true,\"session_id\":\"{}\",\"model\":\"{}\",\"thinking\":\"{}\",\"response\":\"{}\",\"done_reason\":\"{}\",\"empty_note\":\"{}\",\"history\":\"/api/gaia/session?id={}\"}}",
        esc(&sid),
        esc(&model),
        esc(&thinking),
        esc(&answer),
        esc(&done),
        esc(empty_note),
        esc(&sid)
    )
}
