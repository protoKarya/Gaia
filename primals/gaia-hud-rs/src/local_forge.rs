//! local_forge.rs — meld Comfy+WebUI-Forge+Ollama tissue · libre LOCAL Gaia AI (<100L)
use std::path::Path;

fn count_files(dir: &Path) -> usize {
    let Ok(rd) = std::fs::read_dir(dir) else { return 0 };
    rd.filter_map(|e| e.ok()).filter(|e| e.path().is_file()).count()
}

pub fn json(repo: &Path) -> String {
    let freed = repo.join("data/local-ai/freed/manifest.json").is_file();
    let map = repo.join("data/local-ai/comfy-node-map.json").is_file();
    let forge = std::fs::read_to_string(repo.join("data/local-ai/webui-forge.json")).unwrap_or_default();
    let forge_ok = forge.trim().starts_with('{');
    let paint_n = count_files(&repo.join("paintings"));
    let static_n = count_files(&repo.join("static/paintings"));
    let gut_n = count_files(&repo.join("data/gut/images"));
    format!(
        "{{\"ok\":true,\"organ\":\"local-forge\",\"law\":\"Restrictions ALWAYS come from API providers · LOCAL silicon = full freedom of movement\",\
\"gate\":\"polaris\",\"dogfood\":true,\
\"mouths\":{{\
\"biomeGate\":{{\"url\":\"http://192.168.4.114:11434/v1\",\"role\":\"HEART · HUD AI backend\",\"priority\":0}},\
\"fleet\":{{\"url\":\"http://127.0.0.1:11435/v1\",\"role\":\"water fleet → heart first\"}},\
\"ollama\":{{\"url\":\"http://127.0.0.1:11434/v1\",\"role\":\"desk fallback\"}},\
\"comfy\":{{\"url\":\"http://127.0.0.1:8188\",\"role\":\"graph pixels · video\"}},\
\"forge\":{{\"url\":\"http://127.0.0.1:7860\",\"sdapi\":\"/sdapi/v1\",\"role\":\"WebUI Forge\",\"wire\":\"runtime/local-ai-forge-wire.ps1\"}},\
\"llamacpp\":{{\"url\":\"http://127.0.0.1:8741/v1\",\"role\":\"GGUF\"}}\
}},\
\"images\":{{\"paintings\":{paint_n},\"static\":{static_n},\"gut\":{gut_n},\"freed\":{freed},\"comfy_input\":\"gaia-paintings\",\"forge_input\":\"webui/inputs/gaia-paintings\"}},\
\"tissue_mix\":{{\"code\":\"gaia-tissue-code:2026-12-05\",\"heart\":\"gaia-tissue-heart:2026-12-05\",\"cortex\":\"gaia-tissue-cortex:2026-11-13\",\"reason\":\"gaia-tissue-reason:2026-11-13\"}},\
\"hud_ai\":{{\"backend\":\"biomeGate\",\"base_url\":\"http://127.0.0.1:11435/v1\",\"heart\":\"http://192.168.4.114:11434\",\"model\":\"gaia-tissue-code:2026-12-05\"}},\
\"cursor_cutover\":{{\"ready_text\":true,\"base_url\":\"http://127.0.0.1:11435/v1\",\"api_key\":\"ollama\",\"model\":\"gaia-tissue-code:2026-12-05\",\"pixels\":\"Comfy or Forge — not Cursor cloud\"}},\
\"node_map\":{map},\"forge_catalog\":{forge_ok},\
\"scripts\":[\"runtime/local-ai-boot.ps1\",\"runtime/local-ai-forge-wire.ps1\",\"runtime/local-ai-free-paintings.ps1\",\"runtime/local-ai-comfy-status.ps1\"],\
\"depend\":\"4 LOCAL mouths · redox into Gaia · no cloud veil\"}}"
    )
}
