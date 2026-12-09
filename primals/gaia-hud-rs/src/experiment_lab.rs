//! experiment_lab.rs — live labs catalog + queryable run ledger · every human interaction is a run (<100L)
use crate::json_min::{esc, f64_field, str_field};
use std::io::Write;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

const MAX_FILE: u64 = 64 * 1024 * 1024;
const MAX_BODY: usize = 256 * 1024;

fn runs_path(repo: &Path) -> std::path::PathBuf {
    repo.join("data/gut/experiment-runs.jsonl")
}
fn catalog_path(repo: &Path) -> std::path::PathBuf {
    repo.join("data/gut/live-labs.json")
}
fn now() -> u64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0)
}
fn ensure_parent(p: &Path) {
    if let Some(d) = p.parent() {
        let _ = std::fs::create_dir_all(d);
    }
}

/// Catalog of live labs + experiment notebooks (queryable roster).
pub fn catalog(repo: &Path) -> String {
    std::fs::read_to_string(catalog_path(repo)).unwrap_or_else(|_| {
        "{\"ok\":true,\"organ\":\"live-labs\",\"labs\":[],\"note\":\"seed data/gut/live-labs.json\"}".into()
    })
}

/// Tail of runs ledger as JSON array (newest first). `limit` capped 500.
pub fn list_runs(repo: &Path, limit: usize, lab: &str) -> String {
    let lim = limit.clamp(1, 500);
    let raw = std::fs::read_to_string(runs_path(repo)).unwrap_or_default();
    let mut lines: Vec<&str> = raw.lines().filter(|l| !l.trim().is_empty()).collect();
    if !lab.is_empty() {
        let needle = format!("\"lab\":\"{}\"", esc(lab));
        lines.retain(|l| l.contains(&needle) || l.contains(&format!("\"lab\": \"{}\"", lab)));
    }
    let n = lines.len();
    let start = n.saturating_sub(lim);
    let slice = &lines[start..];
    let body = slice.iter().rev().cloned().collect::<Vec<_>>().join(",");
    format!(
        "{{\"ok\":true,\"organ\":\"experiment-runs\",\"gate\":\"{}\",\"n\":{n},\"limit\":{lim},\"lab\":\"{}\",\"runs\":[{body}],\"post\":\"/api/experiments/runs\",\"catalog\":\"/api/experiments\",\"law\":\"every human interaction is a new experiment run\"}}",
        esc(&std::env::var("GAIA_GATE").unwrap_or_else(|_| "local".into())),
        esc(lab)
    )
}

/// Append one run. Body JSON: lab, kind, params, result, seed, source, interaction.
pub fn post_run(repo: &Path, body: &str) -> String {
    let clipped: String = body.chars().take(MAX_BODY).collect();
    let lab = str_field(&clipped, "lab").unwrap_or_else(|| "unknown".into());
    let kind = str_field(&clipped, "kind").unwrap_or_else(|| "interaction".into());
    let source = str_field(&clipped, "source").unwrap_or_else(|| "browser".into());
    let interaction = str_field(&clipped, "interaction").unwrap_or_else(|| "human".into());
    let seed = str_field(&clipped, "seed").unwrap_or_default();
    let run_id = str_field(&clipped, "id").unwrap_or_else(|| format!("run-{}-{}", now(), lab.chars().take(12).collect::<String>()));
    let params = str_field(&clipped, "params_json").unwrap_or_else(|| "{}".into());
    let result = str_field(&clipped, "result_json").unwrap_or_else(|| "{}".into());
    let secs = f64_field(&clipped, "seconds").unwrap_or(0.0);
    let path = runs_path(repo);
    ensure_parent(&path);
    if let Ok(meta) = std::fs::metadata(&path) {
        if meta.len() > MAX_FILE {
            return "{\"ok\":false,\"why\":\"full\"}".into();
        }
    }
    let ts = now();
    let gate = std::env::var("GAIA_GATE").unwrap_or_else(|_| "local".into());
    let line = format!(
        "{{\"id\":\"{}\",\"ts\":{ts},\"gate\":\"{}\",\"lab\":\"{}\",\"kind\":\"{}\",\"source\":\"{}\",\"interaction\":\"{}\",\"seed\":\"{}\",\"seconds\":{secs},\"params\":{},\"result\":{}}}\n",
        esc(&run_id),
        esc(&gate),
        esc(&lab),
        esc(&kind),
        esc(&source),
        esc(&interaction),
        esc(&seed),
        if params.trim_start().starts_with('{') { params } else { "{}".into() },
        if result.trim_start().starts_with('{') { result } else { "{}".into() }
    );
    match std::fs::OpenOptions::new().create(true).append(true).open(&path) {
        Ok(mut f) => {
            if f.write_all(line.as_bytes()).is_ok() {
                format!("{{\"ok\":true,\"heard\":true,\"id\":\"{}\",\"lab\":\"{}\",\"ts\":{ts},\"gate\":\"{}\"}}", esc(&run_id), esc(&lab), esc(&gate))
            } else {
                "{\"ok\":false,\"why\":\"write\"}".into()
            }
        }
        Err(_) => "{\"ok\":false,\"why\":\"open\"}".into(),
    }
}

/// Difference-first live face — preprint GPS dwells here · humans choose more when they see the spread.
pub fn page(repo: &Path) -> String {
    let cat = catalog(repo);
    let n_labs = cat.matches("\"id\":").count().max(cat.matches("\"slug\":").count());
    let runs = list_runs(repo, 40, "");
    let n_runs = f64_field(&runs, "n").unwrap_or(0.0) as u64;
    format!(
        "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>Live experiments · GPS preprint · see the difference</title>\
<link rel='stylesheet' href='/static/css/gaia-unify.css?v=exp4'>\
<link rel='stylesheet' href='/static/css/experiments-desk.css?v=4'></head>\
<body class='exp-desk' data-hud-ide='browser' data-experiment-lab='experiments' data-preprint='gps-zenodo'>\
<div class='exp-shell'>\
<p class='exp-kicker'>MESH · HEART biomeGate · SHALLOW Willis · PREPRINT LIVE</p>\
<h1>Live experiments</h1>\
<p class='exp-lead'>tideGlass One Health + GPS Zenodo <a href='https://doi.org/10.5281/zenodo.17653393'>10.5281/zenodo.17653393</a> — human·dog·cat then the kingdom. Every cell/skin pick is a run.</p>\
<div id='tideglass-kingdom' data-petal='tideglass-kingdom'></div>\
<div id='tideglass-redox' data-petal='tideglass-redox'></div>\
<div id='tideglass-gis' data-petal='tideglass-gis'></div>\
<div id='null-center-walk' data-petal='null-center-walk'></div>\
<div id='gps-preprint-lab' data-petal='gps-preprint-lab'></div>\
<p id='exp-meta' class='muted'>{n_labs} labs · {n_runs}+ runs</p>\
<p id='exp-status' class='muted'>loading…</p>\
<div class='exp-grid'>\
<aside id='exp-rail' aria-label='labs'></aside>\
<section>\
<div id='exp-hero'></div>\
<div class='exp-table-wrap'><table class='exp-table'><thead><tr>\
<th>cmp</th><th>run</th><th>kind</th><th>metric</th><th>seed</th><th>gate</th>\
</tr></thead><tbody id='exp-tbody'></tbody></table></div>\
<div id='exp-diff' class='exp-diff'></div>\
</section></div></div>\
<script src='/static/js/redox/emitted/viz-frame.js?v=1'></script>\
<script src='/static/js/redox/emitted/experiment-run-bridge.js?v=4'></script>\
<script src='/static/js/redox/emitted/tideglass-kingdom.js?v=2'></script>\
<script src='/static/js/redox/emitted/tideglass-redox.js?v=1'></script>\
<script src='/static/js/redox/emitted/tideglass-gis.js?v=2'></script>\
<script src='/static/js/redox/emitted/null-center-walk.js?v=1'></script>\
<script src='/static/js/redox/emitted/gps-preprint-lab.js?v=2'></script>\
<script src='/static/js/redox/emitted/experiments-desk.js?v=6'></script>\
</body></html>"
    )
}

/// Dedicated GPS / tideGlass face — preprint + One Health kingdom cell/skin surface.
pub fn gps_page(_repo: &Path) -> String {
    "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>tideGlass · One Health · GPS living experiments</title>\
<meta name='description' content='tideGlass One Health experiment surface — human dog cat then animal kingdom cell/skin types. GPS Zenodo 10.5281/zenodo.17653393'>\
<link rel='canonical' href='https://hud.primals.eco/gps'>\
<link rel='stylesheet' href='/static/css/gaia-unify.css?v=exp5'>\
<link rel='stylesheet' href='/static/css/experiments-desk.css?v=5'></head>\
<body class='exp-desk' data-hud-ide='browser' data-experiment-lab='tideglass' data-preprint='gps-zenodo' data-kingdom='1'>\
<div class='exp-shell'>\
<p class='exp-kicker'>TIDEGLASS · ONE HEALTH · GPS · ADDRC · GONZALES</p>\
<h1>tideGlass living experiments</h1>\
<p class='exp-lead'>Full surface: <b>human · dog · cat</b> first, then the animal kingdom. <b>GPS</b> = gene-sign · <b>GIS</b> = science footprint of skin·cells·species — explore + listen.</p>\
<div id='tideglass-kingdom' data-petal='tideglass-kingdom'></div>\
<div id='tideglass-redox' data-petal='tideglass-redox'></div>\
<div id='tideglass-gis' data-petal='tideglass-gis'></div>\
<div id='null-center-walk' data-petal='null-center-walk'></div>\
<div id='gps-preprint-lab' data-petal='gps-preprint-lab'></div>\
<p class='muted'><a href='/experiments'>← all live experiments</a> · <a href='#tideglass-gis'>science footprint</a> · <a href='https://kevin.primals.eco/'><b>I AM MY OWN NULL CENTER</b></a> · <a href='https://sporeprint.primals.eco/science/'>sporePrint science</a> · <a href='https://cogen.primals.eco/'>coGen</a> · <a href='https://hud.primals.eco/webb'>self walk</a></p>\
</div>\
<script src='/static/js/redox/emitted/viz-frame.js?v=1'></script>\
<script src='/static/js/redox/emitted/experiment-run-bridge.js?v=4'></script>\
<script src='/static/js/redox/emitted/tideglass-kingdom.js?v=2'></script>\
<script src='/static/js/redox/emitted/tideglass-redox.js?v=1'></script>\
<script src='/static/js/redox/emitted/tideglass-gis.js?v=2'></script>\
<script src='/static/js/redox/emitted/null-center-walk.js?v=1'></script>\
<script src='/static/js/redox/emitted/gps-preprint-lab.js?v=2'></script>\
</body></html>".into()
}
