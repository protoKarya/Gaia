//! detroit_bill.rs — PUBLIC TRIAD · detroit/publicRecord/defendDetroit · faces. (<100L)

pub fn json() -> String {
    const TRIAD: &str = "[{\"id\":\"detroit\",\"href\":\"https://detroit.primals.eco/\",\"card\":\"detroit · SEO\",\"role\":\"Cash for Kids 2 landing\"},\
{\"id\":\"publicRecord\",\"href\":\"https://github.com/defendDetroit/publicRecord\",\"card\":\"publicRecord\",\"role\":\"evidence · clone/verify\"},\
{\"id\":\"defendDetroit\",\"href\":\"https://github.com/defendDetroit\",\"card\":\"defendDetroit\",\"role\":\"defense org\"}]";
    const BEATS: &str = "[{\"k\":\"RECORD\",\"v\":\"Cash for Kids 2 · public evidence library\",\"href\":\"https://detroit.primals.eco/\"},\
{\"k\":\"DEFEND\",\"v\":\"Tuebor · I will defend · cross-protection\",\"href\":\"https://tuebor.primals.eco/\"},\
{\"k\":\"THREAT\",\"v\":\"Under threat · PPO weaponization documented\",\"href\":\"https://detroit.primals.eco/analysis/under-threat/\"},\
{\"k\":\"CLONE\",\"v\":\"git clone · verify yourself · structure is the proof\",\"href\":\"https://github.com/defendDetroit/publicRecord\"},\
{\"k\":\"ORG\",\"v\":\"defendDetroit umbrella · publicRecord · tuebor · cash4kids\",\"href\":\"https://github.com/defendDetroit\"}]";
    const FACES: &str = "[\
{\"id\":\"detroit\",\"href\":\"https://detroit.primals.eco/\",\"card\":\"detroit live\"},\
{\"id\":\"publicRecord\",\"href\":\"https://github.com/defendDetroit/publicRecord\",\"card\":\"publicRecord\"},\
{\"id\":\"defendDetroit\",\"href\":\"https://github.com/defendDetroit\",\"card\":\"defendDetroit\"},\
{\"id\":\"tuebor\",\"href\":\"https://tuebor.primals.eco/\",\"card\":\"tuebor · defend\"},\
{\"id\":\"clutch\",\"href\":\"https://clutch.primals.eco/\",\"card\":\"clutch · game\"},\
{\"id\":\"gorilla\",\"href\":\"https://gorilla.primals.eco/\",\"card\":\"gorilla · method\"},\
{\"id\":\"threat\",\"href\":\"https://detroit.primals.eco/analysis/under-threat/\",\"card\":\"under threat\"},\
{\"id\":\"enterprise\",\"href\":\"https://detroit.primals.eco/analysis/the-enterprise/\",\"card\":\"the enterprise\"},\
{\"id\":\"cash4kids\",\"href\":\"https://github.com/defendDetroit/cash4kids\",\"card\":\"cash4kids\"},\
{\"id\":\"blackbook\",\"href\":\"https://github.com/defendDetroit/blackbook\",\"card\":\"blackbook\"},\
{\"id\":\"kevin\",\"href\":\"https://kevin.primals.eco/\",\"card\":\"kevin · ME sibling\"},\
{\"id\":\"hud\",\"href\":\"https://hud.primals.eco/senses\",\"card\":\"HUD Earth\"},\
{\"id\":\"forgejo\",\"href\":\"https://git.primals.eco/publicRecord/detroit\",\"card\":\"Forgejo primary\"}\
]";
    format!(
        "{{\"ok\":true,\"organ\":\"detroit-billboard\",\"law\":\"detroit public triad · SEO door · evidence organ · defense org · ≤3 hops · sibling to kevin\",\
\"public_triad\":{TRIAD},\"outer_triad\":{TRIAD},\"beats\":{BEATS},\"faces\":{FACES},\
\"clone\":\"https://github.com/defendDetroit/publicRecord\",\"forgejo\":\"https://git.primals.eco/publicRecord/detroit\",\
\"hire\":{{\"open\":false,\"note\":\"This face is the public record · Kevin ME is kevin.primals.eco\"}},\
\"chiasm\":{{\"artisan\":\"This is the public record. Facts cited. Verify everything.\",\"visitor\":\"You are reading the record. Clone it. Walk the graph.\"}}}}"
    )
}
