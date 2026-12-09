//! kevin_bill.rs — ME billboard: OUTER TRIAD · WHY/WHAT/HOW/WHERE · faces · springs. Anti-secret. (<100L)

pub fn json() -> String {
    const TRIAD: &str = "[{\"id\":\"kevin\",\"href\":\"https://kevin.primals.eco/\",\"card\":\"ME landing · SEO\",\"role\":\"who/what/why/where\"},\
{\"id\":\"hud\",\"href\":\"https://hud.primals.eco/senses\",\"card\":\"HUD · Earth\",\"role\":\"instrument\"},\
{\"id\":\"water\",\"href\":\"https://water.primals.eco/\",\"card\":\"water · Old Faithful\",\"role\":\"GUT\"}]";
    const BEATS: &str = "[{\"k\":\"WHO\",\"v\":\"Kevin Mok · microbiologist · infantry · MS Data Science\",\"href\":\"https://kevin.primals.eco/#who\"},\
{\"k\":\"WHAT\",\"v\":\"science · thesis · sporePrint papers · reproduced numbers\",\"href\":\"https://thesis.primals.eco/\"},\
{\"k\":\"WHY\",\"v\":\"ethics · I am not free until my brother is freer than me\",\"href\":\"https://sporeprint.primals.eco/philosophy/\"},\
{\"k\":\"WHERE\",\"v\":\"two ~100-year houses in Lansing · wateringHole · Circle of Willis\",\"href\":\"https://hud.primals.eco/senses#watering\"},\
{\"k\":\"HOW\",\"v\":\"owned metal + syntheticChemistry springs · not a rented datacenter\",\"href\":\"https://kevin.primals.eco/#metal\"}]";
    const FACES: &str = "[\
{\"id\":\"kevin\",\"href\":\"https://kevin.primals.eco/\",\"card\":\"artisan ME\"},\
{\"id\":\"hud\",\"href\":\"https://hud.primals.eco/senses\",\"card\":\"HUD GIS\"},\
{\"id\":\"water\",\"href\":\"https://water.primals.eco/\",\"card\":\"Old Faithful\"},\
{\"id\":\"me\",\"href\":\"https://me.primals.eco/\",\"card\":\"visitor ME · you\"},\
{\"id\":\"hire\",\"href\":\"https://kevin.primals.eco/hire\",\"card\":\"Hire CV\"},\
{\"id\":\"spore\",\"href\":\"https://sporeprint.primals.eco/\",\"card\":\"sporePrint\"},\
{\"id\":\"thesis\",\"href\":\"https://thesis.primals.eco/\",\"card\":\"thesis\"},\
{\"id\":\"atlas\",\"href\":\"https://sporeprint.primals.eco/philosophy/\",\"card\":\"atlasHugged\"},\
{\"id\":\"kantheosis\",\"href\":\"https://kantheosis.primals.eco/\",\"card\":\"K-NOME\"},\
{\"id\":\"nest\",\"href\":\"https://hud.primals.eco/nest\",\"card\":\"composite · one home\"},\
{\"id\":\"book\",\"href\":\"https://hud.primals.eco/book\",\"card\":\"vanilla rustdesk · Gaia book\"},\
{\"id\":\"detroit\",\"href\":\"https://detroit.primals.eco/\",\"card\":\"public record\"},\
{\"id\":\"clutch\",\"href\":\"https://clutch.primals.eco/\",\"card\":\"the game\"},\
{\"id\":\"tuebor\",\"href\":\"https://tuebor.primals.eco/\",\"card\":\"I will defend\"},\
{\"id\":\"gorilla\",\"href\":\"https://gorilla.primals.eco/\",\"card\":\"methodology\"},\
{\"id\":\"hypothesis\",\"href\":\"https://hypothesis.primals.eco/\",\"card\":\"H₁\"},\
{\"id\":\"cogen\",\"href\":\"https://sporeprint.primals.eco/cogen/\",\"card\":\"coGen\"},\
{\"id\":\"kenshi\",\"href\":\"https://kenshi.primals.eco/\",\"card\":\"alt HUD\"},\
{\"id\":\"metaverse\",\"href\":\"https://metaverse.primals.eco/\",\"card\":\"amalgam HUD\"},\
{\"id\":\"reedit\",\"href\":\"https://reedit.primals.eco/\",\"card\":\"REEDIT · discuss\"},\
{\"id\":\"nestgate\",\"href\":\"https://nestgate.io/\",\"card\":\"TRANS\"},\
{\"id\":\"foot\",\"href\":\"https://footprint.primal.eco/\",\"card\":\"footPrint\"},\
{\"id\":\"museum\",\"href\":\"https://hud.primals.eco/museum\",\"card\":\"named cards\"},\
{\"id\":\"bestiary\",\"href\":\"https://hud.primals.eco/bestiary\",\"card\":\"animals\"},\
{\"id\":\"paintings\",\"href\":\"https://hud.primals.eco/paintings\",\"card\":\"365\"},\
{\"id\":\"primals\",\"href\":\"https://primals.eco/\",\"card\":\"microscope IN\"},\
{\"id\":\"primal\",\"href\":\"https://primal.eco/\",\"card\":\"telescope UP\"}\
]";
    const SPRINGS: &str = "[\
{\"id\":\"primalSpring\",\"how\":\"coordination\"},{\"id\":\"wetSpring\",\"how\":\"LTEE · breseq\"},\
{\"id\":\"neuralSpring\",\"how\":\"neural · AI\"},{\"id\":\"hotSpring\",\"how\":\"GPU heat\"},\
{\"id\":\"airSpring\",\"how\":\"ADS-B · air\"},{\"id\":\"groundSpring\",\"how\":\"geospatial\"},\
{\"id\":\"healthSpring\",\"how\":\"clinical\"},{\"id\":\"ludoSpring\",\"how\":\"game science\"},\
{\"id\":\"benchScale\",\"how\":\"lab CI\"},{\"id\":\"agentReagents\",\"how\":\"mise CD\"},{\"id\":\"rustChip\",\"how\":\"Akida · silicon\"}\
]";
    const ZK: &str = "[\
{\"id\":\"p79\",\"href\":\"https://hud.primals.eco/sporeprint/science/79_zk_np_solved/\",\"what\":\"ZK-SNARK · the membrane is the proof · come and see\"},\
{\"id\":\"p96\",\"href\":\"https://hud.primals.eco/sporeprint/science/96_shant_is_the_zk/\",\"what\":\"SHAN'T is the ZK · receptors that decline to fire\"},\
{\"id\":\"p61\",\"href\":\"https://hud.primals.eco/sporeprint/science/61_membrane_shares_all_zk_gaia/\",\"what\":\"membrane shares all · zkProof · Gaia is the boundary\"},\
{\"id\":\"bay\",\"href\":\"https://kevin.primals.eco/#bay\",\"what\":\"live bay · mitoBeacon ZK holding thesis + kantheosis\"}\
]";
    format!(
        "{{\"ok\":true,\"organ\":\"billboard\",\"law\":\"outer triad · kevin SEO door · hud Earth · water Faithful · anti-secret · no street · no phone\",\
\"who\":\"Kevin Mok\",\"outer_triad\":{TRIAD},\"beats\":{BEATS},\"faces\":{FACES},\"springs\":{SPRINGS},\"zk\":{ZK},\
\"h1\":{{\"href\":\"https://hypothesis.primals.eco/\",\"spore\":\"https://sporeprint.primals.eco/hypothesis/\",\"hud\":\"https://hud.primals.eco/senses#hypothesis\",\"live\":\"/api/hypothesis\",\"h0\":\"A perfect channel would kill creativity.\",\"h1\":\"Lossiness is the generative mechanism. NOAA is written exact. Mesh cookies are oral. i fills the gap.\"}},\
\"hire\":{{\"open\":true,\"come\":\"I am open to funding and work. You just gotta come to me.\",\"mail\":[\"gaia@primals.eco\",\"ecoprimal@pm.me\"],\"orcid\":\"https://orcid.org/0009-0004-2141-0321\",\"cv\":\"https://kevin.primals.eco/hire\"}},\
\"org\":\"https://github.com/syntheticChemistry\",\"watering\":{{\"hud\":\"https://hud.primals.eco/senses#watering\",\"repo\":\"https://github.com/ecoPrimals/wateringHole\",\"hugo\":\"https://hud.primals.eco/wateringhole\"}},\
\"reedit\":{{\"face\":\"https://reedit.primals.eco/\",\"api\":\"/api/reedit\",\"hud\":\"https://hud.primals.eco/senses#watering\",\"law\":\"scyBorg · neutrino ledger · SMTP mail · not giscus\"}},\
\"chiasm\":{{\"artisan\":\"I am Kevin. You are visiting. This billboard is my ME.\",\"visitor\":\"You are ME on this face. Kevin is YOU — the artisan across the table. Same table.\"}}}}"
    )
}
