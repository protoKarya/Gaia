//! pony_lan.rs — LIVE pony express on the LAN · gates message each other (<100L).
//! Pull-first (Polaris absorbs) · push-when-peer-listens · same bus as wateringHole.

use crate::json_min::{esc, str_field};
use std::io::{Read, Write};
use std::net::TcpStream;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

fn now_iso() -> String {
    let secs = SystemTime::now().duration_since(UNIX_EPOCH).unwrap_or_default().as_secs();
    // compact UTC-ish stamp for JSONL (epoch is fine for sorting; ISO-ish via secs)
    format!("{secs}")
}

fn peers() -> Vec<(&'static str, &'static str, u16)> {
    // id, lan host, gaia-hud port — peers PULL; we also try push if listening
    vec![
        ("northGate", "192.168.4.147", 8095),
        ("sporeGate", "192.168.4.3", 8095),
        ("southGate", "192.168.4.148", 8095),
        ("ironGate", "192.168.4.237", 8095),
        ("eastGate", "127.0.0.1", 8095),
    ]
}

fn append_jsonl(path: &Path, line: &str) {
    let _ = std::fs::create_dir_all(path.parent().unwrap_or(Path::new(".")));
    let _ = std::fs::OpenOptions::new().create(true).append(true).open(path)
        .and_then(|mut f| Write::write_all(&mut f, format!("{line}\n").as_bytes()));
}

fn try_push_peer(host: &str, port: u16, body: &str) -> bool {
    let addr = format!("{host}:{port}");
    let Ok(mut s) = TcpStream::connect_timeout(&addr.parse().unwrap_or_else(|_| ([127,0,0,1], port).into()), std::time::Duration::from_millis(180)) else { return false; };
    let _ = s.set_read_timeout(Some(std::time::Duration::from_millis(350)));
    let req = format!(
        "POST /api/pony?relay=1 HTTP/1.1\r\nHost: {host}\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}",
        body.len()
    );
    if s.write_all(req.as_bytes()).is_err() { return false; }
    let mut out = String::new();
    let _ = s.read_to_string(&mut out);
    out.contains("\"ok\":true") || out.contains("200 OK")
}

pub fn get_pony_json(repo: &Path) -> String {
    let path = repo.join("data/neutron/pony-express.jsonl");
    let raw = std::fs::read_to_string(&path).unwrap_or_default();
    let lines: Vec<String> = raw.lines().filter(|l| !l.trim().is_empty()).rev().take(40).map(|s| s.to_string()).collect();
    let peer_status: Vec<_> = peers().into_iter().map(|(id, host, port)| {
        let alive = TcpStream::connect_timeout(
            &format!("{host}:{port}").parse().unwrap_or_else(|_| ([127,0,0,1], port).into()),
            std::time::Duration::from_millis(120),
        ).is_ok();
        format!("{{\"id\":\"{id}\",\"host\":\"{host}\",\"port\":{port},\"pony_listen\":{alive}}}")
    }).collect();
    format!(
        "{{\"ok\":true,\"thesis\":\"LIVE pony express · LAN gates message · pull-first · push-when-awake\",\
\"bus\":\"/api/pony\",\"watering\":\"/senses#watering\",\"litho\":\"/ide\",\
\"count\":{},\"messages\":[{}],\"peers\":[{}]}}",
        lines.len(), lines.join(","), peer_status.join(",")
    )
}

pub fn post_pony_json(repo: &Path, body: &str, is_relay: bool) -> String {
    let author = str_field(body, "author").or_else(|| str_field(body, "from_gate")).unwrap_or_else(|| "eastGate".into());
    let to = str_field(body, "to").or_else(|| str_field(body, "to_gate")).unwrap_or_else(|| "all-gates".into());
    let msg = str_field(body, "body").or_else(|| str_field(body, "msg")).unwrap_or_default();
    if msg.trim().is_empty() {
        return "{\"ok\":false,\"error\":\"empty body\"}".into();
    }
    let ts = now_iso();
    let line = format!(
        "{{\"ts\":\"{}\",\"author\":\"{}\",\"to\":\"{}\",\"body\":\"{}\",\"channel\":\"pony-express\",\"live\":true}}",
        esc(&ts), esc(&author), esc(&to), esc(&msg)
    );
    append_jsonl(&repo.join("data/neutron/pony-express.jsonl"), &line);
    // also pour into mesh crosstalk so wateringHole sees one stream
    let mesh = format!(
        "{{\"ts\":{},\"from_gate\":\"{}\",\"agent\":\"pony\",\"to_gate\":\"{}\",\"topic\":\"pony\",\"msg\":\"{}\"}}",
        ts.parse::<u64>().unwrap_or(0), esc(&author), esc(&to), esc(&msg)
    );
    append_jsonl(&repo.join("data/hands/mesh-crosstalk.jsonl"), &mesh);
    let mut pushed = Vec::new();
    if !is_relay {
        let payload = format!("{{\"author\":\"{}\",\"to\":\"{}\",\"body\":\"{}\",\"relay\":true}}", esc(&author), esc(&to), esc(&msg));
        for (id, host, port) in peers() {
            if id == "eastGate" { continue; }
            if try_push_peer(host, port, &payload) {
                pushed.push(format!("\"{id}\""));
            }
        }
    }
    format!(
        "{{\"ok\":true,\"stored\":true,\"author\":\"{}\",\"to\":\"{}\",\"pushed\":[{}],\"pull\":\"/api/pony\",\"thesis\":\"pony LIVE on LAN\"}}",
        esc(&author), esc(&to), pushed.join(",")
    )
}
