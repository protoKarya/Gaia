//! self_walk.rs — prove-trio SELF WALKER · esotericWebb · invert INTO bag of holding.
//! Bag = DARK MATTER / GREY MATTER = INSIDE of the brain (Klein: small outside, vast inside).
//! Absolute locus unknown. Relations only. Reach → touch₁ (any anchor) → touch₂ (space between)
//! → touch₃ = what you seek. Infinite depth + sorting via relative frame. ≤3° = the touch triad.
//! Prior: STICKY_NOTE bag-of-holding · tube_feet ≤3 hops · detroit triad ≤3 hops.

use crate::json_min::esc;
use crate::nest_unify::clip_path;
use std::collections::{HashMap, HashSet, VecDeque};

#[derive(Clone, Copy)]
struct Node { id: &'static str, href: &'static str, mouth: &'static str, kind: &'static str, label: &'static str }

/// Bag of holding = grey/dark matter · brain INSIDE · Klein invert hub.
const BAG: Node = Node {
    id: "bag",
    href: "https://hud.primals.eco/webb",
    mouth: "IN",
    kind: "bag",
    label: "BAG · grey/dark matter · brain INSIDE",
};

const NODES: &[Node] = &[
    BAG,
    Node { id: "land", href: "https://primals.eco/", mouth: "IN", kind: "mouth", label: "LAND · primals.eco" },
    Node { id: "up", href: "https://primal.eco/", mouth: "UP", kind: "mouth", label: "UP · primal.eco telescope" },
    Node { id: "through", href: "https://nestgate.io/", mouth: "THROUGH", kind: "mouth", label: "THROUGH · nestgate BODY" },
    Node { id: "play", href: "https://nestgate.io/play", mouth: "THROUGH", kind: "organ", label: "PLAY · Numinous rooms" },
    Node { id: "dissolve", href: "https://hud.primals.eco/", mouth: "IN", kind: "skin", label: "DISSOLVE · HUD root" },
    Node { id: "senses", href: "https://hud.primals.eco/senses", mouth: "IN", kind: "skin", label: "HUD senses · GIS" },
    Node { id: "webb", href: "https://hud.primals.eco/webb", mouth: "IN", kind: "walker", label: "esotericWebb · self walker" },
    Node { id: "water", href: "https://water.primals.eco/", mouth: "IN", kind: "door", label: "water · Old Faithful" },
    Node { id: "kevin", href: "https://kevin.primals.eco/", mouth: "IN", kind: "door", label: "kevin · ME" },
    Node { id: "hire", href: "https://kevin.primals.eco/hire", mouth: "IN", kind: "door", label: "hire CV" },
    Node { id: "spore", href: "https://sporeprint.primals.eco/", mouth: "IN", kind: "science", label: "sporePrint" },
    Node { id: "hypothesis", href: "https://hypothesis.primals.eco/", mouth: "IN", kind: "science", label: "hypothesis · H₁" },
    Node { id: "cogen", href: "https://cogen.primals.eco/", mouth: "IN", kind: "science", label: "coGen" },
    Node { id: "thesis", href: "https://thesis.primals.eco/", mouth: "IN", kind: "science", label: "thesis" },
    Node { id: "philosophy", href: "https://sporeprint.primals.eco/philosophy/", mouth: "IN", kind: "science", label: "philosophy · atlas" },
    Node { id: "upper", href: "https://protokarya.github.io/sporePrint/", mouth: "UP", kind: "crown", label: "CROWN/MASK · github.io sporePrint" },
    Node { id: "detroit", href: "https://detroit.primals.eco/", mouth: "IN", kind: "door", label: "detroit · publicRecord" },
    Node { id: "tuebor", href: "https://tuebor.primals.eco/", mouth: "IN", kind: "door", label: "tuebor · I will defend" },
    Node { id: "gaia", href: "https://gaia.primals.eco/", mouth: "IN", kind: "door", label: "gaia · FOREHEAD" },
    Node { id: "fold", href: "https://hud.primals.eco/senses", mouth: "IN", kind: "fold", label: "Klein fold · HUD senses home (dedup hud.home)" },
    Node { id: "foot", href: "https://footprint.primals.eco/", mouth: "THROUGH", kind: "head", label: "FootPrint GIS · HEAD organ" },
    Node { id: "head", href: "https://nestgate.io/data/gut/head-totality.json", mouth: "THROUGH", kind: "head", label: "HEAD totality SoT" },
    Node { id: "paintings", href: "https://hud.primals.eco/paintings", mouth: "IN", kind: "skin", label: "365 paintings" },
    Node { id: "nest", href: "https://hud.primals.eco/nest", mouth: "IN", kind: "unify", label: "nest · composite" },
    Node { id: "api-rooms", href: "https://nestgate.io/api/rooms", mouth: "THROUGH", kind: "agent", label: "agent · /api/rooms" },
    Node { id: "api-self", href: "https://nestgate.io/api/self-walk", mouth: "THROUGH", kind: "agent", label: "agent · /api/self-walk" },
    Node { id: "llms", href: "https://primals.eco/llms.txt", mouth: "IN", kind: "agent", label: "llms.txt · agent map" },
];

/// Semantic edges (surface). Bag invert edges added in `all_edges`.
const SEMANTIC: &[(&str, &str)] = &[
    ("land", "water"), ("land", "kevin"), ("land", "spore"), ("land", "detroit"), ("land", "through"), ("land", "up"),
    ("land", "webb"), ("kevin", "hire"), ("spore", "hypothesis"), ("spore", "cogen"), ("spore", "thesis"),
    ("spore", "philosophy"), ("spore", "upper"), ("detroit", "tuebor"), ("through", "play"), ("through", "up"),
    ("dissolve", "land"), ("dissolve", "senses"), ("senses", "paintings"), ("senses", "fold"), ("senses", "play"),
    ("gaia", "fold"), ("through", "foot"), ("senses", "foot"), ("play", "foot"), ("upper", "senses"),
    ("through", "head"), ("senses", "head"), ("webb", "api-self"), ("webb", "api-rooms"), ("webb", "llms"), ("nest", "land"),
    ("hypothesis", "senses"), ("fold", "bag"), ("webb", "bag"), ("nest", "bag"), ("head", "bag"), ("foot", "bag"),
];

fn all_edges() -> Vec<(&'static str, &'static str)> {
    let mut e: Vec<(&str, &str)> = SEMANTIC.to_vec();
    // INVERT INTO BAG: every non-bag node ↔ bag → diameter ≤ 2 ≤ 3° freedom
    for n in NODES {
        if n.id != "bag" {
            e.push(("bag", n.id));
        }
    }
    e
}

fn path_of(href: &str) -> String {
    if let Some(i) = href.find("://") {
        let rest = &href[i + 3..];
        match rest.find('/') {
            Some(j) => clip_path(&rest[j..]),
            None => "/".into(),
        }
    } else {
        clip_path(href)
    }
}

fn node_json(n: &Node) -> String {
    let clipped = path_of(n.href);
    format!(
        "{{\"id\":\"{}\",\"href\":\"{}\",\"mouth\":\"{}\",\"kind\":\"{}\",\"label\":\"{}\",\"clipped\":\"{}\",\"prove\":{{\"loamSpine\":\"home\",\"rhizoCrypt\":\"{}\",\"sweetGrass\":\"credit\"}}}}",
        n.id, n.href, n.mouth, n.kind, esc(n.label), clipped, clipped
    )
}

fn adj() -> HashMap<&'static str, Vec<&'static str>> {
    let mut g: HashMap<&str, Vec<&str>> = HashMap::new();
    for n in NODES {
        g.entry(n.id).or_default();
    }
    for (a, b) in all_edges() {
        g.entry(a).or_default().push(b);
        g.entry(b).or_default().push(a);
    }
    g
}

fn bfs_max(g: &HashMap<&str, Vec<&str>>, start: &str) -> u32 {
    let mut dist: HashMap<&str, u32> = HashMap::new();
    let mut q = VecDeque::new();
    dist.insert(start, 0);
    q.push_back(start);
    let mut mx = 0u32;
    while let Some(u) = q.pop_front() {
        let d = dist[u];
        mx = mx.max(d);
        if let Some(ns) = g.get(u) {
            for &v in ns {
                if dist.contains_key(v) {
                    continue;
                }
                dist.insert(v, d + 1);
                q.push_back(v);
            }
        }
    }
    mx
}

/// Graph diameter (undirected). Must be ≤ 3.
fn diameter() -> (u32, bool, u32) {
    let g = adj();
    let mut seen = HashSet::new();
    let mut diam = 0u32;
    for n in NODES {
        if !seen.insert(n.id) {
            continue;
        }
        diam = diam.max(bfs_max(&g, n.id));
    }
    let ok = diam <= 3;
    (diam, ok, 3)
}

pub fn json() -> String {
    let edges = all_edges();
    let (diam, ok3, max_hop) = diameter();
    let nodes: String = NODES.iter().map(node_json).collect::<Vec<_>>().join(",");
    let edges_s: String = edges.iter().map(|(a, b)| format!("{{\"from\":\"{a}\",\"to\":\"{b}\"}}")).collect::<Vec<_>>().join(",");
    format!(
        "{{\"ok\":{ok},\"organ\":\"self-walk\",\"engine\":\"esotericWebb\",\
\"law\":\"≤3° freedom · bag=grey/dark matter (brain INSIDE) · relations not absolute locus · prove trio\",\
\"bag\":{{\"id\":\"bag\",\"href\":\"{}\",\"matter\":\"grey/dark\",\"role\":\"brain INSIDE\",\
\"law\":\"absolute position unknown · only relations · infinite depth via relative sort\",\
\"reach\":{{\"touch1\":\"ANYTHING you grab = first anchor\",\"touch2\":\"second object = space between the two\",\"touch3\":\"third = WHAT YOU ARE LOOKING FOR\"}},\
\"prior\":[\"wateringHole/publications/STICKY_NOTE_SOVEREIGN_IDENTITY.md\",\"tube_feet ≤3 hops\",\"detroit triad ≤3 hops\"]}},\
\"prove_trio\":{{\"loamSpine\":\"one home per view\",\"rhizoCrypt\":\"path clip+dedupe\",\"sweetGrass\":\"attribution braid\"}},\
\"mouths\":{{\"IN\":\"https://primals.eco/\",\"UP\":\"https://primal.eco/\",\"THROUGH\":\"https://nestgate.io/\"}},\
\"freedom\":{{\"max_hop\":{max_hop},\"diameter\":{diam},\"ok\":{ok3},\"meaning\":\"touch triad · 3° = find-by-relation\"}},\
\"n\":{},\"e\":{},\"nodes\":[{nodes}],\"edges\":[{edges_s}],\
\"faces\":{{\"human\":\"https://hud.primals.eco/webb\",\"agent\":\"https://hud.primals.eco/api/self-walk\",\"bag\":\"https://hud.primals.eco/webb\",\"llms\":\"https://primals.eco/llms.txt\"}}}}",
        BAG.href,
        NODES.len(),
        edges.len(),
        ok = if ok3 { "true" } else { "false" },
        ok3 = if ok3 { "true" } else { "false" }
    )
}

pub fn page() -> String {
    let (diam, ok3, _) = diameter();
    let pill = if ok3 {
        format!("≤3° · diameter {diam} · bag invert OK")
    } else {
        format!("BROKEN diameter {diam} > 3")
    };
    let mut by_mouth = String::new();
    by_mouth.push_str(&format!(
        "<section class='phi-card' style='margin:10px 0;border:1px solid #c084fc88;padding:12px'><h3 style='color:#e9d5ff'>BAG · GREY / DARK MATTER · brain INSIDE</h3>\
<p class='sn-kv'>We do <b>not</b> know where anything <i>is</i> — only where things are <b>in relation to each other</b>. Infinite depth + sorting.</p>\
<ol class='sn-kv' style='margin:8px 0 8px 1.2em;line-height:1.55'>\
<li><b>touch₁</b> — reach in, grab <i>anything</i> → first anchor</li>\
<li><b>touch₂</b> — second object → the space between the two</li>\
<li><b>touch₃</b> — third object = <b>what you are looking for</b></li></ol>\
<p class='sn-kv'>≤3° freedom = the touch triad. Every door ≤1 hop from the bag → any two ≤2°.</p>\
<a class='grx-vbtn active' href='{}'>{}</a>\
<a class='grx-vbtn' href='/api/self-walk'>reach JSON</a></section>",
        BAG.href,
        esc(BAG.label)
    ));
    for mouth in ["IN", "THROUGH", "UP"] {
        let mut pills = String::new();
        for n in NODES.iter().filter(|n| n.mouth == mouth && n.kind != "bag") {
            pills.push_str(&format!(
                "<a class='grx-vbtn' data-kind='{k}' href='{h}' title='{id} · via bag ≤2°'>{l}</a>",
                k = n.kind, h = n.href, id = n.id, l = esc(n.label)
            ));
        }
        by_mouth.push_str(&format!(
            "<section class='phi-card' style='margin:10px 0'><h3 style='color:#93c5fd;font-size:13px;letter-spacing:.08em'>{mouth}</h3><div class='phi-hire' style='display:flex;flex-wrap:wrap;gap:6px'>{pills}</div></section>"
        ));
    }
    let n = NODES.len();
    let e = all_edges().len();
    format!(
        "<!DOCTYPE html><html lang='en' data-face='human' data-organ='self-walk' data-bag='holding'><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>\
<title>esotericWebb · bag · grey matter · ≤3°</title>\
<meta name='description' content='Bag of holding = grey/dark matter, brain INSIDE. Find by relation: touch1 anchor, touch2 space, touch3 target. Absolute locus unknown.'>\
<link rel='canonical' href='https://hud.primals.eco/webb'><link rel='stylesheet' href='/static/css/senses-redox.css?v=53'></head>\
<body class='sn-pane' data-walker='self' data-matter='grey-dark'><header class='sn-top'><div class='sn-brand'><strong>🕸 BAG · GREY MATTER</strong>\
<nav class='sn-links'><a href='https://primals.eco/'>land</a><a href='https://nestgate.io/play'>PLAY</a><a href='/senses'>HUD</a>\
<a href='/api/self-walk'>agent JSON</a></nav></div><span class='sn-pill'>{pill}</span></header>\
<main class='sn-wrap' style='max-width:960px;margin:2vh auto;padding:16px'>\
<p class='sn-kv'><b>INVERT INTO THE BAG</b> · dark/grey matter · brain INSIDE · relations not coordinates. {n} nodes · {e} edges · diameter <code>{diam}</code>.</p>\
{by_mouth}\
<p class='sn-kv'>Science pull: <a href='/sporeprint/hypothesis/'>/sporeprint/hypothesis/</a> · clip · never DISSOLVE over badges.</p>\
</main><script src='/static/js/redox/emitted/chrome-wire.js?v=53'></script>\
<script src='/static/js/redox/emitted/hud-persistent-ide.js?v=53'></script>\
<script src='/static/js/redox/emitted/tube-feet.js?v=53'></script></body></html>"
    )
}

pub fn is_face(slug: &str) -> bool {
    matches!(
        slug,
        "webb" | "walk" | "walkers" | "self-walk" | "selfwalk" | "esotericwebb" | "esoteric-webb" | "self-walker" | "bag" | "holding" | "bag-of-holding"
    )
}
