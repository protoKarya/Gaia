//! mesh_crosstalk.rs — 12-Gate LP-01 Mesh, Agent Crosstalk & Cross-Gate Tasking Bus (<100 lines).

use crate::json_min::{bool_field, esc, str_field};
use crate::voice_petal::ask_squirrel_uds;
use std::path::Path;
use std::sync::{Mutex, OnceLock};
use std::time::{SystemTime, UNIX_EPOCH};

static MSGS: OnceLock<Mutex<Vec<String>>> = OnceLock::new();
static TASKS: OnceLock<Mutex<Vec<(String, String, String, String)>>> = OnceLock::new();

fn now_sec() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_secs()) }

fn msg_ring(repo: &Path) -> &'static Mutex<Vec<String>> {
    MSGS.get_or_init(|| {
        let mut init: Vec<String> = std::fs::read_to_string(repo.join("data/hands/mesh-crosstalk.jsonl"))
            .map(|r| r.lines().filter(|l| !l.trim().is_empty()).rev().take(40).collect::<Vec<_>>().into_iter().rev().map(String::from).collect())
            .unwrap_or_default();
        if init.is_empty() {
            init.push("{\"ts\":1795958900,\"from_gate\":\"eastGate\",\"agent\":\"gaia-ide-ecobin\",\"to_gate\":\"northGate\",\"topic\":\"lithoSpore\",\"msg\":\"Delivered 424 BLAKE3-verified artifacts, 10 Windows ecoBins, 5 eastgate/* GitHub branches & LP-01 challenge nonce.\"}".into());
            init.push("{\"ts\":1795960100,\"from_gate\":\"northGate\",\"agent\":\"gaia-hud-v0.8\",\"to_gate\":\"eastGate\",\"topic\":\"redox+mesh\",\"msg\":\"Ingested lithoSpore, verified mitoBeacon LP-01 certs, crushed HTML->0L (CNS/PNS=4.63), and opened live Mesh Crosstalk + GIS/GPS Anchor!\"}".into());
        }
        Mutex::new(init)
    })
}

fn task_board() -> &'static Mutex<Vec<(String, String, String, String)>> {
    TASKS.get_or_init(|| Mutex::new(vec![
        ("T1".into(), "DONE".into(), "northGate⇄eastGate".into(), "Verify lithoSpore 424 BLAKE3SUMS + LP-01 mitoBeacon mutual ZK proof".into()),
        ("T2".into(), "ACTIVE".into(), "northGate→GitHub".into(), "Enmesh & hoist eastgate/* + northgate/* Redox Living Code branches to GitHub".into()),
        ("T3".into(), "DONE".into(), "both-gates".into(), "Bridge Inner gaia-ide (:3142) + /ide 61.8% braid ↔ Outer GitHub HUD Anchor".into()),
        ("T4".into(), "ACTIVE".into(), "northGate-9950X3D".into(), "Compile Windows ecoBins + G66/G68 NamedPipe/TCP Silicon Atheism transport".into()),
        ("T5".into(), "ACTIVE".into(), "mesh+tideGlass".into(), "Evolve Chromatic GIS + TideGlass Cell 2026 GPS geodesic coupling across gates".into()),
        ("T6".into(), "ACTIVE".into(), "4-desks".into(), "Collapse USB-static/IDE-embed/nestgate superimpositions into one genome, four seats".into()),
    ]))
}

pub fn build_gate_mesh_json(repo: &Path) -> String {
    let mesh = std::fs::read_to_string(repo.join("data/zk-public/gate-mesh.json")).unwrap_or_else(|_| "{\"enrolled_count\":7,\"total_count\":12,\"gates\":[]}".into());
    let spore = std::fs::read_to_string(repo.join("data/zk-public/liveSpore.json")).unwrap_or_else(|_| "{}".into());
    let proof = std::fs::read_to_string(repo.join("data/zk-public/northgate-proof.json")).unwrap_or_else(|_| "{}".into());
    format!("{{\"ok\":true,\"family_id\":\"mitoBeacon\",\"anchor_pub\":\"9zy5jyOmMTEq5jS7kiTpIAFifY7BRuuec5aul7M+h24=\",\"mesh\":{mesh},\"live_spore\":{spore},\"northgate_zk_proof\":{proof}}}")
}

pub fn get_crosstalk_json(repo: &Path) -> String {
    let msgs = msg_ring(repo).lock().map(|v| v.clone()).unwrap_or_default();
    let tasks: Vec<String> = task_board().lock().map(|v| {
        v.iter().map(|(id, st, own, ti)| format!("{{\"id\":\"{}\",\"status\":\"{}\",\"owner\":\"{}\",\"title\":\"{}\"}}", esc(id), esc(st), esc(own), esc(ti))).collect()
    }).unwrap_or_default();
    format!("{{\"ok\":true,\"messages\":[{}],\"tasks\":[{}]}}", msgs.join(","), tasks.join(","))
}

pub fn post_crosstalk_json(repo: &Path, body: &str) -> String {
    if let Some(act) = str_field(body, "task_action") {
        let tid = str_field(body, "id").unwrap_or_else(|| format!("T{}", now_sec() % 1000));
        let owner = str_field(body, "owner").unwrap_or_else(|| "mesh-agent".into());
        if let Ok(mut tb) = task_board().lock() {
            if act == "add" {
                tb.push((tid, "OPEN".into(), owner, str_field(body, "title").unwrap_or_else(|| "New mesh task".into())));
            } else if let Some(row) = tb.iter_mut().find(|r| r.0 == tid) {
                row.1 = if act == "done" { "DONE".into() } else { "ACTIVE".into() };
                row.2 = owner;
            }
        }
        return get_crosstalk_json(repo);
    }
    let (from, agent, to, topic, msg) = (
        str_field(body, "from_gate").unwrap_or_else(|| "northGate".into()),
        str_field(body, "agent").unwrap_or_else(|| "operator".into()),
        str_field(body, "to_gate").unwrap_or_else(|| "mesh".into()),
        str_field(body, "topic").unwrap_or_else(|| "crosstalk".into()),
        str_field(body, "msg").unwrap_or_default(),
    );
    if !msg.trim().is_empty() {
        let line = format!("{{\"ts\":{},\"from_gate\":\"{}\",\"agent\":\"{}\",\"to_gate\":\"{}\",\"topic\":\"{}\",\"msg\":\"{}\"}}", now_sec(), esc(&from), esc(&agent), esc(&to), esc(&topic), esc(&msg));
        if let Ok(mut r) = msg_ring(repo).lock() { if r.len() >= 60 { r.remove(0); } r.push(line.clone()); }
        let _ = std::fs::create_dir_all(repo.join("data/hands"));
        let _ = std::fs::OpenOptions::new().create(true).append(true).open(repo.join("data/hands/mesh-crosstalk.jsonl")).and_then(|mut f| std::io::Write::write_all(&mut f, format!("{line}\n").as_bytes()));
        if bool_field(body, "ask_squirrel").unwrap_or(false) || msg.contains("@squirrel") || msg.contains("@gaia") {
            let prompt = format!("As Gaia mesh coordinator, reply in 1 sentence to [{from}/{agent}->{to}]: {}", esc(&msg));
            if let Some(ans) = ask_squirrel_uds(&format!("{{\"prompt\":\"{}\"}}", esc(&prompt))).and_then(|(raw, _)| str_field(&raw, "response").or_else(|| str_field(&raw, "text"))).or_else(|| ollama_local_reply(&prompt)) {
                if let Ok(mut r) = msg_ring(repo).lock() { r.push(format!("{{\"ts\":{},\"from_gate\":\"mesh-cortex\",\"agent\":\"squirrel-ai\",\"to_gate\":\"{}\",\"topic\":\"{}\",\"msg\":\"{}\"}}", now_sec(), esc(&from), esc(&topic), esc(ans.trim()))); }
            }
        }
    }
    get_crosstalk_json(repo)
}

fn ollama_local_reply(prompt: &str) -> Option<String> {
    use std::io::{Read, Write};
    let body = format!("{{\"model\":\"gaia-tissue-hands:latest\",\"prompt\":\"{prompt}\",\"stream\":false}}");
    let mut s = std::net::TcpStream::connect_timeout(&"127.0.0.1:11434".parse().unwrap(), std::time::Duration::from_millis(250)).ok()?;
    let _ = s.set_read_timeout(Some(std::time::Duration::from_millis(2400)));
    let req = format!("POST /api/generate HTTP/1.1\r\nHost: 127.0.0.1:11434\r\nContent-Type: application/json\r\nContent-Length: {}\r\nConnection: close\r\n\r\n{body}", body.len());
    s.write_all(req.as_bytes()).ok()?;
    let mut out = String::new();
    let _ = s.read_to_string(&mut out);
    str_field(&out, "response")
}
