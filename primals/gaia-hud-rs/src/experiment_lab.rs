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
    let lab_raw = str_field(&clipped, "lab").unwrap_or_default();
    let lab = {
        let t = lab_raw.trim();
        if t.is_empty() || t == "—" {
            return "{\"ok\":false,\"why\":\"lab-required\",\"law\":\"refuse unknown/empty lab noise\"}".into();
        }
        t.to_string()
    };
    let kind = str_field(&clipped, "kind").unwrap_or_else(|| "interaction".into());
    let source = str_field(&clipped, "source").unwrap_or_else(|| "browser".into());
    let interaction = str_field(&clipped, "interaction").unwrap_or_else(|| "human".into());
    let seed = str_field(&clipped, "seed").unwrap_or_default();
    // Drop pure meta noise at the heart (page-open spam without params still allowed for real labs)
    if lab == "unknown" {
        return "{\"ok\":false,\"why\":\"lab-unknown\",\"law\":\"refuse unknown lab noise\"}".into();
    }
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
<p class='exp-kicker'>MESH · LiTHIUM SUITE · sporePrint THESIS · PREPRINT LIVE</p>\
<h1>Live experiments</h1>\
<p class='exp-lead'><a href='/lithium'><b>LiTHIUM</b></a> is the full applied suite on this desk — packages, Springs, and living sporePrint thesis. tideGlass + GPS Zenodo <a href='https://doi.org/10.5281/zenodo.17653393'>10.5281/zenodo.17653393</a> still dwell here.</p>\
<div id='lithium-lab' data-petal='lithium-lab'></div>\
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
<script src='/static/js/redox/emitted/aspect-stabilize.js?v=1'></script>\
<script src='/static/js/redox/emitted/chrome-wire.js?v=102'></script>\
<script src='/static/js/redox/emitted/viz-frame.js?v=1'></script>\
<script src='/static/js/redox/emitted/experiment-run-bridge.js?v=9'></script>\
<script src='/static/js/redox/emitted/lithium-lab.js?v=3'></script>\
<script src='/static/js/redox/emitted/tideglass-kingdom.js?v=3'></script>\
<script src='/static/js/redox/emitted/tideglass-redox.js?v=3'></script>\
<script src='/static/js/redox/emitted/tideglass-gis.js?v=3'></script>\
<script src='/static/js/redox/emitted/null-center-walk.js?v=1'></script>\
<script src='/static/js/redox/emitted/gps-preprint-lab.js?v=2'></script>\
<script src='/static/js/redox/emitted/experiments-desk.js?v=11'></script>\
</body></html>"
    )
}

/// LiTHIUM full suite living face — packages + spring probe + sporePrint thesis.
pub fn lithium_page(_repo: &Path) -> String {
    "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>LiTHIUM · living suite · sporePrint thesis</title>\
<meta name='description' content='LiTHIUM applied scientific suite on HUD — packages, Springs, sporePrint thesis chapters live'>\
<link rel='canonical' href='https://hud.primals.eco/lithium'>\
<link rel='stylesheet' href='/static/css/gaia-unify.css?v=exp6'>\
<link rel='stylesheet' href='/static/css/experiments-desk.css?v=8'></head>\
<body class='exp-desk' data-hud-ide='browser' data-experiment-lab='lithium-suite' data-preprint='lithium-suite' data-lithium='1'>\
<div class='exp-shell'>\
<p class='exp-kicker'>LiTHIUM · FULL SUITE · sporePrint THESIS · MESH</p>\
<h1>LiTHIUM living</h1>\
<p class='exp-lead'>Applied composition of Springs + primals — not a new science layer. Bring sporePrint pages and thesis chapters to life; stamp runs into the experiment ledger. <kbd>n</kbd>/<kbd>p</kbd> steps thesis chapters.</p>\
<div id='lithium-lab' data-petal='lithium-lab'></div>\
<div id='tideglass-redox' data-petal='tideglass-redox'></div>\
<p class='muted'><a href='/experiments'>← all live experiments</a> · <a href='/enzyme'>enzyme</a> · <a href='/barracuda'>barraCuda</a> · <a href='/gps'>GPS</a> · <a href='/lithium#page-science-CROSS_SPRING_EVIDENCE_MAP'>science map</a> · <a href='/sporeprint/'>sporePrint</a> · <a href='https://kevin.primals.eco/'><b>NULL CENTER</b></a></p>\
</div>\
<script src='/static/js/redox/emitted/aspect-stabilize.js?v=1'></script>\
<script src='/static/js/redox/emitted/chrome-wire.js?v=102'></script>\
<script src='/static/js/redox/emitted/viz-frame.js?v=1'></script>\
<script src='/static/js/redox/emitted/experiment-run-bridge.js?v=9'></script>\
<script src='/static/js/redox/emitted/lithium-lab.js?v=3'></script>\
<script src='/static/js/redox/emitted/tideglass-redox.js?v=3'></script>\
</body></html>".into()
}

/// Dedicated GPS / tideGlass face — LIVE experiment renders first · GIS/preprint secondary.
pub fn gps_page(_repo: &Path) -> String {
    "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>tideGlass · live experiment renders</title>\
<meta name='description' content='tideGlass living experiments — Numinous renders + GaiaViz ledger first. GPS gene-sign · science GIS secondary. Zenodo 10.5281/zenodo.17653393'>\
<link rel='canonical' href='https://hud.primals.eco/gps'>\
<link rel='stylesheet' href='/static/css/gaia-unify.css?v=exp5'>\
<link rel='stylesheet' href='/static/css/experiments-desk.css?v=6'></head>\
<body class='exp-desk' data-hud-ide='browser' data-experiment-lab='tideglass' data-preprint='gps-zenodo' data-kingdom='1' data-live-first='1'>\
<div class='exp-shell'>\
<p class='exp-kicker'>TIDEGLASS · LIVE RENDERS · EXPERIMENTS</p>\
<h1>tideGlass living experiments</h1>\
<p class='exp-lead'><b>Now</b> = live Numinous renders + GaiaViz from the experiment ledger. Kingdom / redox still here. <b>GIS footprint + GPS preprint</b> are secondary (not the first face). Earth FootPrint stays a separate organ.</p>\
<div id='tideglass-live' data-petal='tideglass-live'></div>\
<details class='tg-secondary' open>\
<summary>kingdom · redox · NULL CENTER</summary>\
<div id='tideglass-kingdom' data-petal='tideglass-kingdom'></div>\
<div id='tideglass-redox' data-petal='tideglass-redox'></div>\
<div id='null-center-walk' data-petal='null-center-walk'></div>\
</details>\
<details class='tg-secondary' id='tideglass-gis-wrap'>\
<summary>science GIS footprint · GPS preprint (secondary)</summary>\
<div id='tideglass-gis' data-petal='tideglass-gis'></div>\
<div id='gps-preprint-lab' data-petal='gps-preprint-lab'></div>\
</details>\
<p class='muted'><a href='/experiments'>desk</a> · <a href='/lithium'>LiTHIUM</a> · <a href='/enzyme'>enzyme</a> · <a href='/barracuda'>barraCuda</a> · <a href='#tideglass-gis-wrap'>science GIS</a> · <a href='https://kevin.primals.eco/'><b>NULL CENTER</b></a> · <a href='https://nestgate.io/play'>Numinous PLAY</a></p>\
</div>\
<script src='/static/js/redox/emitted/aspect-stabilize.js?v=1'></script>\
<script src='/static/js/redox/emitted/chrome-wire.js?v=112'></script>\
<script src='/static/js/redox/emitted/viz-frame.js?v=1'></script>\
<script src='/static/js/redox/emitted/experiment-run-bridge.js?v=9'></script>\
<script src='/static/js/redox/emitted/tideglass-live.js?v=2'></script>\
<script src='/static/js/redox/emitted/tideglass-kingdom.js?v=3'></script>\
<script src='/static/js/redox/emitted/tideglass-redox.js?v=3'></script>\
<script src='/static/js/redox/emitted/tideglass-gis.js?v=3'></script>\
<script src='/static/js/redox/emitted/null-center-walk.js?v=1'></script>\
<script src='/static/js/redox/emitted/gps-preprint-lab.js?v=2'></script>\
<style>.tg-secondary{margin:14px 0;background:#0b1218;border:1px solid #243040;border-radius:12px;padding:10px 14px;color:#9a958d}.tg-secondary>summary{cursor:pointer;color:#d4a574;font-weight:600;letter-spacing:.04em}.tg-secondary[open]>summary{margin-bottom:10px}</style>\
</body></html>".into()
}

/// Dedicated barraCuda Zenodo face — WGSL GPU engine living on mesh · tensors→shaders next.
pub fn barracuda_page(_repo: &Path) -> String {
    "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>barraCuda · Zenodo · WGSL living</title>\
<meta name='description' content='barraCuda vendor-agnostic GPU science engine — Zenodo 10.5281/zenodo.23600720 · 859 WGSL shaders · tensors as shaders next'>\
<link rel='canonical' href='https://hud.primals.eco/barracuda'>\
<link rel='stylesheet' href='/static/css/gaia-unify.css?v=exp5'>\
<link rel='stylesheet' href='/static/css/experiments-desk.css?v=5'></head>\
<body class='exp-desk' data-hud-ide='browser' data-experiment-lab='barracuda-zenodo' data-preprint='barracuda-zenodo'>\
<div class='exp-shell'>\
<p class='exp-kicker'>BARRACUDA · WGSL · ZENODO · MESH</p>\
<h1>barraCuda living preprint</h1>\
<p class='exp-lead'>Vendor-agnostic GPU science engine on the mesh. <b>Now</b> = Zenodo face dwellable on WAN. <b>Next</b> = ingest + remake ALL tensors in model Ds and AI as shaders.</p>\
<div id='barracuda-preprint-lab' data-petal='barracuda-preprint-lab'></div>\
<div id='tideglass-redox' data-petal='tideglass-redox'></div>\
<p class='muted'><a href='/experiments'>← desk</a> · <a href='/lithium'>LiTHIUM</a> · <a href='/gps'>GPS</a> · <a href='#tensors-as-shaders'>tensors→shaders</a> · <a href='https://doi.org/10.5281/zenodo.23600720'>DOI</a> · <a href='https://kevin.primals.eco/'><b>NULL CENTER</b></a></p>\
</div>\
<script src='/static/js/redox/emitted/aspect-stabilize.js?v=1'></script>\
<script src='/static/js/redox/emitted/chrome-wire.js?v=102'></script>\
<script src='/static/js/redox/emitted/viz-frame.js?v=1'></script>\
<script src='/static/js/redox/emitted/experiment-run-bridge.js?v=9'></script>\
<script src='/static/js/redox/emitted/barracuda-preprint-lab.js?v=4'></script>\
<script src='/static/js/redox/emitted/tideglass-redox.js?v=3'></script>\
</body></html>".into()
}

/// Dedicated P≠NP enzyme thesis face — generation≠verification living on mesh.
pub fn enzyme_page(_repo: &Path) -> String {
    "<!DOCTYPE html><html lang='en'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>P≠NP enzyme · generation≠verification living</title>\
<meta name='description' content='Generation-verification asymmetry · enzymes as physical evidence for P != NP · nest dogfood'>\
<link rel='canonical' href='https://hud.primals.eco/enzyme'>\
<link rel='stylesheet' href='/static/css/gaia-unify.css?v=exp5'>\
<link rel='stylesheet' href='/static/css/experiments-desk.css?v=8'></head>\
<body class='exp-desk' data-hud-ide='browser' data-experiment-lab='pnp-enzyme' data-preprint='pnp-enzyme'>\
<div class='exp-shell'>\
<p class='exp-kicker'>P≠NP · ENZYME · METHODOLOGY · MESH · LiTHIUM</p>\
<h1>Enzyme thesis living</h1>\
<p class='exp-lead'>Generation is harder than verification — enzymes + genome as physical evidence. <b>Now</b> = crown thesis dwellable on WAN. <b>Suite</b> = open in <a href='/lithium#thesis-enzyme'>LiTHIUM</a>. <b>Dogfood</b> = nest keeps AI-generate + compiler-verify asymmetry intact.</p>\
<div id='pnp-enzyme-lab' data-petal='pnp-enzyme-lab'></div>\
<div id='tideglass-redox' data-petal='tideglass-redox'></div>\
<p class='muted'><a href='/experiments'>← all live experiments</a> · <a href='/lithium'>LiTHIUM</a> · <a href='/barracuda'>barraCuda</a> · <a href='/gps'>GPS</a> · <a href='https://protokarya.github.io/sporePrint/methodology/p-np-enzyme-thesis/'>crown</a> · <a href='https://kevin.primals.eco/'><b>NULL CENTER</b></a></p>\
</div>\
<script src='/static/js/redox/emitted/aspect-stabilize.js?v=1'></script>\
<script src='/static/js/redox/emitted/chrome-wire.js?v=102'></script>\
<script src='/static/js/redox/emitted/viz-frame.js?v=1'></script>\
<script src='/static/js/redox/emitted/experiment-run-bridge.js?v=9'></script>\
<script src='/static/js/redox/emitted/pnp-enzyme-lab.js?v=1'></script>\
<script src='/static/js/redox/emitted/tideglass-redox.js?v=3'></script>\
</body></html>".into()
}
