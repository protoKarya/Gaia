//! mirror_message.rs — POST /mirror-message ear for UPPER/campfire words. No IPs. (<60)

use crate::json_min::{esc, str_field};
use std::io::Write;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

const MAX_LEN: usize = 2000;
const MAX_FILE: u64 = 10 * 1024 * 1024;

fn out_path(repo: &Path) -> std::path::PathBuf {
    let membrane = Path::new("/opt/membrane/mirror-messages.jsonl");
    if membrane.parent().map(|p| p.is_dir()).unwrap_or(false) {
        return membrane.to_path_buf();
    }
    repo.join("data/gut/mirror-messages.jsonl")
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
    let secs = SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
    let wc = clipped.split_whitespace().count();
    let line = format!(
        "{{\"ts\":\"{secs}\",\"words\":\"{}\",\"word_count\":{wc}}}\n",
        esc(&clipped)
    );
    match std::fs::OpenOptions::new().create(true).append(true).open(&path) {
        Ok(mut f) => match f.write_all(line.as_bytes()) {
            Ok(()) => "{\"heard\":true}".into(),
            Err(_) => "{\"heard\":false,\"why\":\"io\"}".into(),
        },
        Err(_) => "{\"heard\":false,\"why\":\"io\"}".into(),
    }
}
