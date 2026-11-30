//! gut_sphincter.rs — Second mouth redoxed: MOUTH /mcp · PYLORUS gate · ANUS RSS spine · TOR pore (<100L).

use crate::json_min::esc;
use crate::senses_world::solar_coords;

const ONION: &str = "http://iqwvbmlgvoiilj2hr43anj2keseao2lptquad36je5p5p2etw5e3riid.onion";
const SRC: &str = "https://nestgate.io";
const MOUTH: &str = "https://nestgate.io/mcp";
const ANUS: &str = "https://water.primals.eco/";

fn item(title: &str, link: &str, guid: &str, desc: &str) -> String {
    format!(
        "<item><title>{}</title><link>{}</link><guid isPermaLink=\"false\">{}</guid><description>{}</description></item>\n",
        esc(title), esc(link), esc(guid), esc(desc)
    )
}

pub fn build_gut_json() -> String {
    let (_, utc, _, _, beats, breaths) = solar_coords();
    format!(
        "{{\"ok\":true,\"utc\":\"{utc}\",\"bpm\":72,\"beats\":{beats},\"breaths\":{breaths},\
\"law\":\"HUD is the unified face · nestgate.io is the source · RSS torus pore spine · gossip · never iframe\",\
\"source\":\"{SRC}\",\"hud\":\"https://hud.primals.eco/senses\",\
\"mouth\":{{\"organ\":\"oral\",\"path\":\"/mcp\",\"url\":\"{MOUTH}\",\"role\":\"ingest · nestgate source\"}},\
\"pylorus\":{{\"organ\":\"torus-tube\",\"path\":\"https://nestgate.io/\",\"role\":\"TRANS ↺ · what leaves the stomach\"}},\
\"anus\":{{\"organ\":\"rss-spine\",\"path\":\"/rss\",\"url\":\"https://nestgate.io/rss\",\"release\":\"{ANUS}\",\"role\":\"efferent pulse · catch & release\"}},\
\"pore\":{{\"organ\":\"tor\",\"url\":\"{ONION}/mcp\",\"role\":\"alternate ion channel · nestgate pore\"}},\
\"not\":\"HUD does not serve nestgate chrome · they gossip\"}}"
    )
}

pub fn build_spine_rss() -> String {
    let (_, utc, _, _, beats, _) = solar_coords();
    let mut items = String::new();
    items.push_str(&item("MOUTH · gaia_pulse", MOUTH, "tool-gaia_pulse", "Public MCP tool on the oral sphincter"));
    items.push_str(&item("MOUTH · gaia_systems", MOUTH, "tool-gaia_systems", "15 primals probe"));
    items.push_str(&item("MOUTH · gaia_paintings", MOUTH, "tool-gaia_paintings", "365 ectoderm gallery"));
    items.push_str(&item("PYLORUS · write tools gated", MOUTH, "pylorus-token", "touch_gaia ask_gaia lub_dub need GAIA_MCP_TOKEN or loopback"));
    items.push_str(&item("ANUS · catch & release", ANUS, "anus-water", "Uncollapsed paths leave as water.primals.eco"));
    items.push_str(&item("TOR PORE · onion /mcp", &format!("{ONION}/mcp"), "pore-onion-mcp", "Second mouth redoxed into the hidden pore, not :9471"));
    items.push_str(&item(&format!("lub-DUB {utc} · {beats} beats"), "https://nestgate.io/", "pulse-now", "RSS spine tick · nestgate is the source"));
    format!(
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?><rss version=\"2.0\" xmlns:atom=\"http://www.w3.org/2005/Atom\"><channel>\
<title>nestgate.io spine · mouth MCP · torus pylorus · anus RSS · tor pore</title>\
<link>https://nestgate.io/rss</link>\
<atom:link href=\"https://nestgate.io/rss\" rel=\"self\" type=\"application/rss+xml\"/>\
<description>HUD is the unified face. nestgate.io is the source. Spine is the feed. Pore is Tor. Gossip, never iframe.</description>\
<ttl>60</ttl><generator>nestgate spine · HUD gossips</generator>\
{items}</channel></rss>"
    )
}
