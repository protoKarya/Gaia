//! neutrino.rs — trefoil · WATER+SMTP+gate/agent/mesh pass. Raw JSON. (<100L)

use crate::json_min::{esc, str_field};
use std::io::Write;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

const MAX: usize = 4000;
const CAP: u64 = 2_000_000;
const CHANS: &[&str] = &["inbox", "wire", "notes", "pony", "pony-express", "reedit"];

fn chan(s: &str) -> Option<&'static str> {
    let t = s.trim().to_ascii_lowercase();
    if matches!(t.as_str(), "watering" | "pool" | "hud" | "mail" | "smtp" | "water") {
        return Some("inbox");
    }
    if matches!(t.as_str(), "discuss" | "ask" | "giscus" | "thread" | "comment") {
        return Some("reedit");
    }
    if matches!(t.as_str(), "mesh" | "agent" | "gate" | "pass" | "crosstalk") {
        return Some("wire");
    }
    CHANS.iter().copied().find(|c| *c == t)
}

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
    format!("{{\"ok\":true,\"engine\":\"neutrino\",\"prism\":true,\"share\":true,\"wake_sleep\":true,\"pass\":[\"gate\",\"agent\",\"mesh\",\"water\",\"smtp\"],\"inbox\":[{inbox}],\"wire\":[{wire}],\"notes\":[{notes}],\"pony\":[{pony}]}}")
}

pub fn post(repo: &Path, body: &str) -> String {
    let ch = str_field(body, "channel").unwrap_or_else(|| "wire".into());
    let Some(name) = chan(&ch) else {
        return "{\"ok\":false,\"error\":\"channel\"}".into();
    };
    let author = str_field(body, "author").unwrap_or_else(|| "unknown".into());
    let title = str_field(body, "title").unwrap_or_default();
    let text = str_field(body, "body").unwrap_or_default();
    let gate = str_field(body, "from_gate").or_else(|| str_field(body, "gate")).unwrap_or_else(|| "POLARIS".into());
    let agent = str_field(body, "agent").unwrap_or_else(|| "hud-agent".into());
    if text.is_empty() || text.len() > MAX {
        return "{\"ok\":false,\"error\":\"body\"}".into();
    }
    let dir = repo.join("data/neutron");
    let _ = std::fs::create_dir_all(&dir);
    let _ = std::fs::create_dir_all(repo.join("data/hands"));
    let t = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
    let line = format!(
        "{{\"ts\":{t},\"author\":\"{}\",\"title\":\"{}\",\"body\":\"{}\",\"channel\":\"{name}\",\"from_gate\":\"{}\",\"agent\":\"{}\",\"via\":\"neutrino\"}}\n",
        esc(&author), esc(&title), esc(&text), esc(&gate), esc(&agent)
    );
    let path = dir.join(format!("{name}.jsonl"));
    if path.metadata().map(|m| m.len()).unwrap_or(0) > CAP {
        return "{\"ok\":false,\"error\":\"full\"}".into();
    }
    if !append(&path, &line) {
        return "{\"ok\":false,\"error\":\"write\",\"hint\":\"neutron ledger not writable by gaia\"}".into();
    }
    if name == "reedit" || name == "inbox" {
        let _ = append(&dir.join("inbox.jsonl"), &line);
    }
    if matches!(name, "inbox" | "wire" | "pony") {
        let dual = format!(
            "{{\"ts\":\"{t}\",\"author\":\"{}\",\"to\":\"all-gates\",\"body\":\"{}\",\"channel\":\"pony\",\"from_gate\":\"{}\",\"agent\":\"{}\"}}\n",
            esc(&author), esc(&text), esc(&gate), esc(&agent)
        );
        let _ = append(&dir.join("pony.jsonl"), &dual);
        let _ = append(&dir.join("pony-express.jsonl"), &dual);
        let mesh = format!(
            "{{\"ts\":{t},\"from_gate\":\"{}\",\"agent\":\"{}\",\"to_gate\":\"all-gates\",\"topic\":\"water-pass\",\"msg\":\"{}\"}}\n",
            esc(&gate), esc(&agent), esc(&text)
        );
        let _ = append(&repo.join("data/hands/mesh-crosstalk.jsonl"), &mesh);
    }
    "{\"ok\":true,\"engine\":\"neutrino\",\"prism\":true,\"pass\":\"gate+agent+mesh+water\",\"dual\":\"pony+mesh\"}".into()
}
