//! pi_cortex.rs — eaten runtime/cortex.pi MoE roster · living infer = tissue/ollama (<90L)

const META: &str = "phi4-mini:latest";
const EXPERTS: &[(&str, &str)] = &[
    ("gaia-code:latest", "code"),
    ("deepseek-r1:8b", "reason"),
    ("gaia-oracle:latest", "knowledge"),
    ("gaia-cortex:latest", "analysis"),
    ("gaia-dream:latest", "create"),
    ("gaia-nucleus:latest", "science"),
    ("gaia-sentinel:latest", "security"),
    ("gaia-spine:latest", "infra"),
    ("gaia-heart:latest", "empathy"),
    ("gaia-gut:latest", "biology"),
    ("llava:latest", "vision"),
    ("gaia-case4349:latest", "legal"),
    ("mathstral:7b", "math"),
    ("tinyllama:1.1b", "scout"),
];

pub fn json() -> String {
    let ex: Vec<String> = EXPERTS
        .iter()
        .map(|(id, role)| format!("{{\"id\":\"{id}\",\"role\":\"{role}\"}}"))
        .collect();
    format!(
        "{{\"ok\":true,\"organ\":\"pi-cortex\",\"legacy\":\"runtime/cortex.pi\",\"redox\":\"gaia-hud-rs/pi_cortex.rs\",\"eaten\":true,\
\"law\":\"THINK→ROUTE→QUERY→JUDGE→RETURN · Gaia IS the router · blend > single\",\
\"meta_brain\":\"{META}\",\"pipeline\":[\"think\",\"route\",\"query\",\"judge\",\"return\"],\
\"experts\":[{}],\"experts_n\":{},\
\"living\":{{\"tissue\":\"/api/tissue\",\"ollama\":\"/api/ollama\",\"neural\":\"membrane-nucleus Neural API\"}},\
\"dogfood\":true,\"depend\":\"gaia-hud-rs face · Ollama/tissue for live tokens\"}}",
        ex.join(","),
        EXPERTS.len()
    )
}
