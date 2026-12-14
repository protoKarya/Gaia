//! session_auth.rs — WAN/LAN trust boundary for private HUD mouths.

use std::net::IpAddr;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Trust {
    Loopback,
    Lan,
    Wan,
}

pub fn classify(peer: Option<IpAddr>, host: &str) -> Trust {
    let local_host = host.starts_with("127.")
        || host == "localhost"
        || host == "gaia"
        || host == "gaia.home"
        || host == "gaia.local"
        || host.ends_with(".gaia")
        || host.starts_with("hud.gaia");
    match peer {
        Some(ip) if ip.is_loopback() || local_host => Trust::Loopback,
        Some(IpAddr::V4(v4)) if v4.is_private() || v4.is_link_local() => Trust::Lan,
        Some(IpAddr::V6(v6)) if v6.is_unique_local() || v6.is_unicast_link_local() => Trust::Lan,
        _ if local_host => Trust::Loopback,
        _ => Trust::Wan,
    }
}

/// Loopback/LAN trusted. WAN needs GAIA_MCP_TOKEN or GAIA_SESSION_TOKEN.
pub fn is_authed(trust: Trust, query: &str, authz: &str) -> bool {
    if matches!(trust, Trust::Loopback | Trust::Lan) {
        return true;
    }
    let tok = std::env::var("GAIA_SESSION_TOKEN")
        .or_else(|_| std::env::var("GAIA_MCP_TOKEN"))
        .unwrap_or_default();
    !tok.is_empty() && (authz.ends_with(&tok) || query.contains(&format!("access_token={tok}")))
}

pub fn deny_private(organ: &str) -> String {
    crate::agent_manifest::unavailable(
        organ,
        "WAN private surface requires Authorization Bearer token",
        "session_auth",
        "set GAIA_SESSION_TOKEN or use LAN/loopback",
    )
}

pub fn auth_rule() -> &'static str {
    "loopback+LAN open · WAN Bearer GAIA_SESSION_TOKEN|GAIA_MCP_TOKEN · discovery≠authorization"
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::net::{Ipv4Addr, Ipv6Addr};

    #[test]
    fn wan_without_token_is_denied() {
        let trust = classify(Some(IpAddr::V4(Ipv4Addr::new(8, 8, 8, 8))), "example.com");
        assert_eq!(trust, Trust::Wan);
        assert!(!is_authed(trust, "", ""));
        let denied = deny_private("gaia-session");
        assert!(denied.contains("capability_unavailable"));
    }

    #[test]
    fn loopback_and_lan_stay_open() {
        assert_eq!(classify(Some(IpAddr::V4(Ipv4Addr::LOCALHOST)), "example.com"), Trust::Loopback);
        assert!(is_authed(Trust::Lan, "", ""));
        assert_eq!(
            classify(Some(IpAddr::V4(Ipv4Addr::new(192, 168, 4, 114))), "192.168.4.114"),
            Trust::Lan
        );
        assert_eq!(
            classify(Some(IpAddr::V6(Ipv6Addr::LOCALHOST)), "example.com"),
            Trust::Loopback
        );
    }
}
