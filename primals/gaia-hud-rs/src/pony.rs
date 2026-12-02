//! pony.rs — LAN watering bus · dual neutrino + mesh gate/agent pass. (<100L)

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
        "{{\"ok\":true,\"thesis\":\"LIVE pony · gate↔agent↔mesh · WATER down · SMTP in\",\
\"bus\":\"/api/pony\",\"prism\":\"/api/neutron\",\"mail\":\"/api/mail\",\"mesh\":\"/api/mesh/crosstalk\",\
\"watering\":\"/senses#watering\",\"wake_sleep\":true,\"count\":{},\"messages\":[{}]}}",
        lines.len(),
        lines.join(",")
    )
}

pub fn post(repo: &Path, body: &str) -> String {
    let author = str_field(body, "author").unwrap_or_else(|| "unknown".into());
    let text = str_field(body, "body")
        .or_else(|| str_field(body, "msg"))
        .unwrap_or_default();
    let to = str_field(body, "to").unwrap_or_else(|| "all-gates".into());
    let gate = str_field(body, "from_gate")
        .or_else(|| str_field(body, "gate"))
        .unwrap_or_else(|| author.clone());
    let agent = str_field(body, "agent").unwrap_or_else(|| "pony-agent".into());
    if text.is_empty() || text.len() > MAX {
        return "{\"ok\":false,\"error\":\"body\"}".into();
    }
    let dir = repo.join("data/neutron");
    let _ = std::fs::create_dir_all(&dir);
    let _ = std::fs::create_dir_all(repo.join("data/hands"));
    let t = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0);
    let pony = format!(
        "{{\"ts\":\"{t}\",\"author\":\"{}\",\"to\":\"{}\",\"body\":\"{}\",\"channel\":\"pony\",\"from_gate\":\"{}\",\"agent\":\"{}\"}}\n",
        esc(&author),
        esc(&to),
        esc(&text),
        esc(&gate),
        esc(&agent)
    );
    let inbox = format!(
        "{{\"ts\":{t},\"author\":\"{}\",\"body\":\"{}\",\"channel\":\"inbox\",\"via\":\"pony\",\"from_gate\":\"{}\",\"agent\":\"{}\"}}\n",
        esc(&author),
        esc(&text),
        esc(&gate),
        esc(&agent)
    );
    let mesh = format!(
        "{{\"ts\":{t},\"from_gate\":\"{}\",\"agent\":\"{}\",\"to_gate\":\"{}\",\"topic\":\"pony-water\",\"msg\":\"{}\"}}\n",
        esc(&gate),
        esc(&agent),
        esc(&to),
        esc(&text)
    );
    if !append(&dir.join("pony.jsonl"), &pony) {
        return "{\"ok\":false,\"error\":\"write\"}".into();
    }
    let _ = append(&dir.join("inbox.jsonl"), &inbox);
    let _ = append(&dir.join("pony-express.jsonl"), &pony);
    let _ = append(&repo.join("data/hands/mesh-crosstalk.jsonl"), &mesh);
    "{\"ok\":true,\"engine\":\"pony\",\"dual\":\"neutrino+mesh\",\"pass\":\"gate+agent\"}".into()
}
