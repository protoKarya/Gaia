//! org_bone.rs — ecoPrimals org is the organism; primals+wateringHole+sporePrint+whitePaper are bone (<100L).

use std::path::Path;

pub fn build_org_bone_json(repo: &Path) -> String {
    let raw = std::fs::read_to_string(repo.join("data/zk-public/org-bone.json"))
        .unwrap_or_else(|_| "{\"ok\":false,\"error\":\"org-bone.json missing\"}".into());
    if raw.trim().starts_with('{') { raw } else { "{\"ok\":false}".into() }
}
