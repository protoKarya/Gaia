//! pony.rs — LAN watering bus. Dual-writes pony ↔ neutrino inbox. Live file only (no fossil pony-express).

use crate::json_min::{esc, str_field};
use std::io::Write;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

const MAX: usize = 4000;
const CAP: u64 = 2_000_000;

fn redact(s: &str) -> String {
    s.replace("192.168.", "lan.").replace("10.13.37.", "lan.")
}

fn append(path: &Path, line: &str) -> bool {
    if path.metadata().map(|m| m.len()).unwrap_or(0) > CAP {
        return false;
    }
    match std::fs::OpenOptions::new().create(true).append(true).open(path) {
        Ok(mut f) => f.write_all(line.as_bytes()).is_ok(),
        Err(_) => false,
    }
}

pub fn get(repo: &Path) -> String {
    let raw = std::fs::read_to_string(repo.join("data/neutron/pony.jsonl")).unwrap_or_default();
    let mut lines: Vec<String> = raw.lines().rev().take(40).map(redact).collect();
    lines.reverse();
    format!(
        "{{\"ok\":true,\"thesis\":\"LIVE pony · LAN when awake · WAN prism when asleep · islands meet on HUD\",\
\"bus\":\"/api/pony\",\"prism\":\"/api/neutron\",\"watering\":\"/senses#watering\",\"litho\":\"/ide\",\
\"wake_sleep\":true,\"count\":{},\"messages\":[{}]}}",
        lines.len(),
        lines.join(",")
    )
}

pub fn post(repo: &Path, body: &str) -> String {
    let author = str_field(body, "author").unwrap_or_else(|| "unknown".into());
    let text = str_field(body, "body").or_else(|| str_field(body, "msg")).unwrap_or_default();
    let to = str_field(body, "to").unwrap_or_else(|| "all-gates".into());
    if text.is_empty() || text.len() > MAX {
        return "{\"ok\":false,\"error\":\"body\"}".into();
    }
    let dir = repo.join("data/neutron");
    let _ = std::fs::create_dir_all(&dir);
    let t = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
    let pony = format!(
        "{{\"ts\":\"{t}\",\"author\":\"{}\",\"to\":\"{}\",\"body\":\"{}\",\"channel\":\"pony\"}}\n",
        esc(&author), esc(&to), esc(&text)
    );
    let inbox = format!(
        "{{\"ts\":{t},\"author\":\"{}\",\"body\":\"{}\",\"channel\":\"inbox\",\"via\":\"pony\"}}\n",
        esc(&author), esc(&text)
    );
    if !append(&dir.join("pony.jsonl"), &pony) {
        return "{\"ok\":false,\"error\":\"write\"}".into();
    }
    let _ = append(&dir.join("inbox.jsonl"), &inbox);
    "{\"ok\":true,\"engine\":\"pony\",\"dual\":\"neutrino\",\"bus\":\"/api/pony\"}".into()
}
