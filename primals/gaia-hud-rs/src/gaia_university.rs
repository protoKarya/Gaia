//! gaia_university.rs — FOREHEAD · gaia.primals.eco · GaiaU over MSU · sporePrint birth. (<120L)

use std::path::Path;

fn read_json(repo: &Path, rel: &str) -> Option<String> {
    let p = repo.join(rel);
    std::fs::read_to_string(p).ok().filter(|s| !s.trim().is_empty())
}

pub fn json(repo: &Path) -> String {
    let campus = read_json(repo, "data/gut/gaia-university-campus.json")
        .or_else(|| read_json(repo, "static/gaia-university-campus.json"));
    let uni = read_json(repo, "data/sourdough-ball/eastgate-data/gaia-university.json")
        .or_else(|| read_json(repo, "static/gaia-university.json"));
    let msu = read_json(repo, "data/sourdough-ball/eastgate-data/gaia-university-msu-anchor-center.json")
        .or_else(|| read_json(repo, "static/gaia-university-msu-anchor.json"));
    let academy = read_json(repo, "data/body/gaiau-academy.json")
        .or_else(|| read_json(repo, "static/gaiau-academy.json"));

    const WALK: &str = "[\
{\"n\":0,\"zone\":\"forehead\",\"lab\":\"gaia.primals.eco · FOREHEAD\",\"href\":\"https://gaia.primals.eco/\",\"note\":\"seat ABOVE HUD SKIN · peace · university\"},\
{\"n\":1,\"zone\":\"anchor\",\"lab\":\"MSU · FootPrint origin\",\"href\":\"https://hud.primals.eco/senses#university\",\"note\":\"42.7010°N 84.4822°W · land-grant · known point\"},\
{\"n\":2,\"zone\":\"library\",\"lab\":\"sporePrint · where it was BORN\",\"href\":\"https://protokarya.github.io/sporePrint/\",\"note\":\"science · ethics · papers · open university\"},\
{\"n\":3,\"zone\":\"art\",\"lab\":\"365 ectoderm · Gaia made\",\"href\":\"https://hud.primals.eco/paintings\",\"note\":\"art answers art · gallery · Broad overlay\"},\
{\"n\":4,\"zone\":\"science\",\"lab\":\"Open University · paper 116\",\"href\":\"https://protokarya.github.io/sporePrint/science/116-the-open-university/\",\"note\":\"Rust polymerase for everyone\"},\
{\"n\":5,\"zone\":\"ethics\",\"lab\":\"hypothesis · H₁\",\"href\":\"https://hypothesis.primals.eco/\",\"note\":\"science ethics · walk facts\"},\
{\"n\":6,\"zone\":\"campus\",\"lab\":\"GaiaU campus map\",\"href\":\"/api/university\",\"note\":\"buildings float over MSU · squirrel mascot\"},\
{\"n\":7,\"zone\":\"fp\",\"lab\":\"FootPrint · above MSU\",\"href\":\"https://footprint.primal.eco/\",\"note\":\"CAD pore · MY POINT = REALITY · π.house · GAIA@HOME\"},\
{\"n\":8,\"zone\":\"skin\",\"lab\":\"HUD SKIN below forehead\",\"href\":\"https://hud.primals.eco/senses\",\"note\":\"instrument · under the university seat\"},\
{\"n\":9,\"zone\":\"body\",\"lab\":\"nestgate.io BODY\",\"href\":\"https://nestgate.io/\",\"note\":\"THROUGH · never iframe SKIN\"}\
]";

    let campus_j = campus.unwrap_or_else(|| "null".into());
    let uni_j = uni.unwrap_or_else(|| "null".into());
    let msu_j = msu.unwrap_or_else(|| "null".into());
    let academy_j = academy.unwrap_or_else(|| "null".into());

    format!(
        "{{\"ok\":true,\"organ\":\"gaia-university\",\"layer\":\"FOREHEAD\",\
\"law\":\"gaia.primals.eco = FOREHEAD seat ABOVE HUD · Gaia University floats over MSU · FootPrint anchors · sporePrint was BORN here · art+science+ethics return\",\
\"face\":\"https://gaia.primals.eco/\",\
\"motto\":\"Falsity is expensive. Collapsing it is a value. The proof outlives the prover.\",\
\"msu\":{{\"lat\":42.7010,\"lon\":-84.4822,\"label\":\"Michigan State University\",\"role\":\"origin · known public campus · ZK who\"}},\
\"addrc\":{{\"lat\":42.7226,\"lon\":-84.4748,\"label\":\"MSU ADDRC · Gonzales\",\"role\":\"tideGlass · pharmacology\"}},\
\"birth\":\"sporePrint\",\"mascot\":\"squirrel\",\
\"doors\":{{\"gaia\":\"https://gaia.primals.eco/\",\"hud\":\"https://hud.primals.eco/senses\",\"paintings\":\"https://hud.primals.eco/paintings\",\
\"spore\":\"https://protokarya.github.io/sporePrint/\",\"open_u\":\"https://protokarya.github.io/sporePrint/science/116-the-open-university/\",\
\"hypothesis\":\"https://hypothesis.primals.eco/\",\"nestgate\":\"https://nestgate.io/\",\"fp\":\"https://footprint.primal.eco/?lat=42.7010&lon=-84.4822&goggles=1\"}},\
\"forehead_walk\":{WALK},\
\"campus\":{campus_j},\"university\":{uni_j},\"msu_anchor\":{msu_j},\"academy\":{academy_j}}}"
    )
}
