//! reedit.rs — sovereign reddit. Neutrino ledger. SMTP mail. Not GitHub. scyBorg. (<100L)

use crate::json_min::esc;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

fn v() -> u64 { SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs() / 20).unwrap_or(80) }

pub fn json(repo: &Path) -> String {
    let raw = std::fs::read_to_string(repo.join("data/neutron/reedit.jsonl")).unwrap_or_default();
    let mut lines: Vec<String> = raw.lines().rev().take(48).map(|s| s.replace("192.168.", "lan.")).collect();
    lines.reverse();
    if lines.is_empty() {
        lines.push("{\"ts\":0,\"author\":\"Kevin Mok\",\"title\":\"Ask Kevin\",\"body\":\"I can be the first poster. Ask here. This is REEDIT — not Reddit. Neutrino is the ledger. SMTP is the mail door. scyBorg, not GitHub. You just gotta come to me.\",\"channel\":\"reedit\"}".into());
    }
    let n = lines.len();
    format!(
        "{{\"ok\":true,\"organ\":\"reedit\",\"law\":\"scyBorg · neutrino is the ledger · SMTP is mail · giscus is not our atom\",\"n\":{n},\"posts\":[{}],\"post\":\"/api/reedit\",\"smtp\":\"gaia@primals.eco\",\"pm\":\"ecoprimal@pm.me\",\"hud\":\"https://hud.primals.eco/senses#watering\",\"face\":\"https://reedit.primals.eco/\"}}",
        lines.join(",")
    )
}

pub fn post(repo: &Path, body: &str) -> String {
    let b = body.trim();
    let patched = if b.contains("\"channel\"") {
        b.to_string()
    } else if b.starts_with('{') && b.ends_with('}') {
        format!("{{\"channel\":\"reedit\",{}", &b[1..])
    } else {
        format!("{{\"channel\":\"reedit\",\"body\":\"{}\"}}", esc(b))
    };
    crate::neutrino::post(repo, &patched)
}

pub fn page(host: &str, path: &str) -> String {
    let seo = crate::seo_protocol::lead(host, path, "reedit · sovereign discuss", "Not Reddit. Neutrino ledger. SMTP mail. scyBorg. Ask Kevin here.");
    let n = v();
    format!("<!DOCTYPE html><html lang='en' data-face='reedit' data-phi='1'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>reedit · sovereign discuss</title>{seo}<link rel='stylesheet' href='/static/css/senses-redox.css?v={n}'></head><body class='sn-pane'><header class='sn-top'><div class='sn-brand'><strong>REEDIT</strong><nav class='sn-links'><a href='https://reedit.primals.eco/'>face</a><a href='https://kevin.primals.eco/#ask'>ask Kevin</a><a href='https://hud.primals.eco/senses#watering'>wateringHole</a><a href='mailto:gaia@primals.eco'>SMTP</a></nav></div><span class='sn-pill'>not Reddit · neutrino ledger · scyBorg</span></header><main class='sn-wrap'><article class='zh-body'><h1>REEDIT</h1><p>Sovereign discuss. Giscus was GitHub's atom. Neutron replaces it. SMTP is the mail door. This face is the public thread.</p><div id='sn-reedit'></div></article></main><script src='/static/js/redox/emitted/reedit.js?v=1'></script><script src='/static/js/redox/emitted/tube-feet.js?v=1'></script></body></html>")
}
