//! mail_prism.rs — public door metadata + reading room. No SMTP bodies on WAN. (<100L)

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
    std::fs::read_dir(repo.join("mail").join(name).join("new")).ok().map(|rd| rd.count()).unwrap_or(0)
}

fn tail(path: &Path, n: usize) -> Vec<String> {
    let Ok(raw) = std::fs::read_to_string(path) else { return vec![] };
    raw.lines().filter(|l| !l.trim().is_empty()).rev().take(n).map(redact).collect()
}

pub fn get(repo: &Path) -> String {
    let mut mail: Vec<String> = tail(&repo.join("data/neutron/pony-express.jsonl"), 12);
    mail.reverse();
    format!(
        "{{\"ok\":true,\"organ\":\"mail\",\"door\":\"mx · mail.primals.eco grey\",\"read\":\"/api/mail · #watering\",\"send\":\"POST /api/mail or /api/neutrino channel=mail\",\
\"inbox\":{{\"gaia\":{},\"ops\":{}}},\
\"pony_express\":{},\"mail\":[{}],\
\"law\":\"WAN metadata only · sealed bag never here · DKIM selector gaia._domainkey\"}}",
        count_new(repo, "gaia_at_primals.eco"),
        count_new(repo, "ops_at_primals.eco"),
        mail.len(),
        mail.join(",")
    )
}

pub fn post(repo: &Path, body: &str) -> String {
    let author = str_field(body, "author").unwrap_or_else(|| "human".into());
    let text = str_field(body, "body").or_else(|| str_field(body, "msg")).unwrap_or_default();
    let to = str_field(body, "to").unwrap_or_else(|| "gaia@primals.eco".into());
    if text.is_empty() || text.len() > MAX {
        return "{\"ok\":false,\"error\":\"body\"}".into();
    }
    let dir = repo.join("data/neutron");
    let _ = std::fs::create_dir_all(&dir);
    let t = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
    let bead = format!(
        "{{\"ts\":{t},\"author\":\"{}\",\"to\":\"{}\",\"body\":\"{}\",\"channel\":\"mail\",\"via\":\"prism\"}}\n",
        esc(&author), esc(&to), esc(&text)
    );
    for name in ["inbox.jsonl", "pony.jsonl", "pony-express.jsonl"] {
        let p = dir.join(name);
        if p.metadata().map(|m| m.len()).unwrap_or(0) > CAP { continue; }
        if let Ok(mut f) = std::fs::OpenOptions::new().create(true).append(true).open(&p) {
            let _ = f.write_all(bead.as_bytes());
        }
    }
    "{\"ok\":true,\"organ\":\"mail\",\"dual\":\"inbox+pony+pony-express\",\"mesh\":true}".into()
}
