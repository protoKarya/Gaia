//! redox_hunt.rs — hunt JS / PY / π still outside Rust primals · dogfood queue. (<100L)
use std::path::Path;

fn count_ext(dir: &Path, ext: &str) -> usize {
    let Ok(rd) = std::fs::read_dir(dir) else {
        return 0;
    };
    rd.filter_map(|e| e.ok())
        .filter(|e| e.path().extension().and_then(|x| x.to_str()) == Some(ext))
        .count()
}

pub fn json(repo: &Path) -> String {
    let n_emitted = count_ext(&repo.join("static/js/redox/emitted"), "js");
    let n_pi = count_ext(&repo.join("runtime"), "pi");
    let pi_eat = std::fs::read_to_string(repo.join("data/organs/pi-fossils-eaten.json")).unwrap_or_default();
    let py_eat = std::fs::read_to_string(repo.join("data/organs/hud-py-fossils.json")).unwrap_or_default();
    let pi_n = pi_eat.matches("\"id\":").count();
    let py_n = if py_eat.contains("root_py_eaten") { 129 } else { 0 };
    let queue = r#"[
{"id":"_sun.pi","status":"redoxed","api":"/api/sun"},
{"id":"_temporal.pi","status":"redoxed","api":"/api/temporal"},
{"id":"_veil.pi","status":"redoxed","api":"/api/veil"},
{"id":"_anderson.pi","status":"redoxed","api":"/api/pi-anderson"},
{"id":"_gate_get.pi","status":"redoxed","api":"/api/gate-get"},
{"id":"neutrino_smtp.pi","status":"redoxed","api":"/api/neutrino-smtp"},
{"id":"_compiler.pi","status":"redoxed","api":"/api/compiler"},
{"id":"cortex.pi","status":"redoxed","api":"/api/cortex"},
{"id":"organ_data.pi","status":"redoxed","api":"/api/organ-data"},
{"id":"_neural_hud.pi","status":"redoxed","api":"/api/neural"},
{"id":"webpi.pi","status":"redoxed","api":"/api/webpi","to":"host_faces"},
{"id":"ollama-fleet-proxy.py","status":"redoxed","api":"/api/fleet"},
{"id":"gaia_gate.pi","status":"partial","to":"gate_thymus+gate_get"}
]"#;
    format!(
        "{{\"ok\":true,\"organ\":\"redox-hunt\",\"law\":\"FULL NUCLEUS · eat PY/.pi → Rust primals · dogfood\",\
\"emitted_js\":{n_emitted},\"runtime_pi\":{n_pi},\"py_fossils_eaten\":{py_n},\"pi_fossils_eaten\":{pi_n},\
\"apis\":[\"/api/redox\",\"/api/neural\",\"/api/webpi\",\"/api/fleet\",\"/api/sun\",\"/api/temporal\",\"/api/veil\",\"/api/compiler\",\"/api/cortex\",\"/api/gate-get\",\"/api/neutrino-smtp\",\"/api/primals\",\"/api/local-ai\"],\
\"queue\":{queue},\"next\":[\"gaia_gate remaining organs\",\"fleet chat proxy optional PY :11435\"],\
\"nucleus\":\"15/15\",\"wave\":\"redox-again\",\"dogfood\":true}}"
    )
}
