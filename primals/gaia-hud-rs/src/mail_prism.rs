//! mail_prism.rs — MX door + reading room · dual to neutrino/pony/mesh. No SMTP bodies on WAN. (<100L)

use crate::json_min::{esc, str_field};
use std::io::Write;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

const CAP: u64 = 2_000_000;
const MAX: usize = 4000;

fn redact(s: &str) -> String {
    s.replace("192.168.", "lan.").replace("10.13.37.", "lan.")
}

fn count_new(repo: &Path, name: &str) -> usize {
    std::fs::read_dir(repo.join("mail").join(name).join("new"))
        .ok()
        .map(|rd| rd.count())
        .unwrap_or(0)
}

fn append(path: &Path, line: &str) {
    if path.metadata().map(|m| m.len()).unwrap_or(0) > CAP {
        return;
    }
    if let Ok(mut f) = std::fs::OpenOptions::new().create(true).append(true).open(path) {
        let _ = f.write_all(line.as_bytes());
    }
}

fn tail(path: &Path, n: usize) -> Vec<String> {
    let Ok(raw) = std::fs::read_to_string(path) else {
        return vec![];
    };
    raw.lines()
        .filter(|l| !l.trim().is_empty())
        .rev()
        .take(n)
        .map(redact)
        .collect()
}

pub fn get(repo: &Path) -> String {
    let mut mail: Vec<String> = tail(&repo.join("data/neutron/pony-express.jsonl"), 12);
    mail.reverse();
    format!(
        "{{\"ok\":true,\"organ\":\"mail\",\"door\":\"mx · CF Email Routing · mail A grey\",\"read\":\"/api/mail · #watering\",\"send\":\"POST /api/mail or mailto:gaia@primal.eco\",\
\"pass\":[\"gate\",\"agent\",\"mesh\",\"water\",\"smtp\"],\"inbox\":{{\"gaia\":{},\"ops\":{}}},\
\"pony_express\":{},\"mail\":[{}],\
\"law\":\"WAN metadata only · SMTP→neutrino→pony→mesh · sealed bag never here\"}}",
        count_new(repo, "gaia_at_primals.eco"),
        count_new(repo, "ops_at_primals.eco"),
        mail.len(),
        mail.join(",")
    )
}

pub fn post(repo: &Path, body: &str) -> String {
    let author = str_field(body, "author").unwrap_or_else(|| "human".into());
    let text = str_field(body, "body")
        .or_else(|| str_field(body, "msg"))
        .unwrap_or_default();
    let to = str_field(body, "to").unwrap_or_else(|| "gaia@primals.eco".into());
    let gate = str_field(body, "from_gate")
        .or_else(|| str_field(body, "gate"))
        .unwrap_or_else(|| "POLARIS".into());
    let agent = str_field(body, "agent").unwrap_or_else(|| "mail-agent".into());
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
    let bead = format!(
        "{{\"ts\":{t},\"author\":\"{}\",\"to\":\"{}\",\"body\":\"{}\",\"channel\":\"mail\",\"from_gate\":\"{}\",\"agent\":\"{}\",\"via\":\"smtp-prism\"}}\n",
        esc(&author),
        esc(&to),
        esc(&text),
        esc(&gate),
        esc(&agent)
    );
    for name in ["inbox.jsonl", "pony.jsonl", "pony-express.jsonl"] {
        append(&dir.join(name), &bead);
    }
    let mesh = format!(
        "{{\"ts\":{t},\"from_gate\":\"{}\",\"agent\":\"{}\",\"to_gate\":\"all-gates\",\"topic\":\"smtp-mail\",\"msg\":\"{}\"}}\n",
        esc(&gate),
        esc(&agent),
        esc(&text)
    );
    append(&repo.join("data/hands/mesh-crosstalk.jsonl"), &mesh);
    "{\"ok\":true,\"organ\":\"mail\",\"dual\":\"inbox+pony+pony-express+mesh\",\"pass\":\"gate+agent\"}".into()
}
