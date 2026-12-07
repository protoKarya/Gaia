//! desk_book.rs — KEYLESS human mouth. Speak friend. Agent zk on /api/relay. (<100L)

fn pub_key() -> String {
    for p in ["/opt/membrane/rustdesk/id_ed25519.pub", "/opt/membrane/id_ed25519.pub", "/opt/Gaia/data/zk-public/rustdesk.pub", "data/zk-public/rustdesk.pub"] {
        if let Ok(s) = std::fs::read_to_string(p) { let t = s.trim().to_string(); if !t.is_empty() { return t; } }
    }
    String::new()
}

pub fn json() -> String {
    let zk = crate::json_min::esc(&pub_key());
    format!("{{\"ok\":true,\"organ\":\"book\",\"law\":\"vanilla RustDesk · Gaia book is the addon · do not inject · remember\",\
\"fork\":\"fossil · protoKarya/amoeba · nested clone off Gaia git\",\
\"binary\":\"https://github.com/rustdesk/rustdesk/releases\",\
\"mouth\":\"relay.primals.eco\",\"alias\":\"beacon.primals.eco\",\
\"relay\":\"vanilla rustdesk-server hbbs/hbbr · grey DNS · never orange\",\
\"ring\":[\"golgiSydney\",\"golgiHetzner\",\"golgiVultrAtl\",\"golgiVultr\",\"golgiBody\"],\
\"share\":\"inner ring · ANY and ALL Willis plasmids are relays · KEYLESS human · DNS RR shares 21117 workload\",\
\"anyone\":true,\"pro_commensal\":true,\"keyless\":true,\"speak\":\"friend\",\"enter\":\"relay.primals.eco\",\
\"dns\":{{\"outer\":\"Willis :53 authoritative for the named mouth · not an open resolver\",\"inner\":\"LAN names stay on the lot · forward relay.primals.eco to Willis · never swallow primals.eco\",\"lan\":\"family punch on last-octets · no public DNS required\",\"public_a\":true,\"grey\":true}},\
\"human\":\"KEYLESS · named mouth · never type the blob · YOU ARE IN\",\
\"nat\":{{\"id\":\"relay.primals.eco:21116\",\"punch\":\"udp/21116\",\"relay\":\"relay.primals.eco:21117\",\"rendezvous\":\"tcp/21115\"}},\
\"key\":\"{zk}\",\"zk\":\"{zk}\",\"coat\":\"thymus immune mix · rate-limit NEW · ESTABLISHED welcome · named mouth is the passport · zk remainder is for agents · self is not food\",\
\"unlock\":\"Kevin starts a RustDesk session on each computer\",\
\"remember\":\"IDs live in the vanilla address book on that machine. Never git. Never USB. Never --config.\",\
\"parity\":\"even OUT · odd IN\",\
\"first\":[\
{{\"n\":1,\"id\":\"sporeGate\",\"octet\":\".3\",\"p\":\"odd\",\"face\":\"IN\",\"role\":\"eye\"}},\
{{\"n\":2,\"id\":\"eastGate\",\"octet\":\".244\",\"p\":\"even\",\"face\":\"OUT\",\"role\":\"overwatch peer\"}},\
{{\"n\":3,\"id\":\"northGate\",\"octet\":\".147\",\"p\":\"odd\",\"face\":\"IN\",\"role\":\"chair peer\"}},\
{{\"n\":4,\"id\":\"pixel\",\"octet\":\"grapheneGate\",\"p\":\"even\",\"face\":\"OUT\",\"role\":\"diamond lens\"}}\
],\
\"homes\":{{\"book\":\"https://hud.primals.eco/book\",\"relay\":\"https://hud.primals.eco/relay\",\"mouth\":\"https://relay.primals.eco/\",\"amoeba_fossil\":\"https://hud.primals.eco/amoeba\"}},\
\"password\":\"gate name lowercase · only if the peer asks · not stored in plasmids\"}}")
}

pub fn page(host: &str, path: &str) -> String {
    let seo = crate::seo_protocol::lead(host, path, "relay.primals.eco · speak friend · KEYLESS", "Put relay.primals.eco. YOU ARE IN. Humans never type the blob. Agents fetch zk.");
    format!("<!DOCTYPE html><html lang='en' data-face='human'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>relay.primals.eco · speak friend</title>{seo}<link rel='stylesheet' href='/static/css/senses-redox.css?v=25'></head><body class='sn-pane'><header class='sn-top'><div class='sn-brand'><strong>RELAY · SPEAK FRIEND</strong><nav class='sn-links'><a href='https://github.com/rustdesk/rustdesk/releases'>vanilla rustdesk ↗</a><a href='https://hud.primals.eco/book'>book</a><a href='https://hud.primals.eco/nest'>nest</a></nav></div><span class='sn-pill'>KEYLESS · YOU ARE IN</span></header><main class='sn-wrap'><article class='zh-body'><h1>relay.primals.eco</h1><p>Speak friend and enter. Put <code>relay.primals.eco</code> as ID server and relay. Leave Key empty. YOU ARE IN. Humans never type the blob. The zk remainder on <code>/api/relay</code> is a trust environment for agents. Password, if a peer asks, is the gate name lowercase.</p><p>Inner ring of Willis. ANY and ALL plasmids. Grey DNS. Thymus coat. Vanilla hbbs/hbbr. protoKarya/amoeba is fossil. First four: 1 sporeGate IN · 2 eastGate OUT · 3 northGate IN · 4 Pixel OUT.</p><div id='sn-desk-book'></div></article></main><script src='/static/js/redox/emitted/desk-book.js?v=4'></script><script src='/static/js/redox/emitted/tube-feet.js?v=2'></script></body></html>")
}
