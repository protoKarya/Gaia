//! neutrino_smtp.rs — eaten runtime/neutrino_smtp.pi status face · SMTP stays daemon (<90L)
use std::path::Path;

fn count_new(repo: &Path, box_name: &str) -> usize {
    std::fs::read_dir(repo.join("mail").join(box_name).join("new"))
        .ok()
        .map(|rd| rd.count())
        .unwrap_or(0)
}

fn exists(p: &str) -> bool {
    Path::new(p).is_file()
}

pub fn json(repo: &Path) -> String {
    let le = exists("/home/eastgate/.config/letsencrypt/live/primals.eco/fullchain.pem");
    let self_cert = exists("/opt/Gaia/certs/gaia-server.pem");
    let pony = repo.join("data/neutron/pony-express.jsonl").is_file();
    let mail_log = repo.join("data/neutron/mail-log.jsonl").is_file();
    let gaia_n = count_new(repo, "gaia_at_primals.eco");
    let ops_n = count_new(repo, "ops_at_primals.eco");
    format!(
        "{{\"ok\":true,\"organ\":\"neutrino-smtp\",\"legacy\":\"runtime/neutrino_smtp.pi\",\"redox\":\"gaia-hud-rs/neutrino_smtp.rs + mail_prism + pony\",\"eaten\":true,\
\"law\":\"Mail is electron transfer · SMTP=redox · TLS=membrane · sealed bag never on WAN\",\
\"hostname\":\"mail.primals.eco\",\"domains\":[\"primals.eco\",\"gaia.primals.eco\",\"nestgate.io\"],\
\"ports\":{{\"smtp\":25,\"smtps\":465,\"submission\":587}},\
\"tls\":{{\"letsencrypt\":{le},\"self_signed\":{self_cert}}},\
\"inbox\":{{\"gaia\":{gaia_n},\"ops\":{ops_n}}},\
\"pony_express\":{pony},\"mail_log\":{mail_log},\
\"apis\":[\"/api/mail\",\"/api/pony\",\"/api/neutron\",\"/api/neutrino-smtp\"],\
\"daemon\":\"neutrino_smtp.pi may still bind :25/:465/:587 · HUD owns the face\",\
\"dogfood\":true,\"depend\":\"gaia-hud-rs face · pi daemon until Rust SMTP lands\"}}"
    )
}
