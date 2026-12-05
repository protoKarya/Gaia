//! mesh_crosstalk.rs — gate↔agent↔mesh · dual WATER/neutrino/SMTP. (<100L)
use crate::json_min::{bool_field, esc, str_field};
use crate::voice_petal::ask_squirrel_uds;
use std::io::Write;
use std::path::Path;
use std::sync::{Mutex, OnceLock};
use std::time::{SystemTime, UNIX_EPOCH};
static MSGS: OnceLock<Mutex<Vec<String>>> = OnceLock::new();
static TASKS: OnceLock<Mutex<Vec<(String, String, String, String)>>> = OnceLock::new();
fn now() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_secs()) }
fn ring(repo: &Path) -> &'static Mutex<Vec<String>> {
    MSGS.get_or_init(|| Mutex::new(std::fs::read_to_string(repo.join("data/hands/mesh-crosstalk.jsonl")).map(|r| r.lines().filter(|l| !l.trim().is_empty()).rev().take(40).collect::<Vec<_>>().into_iter().rev().map(String::from).collect()).unwrap_or_else(|_| vec!["{\"ts\":0,\"from_gate\":\"Willis\",\"agent\":\"outer-heart\",\"to_gate\":\"all-gates\",\"topic\":\"water-pass\",\"msg\":\"OUTER heart · neutrino+SMTP pass\"}".into()])))
}
fn board() -> &'static Mutex<Vec<(String, String, String, String)>> {
    TASKS.get_or_init(|| Mutex::new(vec![("T1".into(), "DONE".into(), "Willis⇄HUD".into(), "OUTER ask/ack + WATER".into()), ("T2".into(), "ACTIVE".into(), "gate+agent+mesh".into(), "Neutrino+SMTP pass".into()), ("T3".into(), "ACTIVE".into(), "biomeGate".into(), "Seat INNER · drink WATER".into())]))
}
fn dual(repo: &Path, from: &str, agent: &str, to: &str, msg: &str) {
    let _ = std::fs::create_dir_all(repo.join("data/neutron"));
    let bead = format!("{{\"ts\":{},\"author\":\"{}\",\"to\":\"{}\",\"body\":\"{}\",\"channel\":\"mesh\",\"from_gate\":\"{}\",\"agent\":\"{}\",\"via\":\"mesh-pass\"}}\n", now(), esc(agent), esc(to), esc(msg), esc(from), esc(agent));
    for n in ["inbox.jsonl", "pony.jsonl", "pony-express.jsonl"] {
        let p = repo.join("data/neutron").join(n);
        if p.metadata().map(|m| m.len()).unwrap_or(0) > 2_000_000 { continue; }
        let _ = std::fs::OpenOptions::new().create(true).append(true).open(p).and_then(|mut f| f.write_all(bead.as_bytes()));
    }
}
pub fn build_gate_mesh_json(repo: &Path) -> String {
    let mesh = std::fs::read_to_string(repo.join("data/zk-public/gate-mesh.json")).unwrap_or_else(|_| "{\"enrolled_count\":7,\"total_count\":12,\"gates\":[]}".into());
    let spore = std::fs::read_to_string(repo.join("data/zk-public/liveSpore.json")).unwrap_or_else(|_| "{}".into());
    format!("{{\"ok\":true,\"family_id\":\"mitoBeacon\",\"pass\":[\"gate\",\"agent\",\"mesh\",\"water\",\"smtp\"],\"mesh\":{mesh},\"live_spore\":{spore}}}")
}
pub fn get_crosstalk_json(repo: &Path) -> String {
    let msgs = ring(repo).lock().map(|v| v.clone()).unwrap_or_default();
    let tasks: Vec<String> = board().lock().map(|v| v.iter().map(|(i,s,o,t)| format!("{{\"id\":\"{}\",\"status\":\"{}\",\"owner\":\"{}\",\"title\":\"{}\"}}", esc(i), esc(s), esc(o), esc(t))).collect()).unwrap_or_default();
    format!("{{\"ok\":true,\"pass\":[\"gate\",\"agent\",\"mesh\",\"water\"],\"messages\":[{}],\"tasks\":[{}]}}", msgs.join(","), tasks.join(","))
}
pub fn post_crosstalk_json(repo: &Path, body: &str) -> String {
    if let Some(act) = str_field(body, "task_action") {
        let tid = str_field(body, "id").unwrap_or_else(|| format!("T{}", now() % 1000));
        let owner = str_field(body, "owner").unwrap_or_else(|| "mesh-agent".into());
        if let Ok(mut tb) = board().lock() {
            if act == "add" { tb.push((tid, "OPEN".into(), owner, str_field(body, "title").unwrap_or_else(|| "New mesh task".into()))); }
            else if let Some(row) = tb.iter_mut().find(|r| r.0 == tid) { row.1 = if act == "done" { "DONE".into() } else { "ACTIVE".into() }; row.2 = owner; }
        }
        return get_crosstalk_json(repo);
    }
    let (from, agent, to, topic, msg) = (
        str_field(body, "from_gate").unwrap_or_else(|| "POLARIS".into()),
        str_field(body, "agent").unwrap_or_else(|| "hud-agent".into()),
        str_field(body, "to_gate").unwrap_or_else(|| "all-gates".into()),
        str_field(body, "topic").unwrap_or_else(|| "water-pass".into()),
        str_field(body, "msg").unwrap_or_default(),
    );
    if !msg.trim().is_empty() {
        let line = format!("{{\"ts\":{},\"from_gate\":\"{}\",\"agent\":\"{}\",\"to_gate\":\"{}\",\"topic\":\"{}\",\"msg\":\"{}\"}}", now(), esc(&from), esc(&agent), esc(&to), esc(&topic), esc(&msg));
        if let Ok(mut r) = ring(repo).lock() { if r.len() >= 60 { r.remove(0); } r.push(line.clone()); }
        let _ = std::fs::create_dir_all(repo.join("data/hands"));
        let _ = std::fs::OpenOptions::new().create(true).append(true).open(repo.join("data/hands/mesh-crosstalk.jsonl")).and_then(|mut f| f.write_all(format!("{line}\n").as_bytes()));
        dual(repo, &from, &agent, &to, &msg);
        if bool_field(body, "ask_squirrel").unwrap_or(false) || msg.contains("@squirrel") {
            let prompt = format!("As Gaia mesh coordinator, reply in 1 sentence to [{from}/{agent}->{to}]: {}", esc(&msg));
            if let Some(ans) = ask_squirrel_uds(&format!("{{\"prompt\":\"{}\"}}", esc(&prompt))).and_then(|(raw, _)| str_field(&raw, "response").or_else(|| str_field(&raw, "text"))).or_else(|| ollama(&prompt)) {
                if let Ok(mut r) = ring(repo).lock() { r.push(format!("{{\"ts\":{},\"from_gate\":\"mesh-cortex\",\"agent\":\"squirrel-ai\",\"to_gate\":\"{}\",\"topic\":\"{}\",\"msg\":\"{}\"}}", now(), esc(&from), esc(&topic), esc(ans.trim()))); }
            }
        }
    }
    get_crosstalk_json(repo)
}
fn ollama(prompt: &str) -> Option<String> {
    use std::io::{Read, Write};
    // HUD AI backend = biomeGate HEART first · fleet · desk
    let body = format!("{{\"model\":\"gaia-tissue-code:2026-12-05\",\"prompt\":\"{prompt}\",\"stream\":false}}");
    for (host, port) in [("192.168.4.114", 11434u16), ("127.0.0.1", 11435), ("127.0.0.1", 11434)] {
        let Ok(addr) = format!("{host}:{port}").parse() else { continue };
        let Ok(mut s) = std::net::TcpStream::connect_timeout(&addr, std::time::Duration::from_millis(400)) else { continue };
        let _ = s.set_read_timeout(Some(std::time::Duration::from_millis(4000)));
        let req = format!("POST /api/generate HTTP/1.1\r\nHost: {host}:{port}\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}", body.len());
        if s.write_all(req.as_bytes()).is_err() { continue; }
        let mut out = String::new();
        let _ = s.read_to_string(&mut out);
        if let Some(r) = str_field(&out, "response") { return Some(r); }
    }
    None
}
