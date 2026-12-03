//! mirror_message.rs — POST /mirror-message ear + hot-coal ember status. No IPs. (<90)

use crate::json_min::{esc, str_field};
use std::io::Write;
use std::path::{Path, PathBuf};
use std::sync::atomic::{AtomicU64, Ordering};
use std::time::{SystemTime, UNIX_EPOCH};

const MAX_LEN: usize = 2000;
const MAX_FILE: u64 = 10 * 1024 * 1024;
static LAST_EMBER: AtomicU64 = AtomicU64::new(0);

fn now_secs() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0)
}

fn out_path(repo: &Path) -> PathBuf {
    let membrane = Path::new("/opt/membrane/mirror-messages.jsonl");
    if membrane.parent().map(|p| p.is_dir()).unwrap_or(false) {
        return membrane.to_path_buf();
    }
    repo.join("data/gut/mirror-messages.jsonl")
}

fn ember_path(repo: &Path) -> PathBuf {
    let membrane = Path::new("/opt/membrane/campfire-ember.json");
    if membrane.parent().map(|p| p.is_dir()).unwrap_or(false) {
        return membrane.to_path_buf();
    }
    repo.join("data/campfire-ember.json")
}

/// Live coal status for /api/campfire · ready if banked within ~1h.
pub fn ember_status() -> String {
    let last = LAST_EMBER.load(Ordering::Relaxed);
    let age = now_secs().saturating_sub(last);
    let ready = last > 0 && age < 3600;
    let heat = if last == 0 { "cold" } else if age < 600 { "hot" } else if age < 3600 { "warm" } else { "ash" };
    format!("{{\"ready\":{ready},\"heat\":\"{heat}\",\"last_ts\":{last},\"age_s\":{age},\"law\":\"leave a coal · keep the fire ready\"}}")
}

fn bank_ember(repo: &Path, words: &str) {
    let secs = now_secs();
    LAST_EMBER.store(secs, Ordering::Relaxed);
    let path = ember_path(repo);
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    let coal = words.contains('🔥') || words.to_ascii_lowercase().contains("ember") || words.to_ascii_lowercase().contains("coal");
    let body = format!(
        "{{\"ts\":{secs},\"heat\":\"{}\",\"ready\":true,\"words\":\"{}\",\"law\":\"hot coal · keep campfires live\"}}\n",
        if coal { "hot" } else { "warm" },
        esc(&words.chars().take(120).collect::<String>())
    );
    let _ = std::fs::write(&path, &body);
    let _ = std::fs::write(repo.join("data/campfire-ember.json"), body.trim_end());
}

/// Receive anonymous words. Returns `{heard:true|false}` JSON.
pub fn receive(repo: &Path, body: &str) -> String {
    let words = str_field(body, "words").unwrap_or_default();
    let words = words.trim();
    if words.chars().count() < 2 {
        return "{\"heard\":false,\"why\":\"too-short\"}".into();
    }
    let clipped: String = words.chars().take(MAX_LEN).collect();
    let path = out_path(repo);
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    if let Ok(meta) = std::fs::metadata(&path) {
        if meta.len() > MAX_FILE {
            return "{\"heard\":false,\"why\":\"full\"}".into();
        }
    }
    let secs = now_secs();
    let wc = clipped.split_whitespace().count();
    let line = format!(
        "{{\"ts\":\"{secs}\",\"words\":\"{}\",\"word_count\":{wc}}}\n",
        esc(&clipped)
    );
    match std::fs::OpenOptions::new().create(true).append(true).open(&path) {
        Ok(mut f) => match f.write_all(line.as_bytes()) {
            Ok(()) => {
                bank_ember(repo, &clipped);
                "{\"heard\":true,\"ember\":\"banked\"}".into()
            }
            Err(_) => "{\"heard\":false,\"why\":\"io\"}".into(),
        },
        Err(_) => "{\"heard\":false,\"why\":\"io\"}".into(),
    }
}
