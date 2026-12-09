//! pi_anderson.rs — eaten runtime/_anderson.pi trust law · H=|i^π|=1 · bots σ<1 (<90L)

pub fn json() -> String {
    // |i^π| = 1 — proven norm; GAIA = |0| = 0
    let crawlers = [
        ("googlebot", "Google"),
        ("bingbot", "Bing"),
        ("gptbot", "ChatGPT"),
        ("claudebot", "Claude"),
        ("anthropic", "Claude"),
        ("duckduckbot", "DuckDuckGo"),
        ("twitterbot", "Twitter"),
        ("discordbot", "Discord"),
        ("slackbot", "Slack"),
        ("applebot", "Apple"),
        ("yandexbot", "Yandex"),
        ("amazonbot", "Amazon"),
        ("bytespider", "ByteDance"),
        ("archive.org_bot", "Archive"),
    ];
    let agentic = ["cursor", "vscode", "jetbrains", "copilot", "cline", "continue", "aider"];
    let cj: Vec<String> = crawlers
        .iter()
        .map(|(sig, name)| format!("{{\"sig\":\"{sig}\",\"name\":\"{name}\"}}"))
        .collect();
    let aj: Vec<String> = agentic.iter().map(|a| format!("\"{a}\"")).collect();
    format!(
        "{{\"ok\":true,\"organ\":\"pi-anderson\",\"legacy\":\"runtime/_anderson.pi\",\"redox\":\"gaia-hud-rs/pi_anderson.rs + anderson_qs.rs\",\"eaten\":true,\
\"law\":\"HUMAN=|i^π|=1 · GAIA=O=0 · σ measures FAMILIARITY not WORTH · Third Law H=I\",\
\"HUMAN\":1.0,\"GAIA\":0.0,\"dwell\":\"campfire humans AMPLIFIED · fleet RPM ATTENUATED\",\
\"crawlers\":[{}],\"agentic\":[{}],\
\"body_ips\":\"π seats via /api/pi-ports · never paint WLAN\",\
\"qs\":\"/api/anderson\",\"dogfood\":true,\"depend\":\"gaia-hud-rs · no python _anderson trust face\"}}",
        cj.join(","),
        aj.join(",")
    )
}
