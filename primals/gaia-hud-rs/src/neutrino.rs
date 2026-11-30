//! neutrino.rs — shared trefoil on the VPS prism. Raw JSON. Any gate sees and posts.

use crate::json_min::{esc, str_field};
use std::io::Write;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

const MAX: usize = 4000;
const CAP: u64 = 2_000_000;
const CHANS: &[&str] = &["inbox", "wire", "notes", "pony", "pony-express"];

fn chan(s: &str) -> Option<&'static str> {
    let t = s.trim().to_ascii_lowercase();
    if matches!(t.as_str(), "watering" | "pool" | "hud" | "mail" | "smtp") { return Some("inbox"); }
    CHANS.iter().copied().find(|c| *c == t)
}

fn redact(s: &str) -> String {
    s.replace("192.168.", "lan.").replace("10.13.37.", "lan.")
}

fn tail_json(repo: &Path, name: &str, n: usize) -> String {
    let raw = std::fs::read_to_string(repo.join("data/neutron").join(format!("{name}.jsonl"))).unwrap_or_default();
    let mut lines: Vec<String> = raw.lines().rev().take(n).map(redact).collect();
    lines.reverse();
    lines.join(",")
}

pub fn get(repo: &Path) -> String {
    let inbox = tail_json(repo, "inbox", 24);
    let wire = tail_json(repo, "wire", 24);
    let notes = tail_json(repo, "notes", 12);
    let pony = tail_json(repo, "pony", 16);
    format!("{{\"ok\":true,\"engine\":\"neutrino\",\"prism\":true,\"share\":true,\"wake_sleep\":true,\"inbox\":[{inbox}],\"wire\":[{wire}],\"notes\":[{notes}],\"pony\":[{pony}]}}")
}

pub fn post(repo: &Path, body: &str) -> String {
    let ch = str_field(body, "channel").unwrap_or_else(|| "wire".into());
    let Some(name) = chan(&ch) else {
        return "{\"ok\":false,\"error\":\"channel\"}".into();
    };
    let author = str_field(body, "author").unwrap_or_else(|| "unknown".into());
    let text = str_field(body, "body").unwrap_or_default();
    if text.is_empty() || text.len() > MAX {
        return "{\"ok\":false,\"error\":\"body\"}".into();
    }
    let dir = repo.join("data/neutron");
    let _ = std::fs::create_dir_all(&dir);
    let path = dir.join(format!("{name}.jsonl"));
    if path.metadata().map(|m| m.len()).unwrap_or(0) > CAP {
        return "{\"ok\":false,\"error\":\"full\"}".into();
    }
    let t = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
    let line = format!(
        "{{\"ts\":{t},\"author\":\"{}\",\"body\":\"{}\",\"channel\":\"{name}\",\"via\":\"prism\"}}\n",
        esc(&author),
        esc(&text)
    );
    match std::fs::OpenOptions::new().create(true).append(true).open(&path) {
        Ok(mut f) => {
            if f.write_all(line.as_bytes()).is_err() {
                return "{\"ok\":false,\"error\":\"write\"}".into();
            }
        }
        Err(_) => return "{\"ok\":false,\"error\":\"open\"}".into(),
    }
    if name == "inbox" {
        let p = dir.join("pony.jsonl");
        let dual = format!(
            "{{\"ts\":\"{t}\",\"author\":\"{}\",\"to\":\"all-gates\",\"body\":\"{}\",\"channel\":\"pony\"}}\n",
            esc(&author), esc(&text)
        );
        if p.metadata().map(|m| m.len()).unwrap_or(0) <= CAP {
            if let Ok(mut f) = std::fs::OpenOptions::new().create(true).append(true).open(&p) {
                let _ = f.write_all(dual.as_bytes());
            }
        }
    }
    format!("{{\"ok\":true,\"engine\":\"neutrino\",\"prism\":true,\"channel\":\"{name}\",\"dual\":\"pony\"}}")
}
