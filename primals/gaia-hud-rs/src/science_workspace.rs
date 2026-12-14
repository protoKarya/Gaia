//! science_workspace.rs — reusable scientific work semantics (not four apps).
use std::path::Path;

pub fn json(repo: &Path) -> String {
    let rag = repo.join("data/gut/wave-h-lit-intel.json").is_file();
    let bio = repo.join("data/gut/wave-h-bioinfo.json").is_file();
    let chem = repo.join("data/gut/wave-h-pfas.json").is_file();
    let eval = repo.join("data/gut/wave-h-sci-eval.json").is_file();
    let wave_j = repo.join("data/gut/wave-j-cross-spring-deliverable.json").is_file();
    format!(
        "{{\"ok\":true,\"organ\":\"science-workspace\",\
\"law\":\"one workspace semantics · public corpus only · not accredited lab testing\",\
\"fields\":[\"question\",\"documents\",\"conversation\",\"methods\",\"workloads\",\"plots\",\"citations\",\"validation\",\"export\"],\
\"demos\":{{\
\"literature\":{{\"ready\":{rag},\"artifact\":\"/api/wave-h-lit\"}},\
\"bioinformatics\":{{\"ready\":{bio},\"artifact\":\"/api/wave-h-bioinfo\"}},\
\"analytical_chemistry\":{{\"ready\":{chem},\"disclaimer\":\"computational demonstration · not accredited laboratory testing\",\"artifact\":\"/api/wave-h-pfas\"}},\
\"sci_eval\":{{\"ready\":{eval},\"artifact\":\"/api/wave-h-eval\"}},\
\"wave_j_cross_spring\":{{\"ready\":{wave_j},\"artifact\":\"/api/wave-j-deliverable\",\"springs\":[\"wetSpring\",\"groundSpring\"],\"workload\":\"diversity×uncertainty×report\"}}\
}},\
\"springs\":\"GET /api/spring-capabilities\",\
\"gaia\":{{\"chat\":\"POST /api/gaia/chat\",\"session\":\"GET /api/gaia/session?id=\",\"surface\":\"GET /api/local-ai\",\"mesh\":\"GET /api/mesh-capabilities\",\"place\":\"POST /api/capability-place\",\"springs\":\"GET /api/spring-capabilities\"}}}}"
    )
}
