//! detroit_bill.rs — PUBLIC TRIAD · wide body + tuebor shield · clutch graph explorer. (<120L)

pub fn json() -> String {
    const TRIAD: &str = "[{\"id\":\"detroit\",\"href\":\"https://detroit.primals.eco/\",\"card\":\"detroit · SEO\",\"role\":\"Cash for Kids 2 landing · wide body\"},\
{\"id\":\"publicRecord\",\"href\":\"https://github.com/defendDetroit/publicRecord\",\"card\":\"publicRecord\",\"role\":\"evidence · clone/verify · readable surface\"},\
{\"id\":\"defendDetroit\",\"href\":\"https://github.com/defendDetroit\",\"card\":\"defendDetroit\",\"role\":\"defense org · tuebor peptidoglycan shield\"}]";
    const BEATS: &str = "[{\"k\":\"RECORD\",\"v\":\"Cash for Kids 2 · public evidence library\",\"href\":\"https://detroit.primals.eco/\"},\
{\"k\":\"DEFEND\",\"v\":\"Tuebor · I will defend · peptidoglycan shield\",\"href\":\"https://tuebor.primals.eco/\"},\
{\"k\":\"THREAT\",\"v\":\"Under threat · PPO weaponization documented\",\"href\":\"https://detroit.primals.eco/analysis/under-threat/\"},\
{\"k\":\"CLONE\",\"v\":\"git clone · verify yourself · structure is the proof\",\"href\":\"https://github.com/defendDetroit/publicRecord\"},\
{\"k\":\"ORG\",\"v\":\"defendDetroit umbrella · publicRecord · tuebor · cash4kids\",\"href\":\"https://github.com/defendDetroit\"},\
{\"k\":\"WALK\",\"v\":\"readable surface walk · wide body → shield\",\"href\":\"https://hud.primals.eco/senses#detroit\"}]";
    const FACES: &str = "[\
{\"id\":\"detroit\",\"href\":\"https://detroit.primals.eco/\",\"card\":\"detroit live\"},\
{\"id\":\"publicRecord\",\"href\":\"https://github.com/defendDetroit/publicRecord\",\"card\":\"publicRecord\"},\
{\"id\":\"defendDetroit\",\"href\":\"https://github.com/defendDetroit\",\"card\":\"defendDetroit\"},\
{\"id\":\"tuebor\",\"href\":\"https://tuebor.primals.eco/\",\"card\":\"tuebor · peptidoglycan shield\"},\
{\"id\":\"clutch\",\"href\":\"https://detroit.primals.eco/#investigation-graph\",\"card\":\"clutch · detroit graph explorer\"},\
{\"id\":\"gorilla\",\"href\":\"https://gorilla.primals.eco/\",\"card\":\"gorilla · method\"},\
{\"id\":\"threat\",\"href\":\"https://detroit.primals.eco/analysis/under-threat/\",\"card\":\"under threat\"},\
{\"id\":\"enterprise\",\"href\":\"https://detroit.primals.eco/analysis/the-enterprise/\",\"card\":\"the enterprise\"},\
{\"id\":\"cash4kids\",\"href\":\"https://github.com/defendDetroit/cash4kids\",\"card\":\"cash4kids\"},\
{\"id\":\"blackbook\",\"href\":\"https://github.com/defendDetroit/blackbook\",\"card\":\"blackbook\"},\
{\"id\":\"kevin\",\"href\":\"https://kevin.primals.eco/\",\"card\":\"kevin · ME sibling\"},\
{\"id\":\"hud\",\"href\":\"https://hud.primals.eco/senses#detroit\",\"card\":\"HUD · surface walk\"},\
{\"id\":\"forgejo\",\"href\":\"https://github.com/defendDetroit/publicRecord\",\"card\":\"GitHub verify · Forgejo WAN pending\"},\
{\"id\":\"nestgate\",\"href\":\"https://nestgate.io/\",\"card\":\"nestgate · BODY\"}\
]";
    // wide BODY = detroit + publicRecord · SHIELD = tuebor peptidoglycan · CLUTCH = graph explorer on detroit
    const WALK: &str = "[\
{\"n\":0,\"zone\":\"door\",\"organ\":\"wide-body\",\"lab\":\"SEO door\",\"href\":\"https://detroit.primals.eco/\",\"note\":\"Cash for Kids 2 · enter the record\"},\
{\"n\":1,\"zone\":\"threat\",\"organ\":\"wide-body\",\"lab\":\"Under Threat\",\"href\":\"https://detroit.primals.eco/analysis/under-threat/\",\"note\":\"alarm · why the signal may go dark\"},\
{\"n\":2,\"zone\":\"pattern\",\"organ\":\"wide-body\",\"lab\":\"The Enterprise\",\"href\":\"https://detroit.primals.eco/analysis/the-enterprise/\",\"note\":\"RICO pattern · $60M+ · readable proof\"},\
{\"n\":3,\"zone\":\"network\",\"organ\":\"wide-body\",\"lab\":\"Network\",\"href\":\"https://detroit.primals.eco/network/\",\"note\":\"judges · operators · authorizers\"},\
{\"n\":4,\"zone\":\"evidence\",\"organ\":\"wide-body\",\"lab\":\"Evidence\",\"href\":\"https://detroit.primals.eco/evidence/\",\"note\":\"primary documents · cite everything\"},\
{\"n\":5,\"zone\":\"timeline\",\"organ\":\"wide-body\",\"lab\":\"Timeline\",\"href\":\"https://detroit.primals.eco/timeline/\",\"note\":\"when · order · causality\"},\
{\"n\":6,\"zone\":\"clone\",\"organ\":\"wide-body\",\"lab\":\"Clone / verify\",\"href\":\"https://github.com/defendDetroit/publicRecord\",\"note\":\"structure IS the proof · git clone\"},\
{\"n\":7,\"zone\":\"defend\",\"organ\":\"shield\",\"lab\":\"Tuebor · I will defend\",\"href\":\"https://tuebor.primals.eco/\",\"note\":\"peptidoglycan shield around detroit and defend organs\"},\
{\"n\":8,\"zone\":\"path\",\"organ\":\"tail\",\"lab\":\"Parents path\",\"href\":\"https://detroit.primals.eco/path/parents/\",\"note\":\"audience walk · same evidence\"},\
{\"n\":9,\"zone\":\"path\",\"organ\":\"tail\",\"lab\":\"Voters path\",\"href\":\"https://detroit.primals.eco/path/voters/\",\"note\":\"Wayne County · seats · judges\"},\
{\"n\":10,\"zone\":\"path\",\"organ\":\"tail\",\"lab\":\"Journalists path\",\"href\":\"https://detroit.primals.eco/path/journalists/\",\"note\":\"evidence package · cite dockets\"},\
{\"n\":11,\"zone\":\"path\",\"organ\":\"tail\",\"lab\":\"Attorneys path\",\"href\":\"https://detroit.primals.eco/path/attorneys/\",\"note\":\"RICO pattern · referrals\"},\
{\"n\":12,\"zone\":\"graph\",\"organ\":\"wide-body\",\"lab\":\"Clutch · explore graph\",\"href\":\"https://detroit.primals.eco/#investigation-graph\",\"note\":\"interactive graph explorer on the detroit site\"},\
{\"n\":13,\"zone\":\"body\",\"organ\":\"spine\",\"lab\":\"nestgate.io BODY\",\"href\":\"https://nestgate.io/\",\"note\":\"THROUGH · gossip · never iframe SKIN\"},\
{\"n\":14,\"zone\":\"skin\",\"organ\":\"spine\",\"lab\":\"HUD surface walk\",\"href\":\"https://hud.primals.eco/senses#detroit\",\"note\":\"readable surface on the organism\"}\
]";
    const BODY_TAIL: &str = "{\"law\":\"Gaia wide BODY = detroit+publicRecord readable surface · SHIELD = tuebor peptidoglycan around defend organs · CLUTCH = graph explorer on detroit · SKIN=HUD · BODY=nestgate\",\
\"wide_body\":[\"detroit.primals.eco\",\"publicRecord\",\"analysis\",\"network\",\"evidence\",\"timeline\",\"clutch graph explorer\"],\
\"shield\":[\"tuebor.primals.eco\",\"defendDetroit\",\"gorilla\",\"barry\",\"lansing\",\"publicRecord\"],\
\"tail\":[\"path/parents\",\"path/voters\",\"path/journalists\",\"path/attorneys\"],\
\"spine\":[\"nestgate.io\",\"hud.primals.eco/senses#detroit\"]}";
    format!(
        "{{\"ok\":true,\"organ\":\"detroit-billboard\",\"law\":\"detroit public triad · wide body + tuebor peptidoglycan shield · clutch graph explorer on detroit · ≤3 hops · sibling to kevin\",\
\"public_triad\":{TRIAD},\"outer_triad\":{TRIAD},\"beats\":{BEATS},\"faces\":{FACES},\
\"surface_walk\":{WALK},\"body_tail\":{BODY_TAIL},\
\"clone\":\"https://github.com/defendDetroit/publicRecord\",\"forgejo\":\"https://git.primals.eco/publicRecord/detroit\",\"forgejo_status\":\"WAN deep-link routing pending · Wave F F2 · use clone for verify\",\
\"hire\":{{\"open\":false,\"note\":\"This face is the public record · Kevin ME is kevin.primals.eco\"}},\
\"chiasm\":{{\"artisan\":\"This is the public record. Facts cited. Verify everything. Wide body reads. Tuebor shields. Clutch explores the graph.\",\"visitor\":\"You are walking the readable surface of Gaia. Clone it. Explore the graph on detroit.\"}}}}"
    )
}
