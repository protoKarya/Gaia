//! protist_mesh.rs — each gate is its own local. Inner maps LAN⟂WAN. footPrint → reality. (<100L)
use std::path::Path;
pub fn json(repo: &Path) -> String {
    let locals = std::fs::read_to_string(repo.join("data/zk-public/gate-local.json")).unwrap_or_else(|_| "{\"ok\":true,\"gates\":[]}".into());
    format!(
        r#"{{"ok":true,"organ":"mesh","law":"each gate is its own local. inner maps LAN (private) ⟂ WAN (public). footPrint maps those locals onto reality. WLAN never painted.",
"noaa":"backend to reality",
"footprint":{{"mouth":"https://footprint.primal.eco/","kind":"protist","role":"land-sign","tests":708,
"inner":{{"role":"this gate's local crust · public MSU campus · WLAN private","lives":"gardens/proto/footPrint","lat":42.726,"lon":-84.50,"zoom":8.6}},
"outer":{{"role":"WAN GIS · NOAA · public VPS as each WAN-gate's local","lives":"hud GIS","lat":20.0,"lon":20.0,"zoom":1.0}},
"sources":[{{"id":"osm","name":"OSM Overpass"}},{{"id":"regrid","name":"Regrid parcels"}},{{"id":"fema","name":"FEMA flood"}},{{"id":"usgs","name":"USGS 3DEP"}},{{"id":"nrcs","name":"NRCS soils"}},{{"id":"mi","name":"Michigan GIS"}},{{"id":"parks","name":"US+MI parks"}},{{"id":"kenshi-plate","name":"Kenshi plate bounty"}},{{"id":"water-flow","name":"WATER FLOW CAD"}},{{"id":"body-knn","name":"Body 3D KNN tetra"}},{{"id":"depth-height","name":"Depth+Height CAD"}},{{"id":"admin-nations","name":"Nations · states"}}],
"prints":[
{{"id":"uni-msu","label":"Gaia University · FOREHEAD over MSU","kind":"inner","lat":42.7010,"lon":-84.4822,"note":"FootPrint origin · sporePrint birth"}},
{{"id":"alexandria","label":"library.primals.eco · ABOVE ancient Library of Alexandria","kind":"written","lat":31.2008,"lon":29.9100,"note":"Museion crust · digital seat floats ABOVE · Eratosthenes"}},
{{"id":"addrc","label":"MSU ADDRC · Gonzales","kind":"inner","lat":42.7226,"lon":-84.4748}},
{{"id":"wells","label":"Wells Hall · Anderson-QS","kind":"inner","lat":42.7313,"lon":-84.4833}},
{{"id":"bean","label":"John Bean Building","kind":"inner","lat":42.7184,"lon":-84.5440,"ring":[[42.7196,-84.5456],[42.7196,-84.5424],[42.7172,-84.5424],[42.7172,-84.5456]]}},
{{"id":"capitol","label":"Michigan State Capitol","kind":"inner","lat":42.7335,"lon":-84.5553}},
{{"id":"stadium","label":"Spartan Stadium","kind":"inner","lat":42.728,"lon":-84.485}},
{{"id":"redcedar","label":"Red Cedar","kind":"inner","lat":42.724,"lon":-84.480}},
{{"id":"va","label":"golgiBody · VA local","kind":"outer","lat":38.748,"lon":-77.675}},
{{"id":"fsn","label":"golgiHetzner · FSN local","kind":"outer","lat":50.476,"lon":12.370}},
{{"id":"nrt","label":"golgiVultr · NRT local","kind":"outer","lat":35.676,"lon":139.650}},
{{"id":"atl","label":"golgiVultrAtl · ATL local","kind":"outer","lat":33.749,"lon":-84.388}},
{{"id":"syd","label":"golgiSydney · SYD local","kind":"outer","lat":-33.87,"lon":151.21}},
{{"id":"portal","label":"Grand Portal Point","kind":"watering","lat":46.5434,"lon":-86.3097}},
{{"id":"chapel","label":"Chapel Rock","kind":"watering","lat":46.5100,"lon":-86.2900}},
{{"id":"flint","label":"Flint","kind":"inner","lat":43.0125,"lon":-83.6875}},
{{"id":"mackinaw","label":"Mackinaw City","kind":"inner","lat":45.8686,"lon":-84.9553}},
{{"id":"sault","label":"Sault Ste. Marie","kind":"inner","lat":46.4953,"lon":-84.3456}}],
"anchors":[
{{"id":"detroit","href":"https://detroit.primals.eco/","lat":42.331,"lon":-83.046,"kind":"written"}},
{{"id":"tuebor","href":"https://tuebor.primals.eco/","lat":42.7335,"lon":-84.5553,"kind":"written"}},
{{"id":"clutch","href":"https://clutch.primals.eco/","lat":42.340,"lon":-83.050,"kind":"written"}},
{{"id":"campus","href":"https://hud.primals.eco/campus","lat":42.726,"lon":-84.50,"kind":"inner"}},
{{"id":"inner","href":"https://hud.primals.eco/inner","lat":42.726,"lon":-84.50,"kind":"inner"}},
{{"id":"nestgate","href":"https://nestgate.io/","lat":-33.87,"lon":151.21,"kind":"oral"}},
{{"id":"alexandria","href":"https://library.primals.eco/","lat":31.2008,"lon":29.9100,"kind":"written","above":"ancient Library of Alexandria","fp":"https://footprint.primal.eco/?lat=31.2008&lon=29.9100&zoom=16&anchor=alexandria&goggles=1&above=1"}},
{{"id":"kenshi","href":"https://kenshi.primals.eco/","lat":20.0,"lon":20.0,"kind":"oral"}}]}},
"tideglass":{{"mouth":"https://tideglass.primals.eco/","kind":"protist","role":"One Health kingdom · GPS gene-sign","paper":"Xing 2026 · Zenodo 17653393","doi":"10.5281/zenodo.17653393","zenodo":"https://zenodo.org/records/17653393","live":"https://hud.primals.eco/gps","portal":"http://apps.octad.org/GPS/","kingdom":"/data/gut/tideglass-kingdom.json","redox":"https://hud.primals.eco/gps#redox","play":"https://nestgate.io/play","rooms":["menagerie","cellular-automata","gray-scott","murmuration","wireworld"],
"pins":[{{"id":"addrc","label":"MSU ADDRC · Gonzales","kind":"sign","lat":42.7226,"lon":-84.4748}},
{{"id":"wells","label":"Wells Hall · Anderson-QS","kind":"sign","lat":42.7313,"lon":-84.4833}}]}},
"willis":{{"role":"Circle of Willis · 5 WAN plasmids · back-triangulate chorus+visitors","api":"/api/willis","faces":["syd","fsn","atl","va","nrt"]}},
"weave":{{"hud":"/senses#earth","fp":"https://footprint.primal.eco/?lat=42.7010&lon=-84.4822&goggles=1","alexandria":"https://library.primals.eco/","fp_alexandria":"https://footprint.primal.eco/?lat=31.2008&lon=29.9100&zoom=16&anchor=alexandria&goggles=1&above=1","mesh":"/api/gis/mesh","shadow":"/api/shadow","willis":"/api/willis"}},
"wlan":{{"vis":"lan","painted":false,"law":"chromatic GIS + wifi radar stay private · never dump homestead IPs on public GIS"}},
"locals":{locals},"shared":"one lat/lon grid · each gate is a local · NOAA skin · inner campus on crust · outer VPS on WAN · FootPrint weaves HUD+mesh"}}"#
    )
}

pub fn kenshi() -> String {
    "{\"ok\":true,\"law\":\"public webb index · no Lo-Fi · Rebirth is mark zero\",\"triangle\":[\"rebirth\",\"the-hub\",\"squin\"],\
\"plate\":\"/api/kenshi/plate\",\"towns\":[\
{\"id\":\"rebirth\",\"name\":\"Rebirth\",\"faction\":\"Holy Nation\",\"role\":\"mark-zero\",\"sky\":\"field is the clock\"},\
{\"id\":\"the-hub\",\"name\":\"The Hub\",\"faction\":\"Holy Nation Outlaws\",\"zx\":20,\"zy\":32,\"zones\":[\"20.32\",\"20.33\"]},\
{\"id\":\"squin\",\"name\":\"Squin\",\"faction\":\"Shek Kingdom\",\"zx\":18,\"zy\":35,\"meitou\":\"Fragment Axe after Esata\"},\
{\"id\":\"stobes-gamble\",\"name\":\"Stobe's Gamble\",\"kind\":\"pin\"},\
{\"id\":\"arach\",\"name\":\"Arach\",\"kind\":\"pin\"},\
{\"id\":\"ashlands\",\"name\":\"Ashlands\",\"kind\":\"pin\"}]}".into()
}

pub fn plate(repo: &Path) -> String {
    let p = repo.join("gardens/proto/footPrint/public/data/game/kenshi-plate.json");
    std::fs::read_to_string(&p).unwrap_or_else(|_| "{\"ok\":false,\"err\":\"plate\"}".into())
}
