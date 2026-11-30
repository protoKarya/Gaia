//! protist_mesh.rs — footPrint + tideGlass + WAN GIS + WLAN-private, one shared system. (<100L)
pub fn json() -> String {
    r#"{"ok":true,"organ":"mesh","law":"NOAA is Terra. footPrint is the land-sign on her crust. tideGlass is the gene-sign. WLAN is private and never painted on WAN. Distinct mouths gossip. Never iframe.",
"noaa":"backend to reality",
"footprint":{"mouth":"https://footprint.primals.eco/","kind":"protist","role":"WAN land-sign","tests":708,
"sources":[{"id":"osm","name":"OSM Overpass"},{"id":"regrid","name":"Regrid parcels"},{"id":"fema","name":"FEMA flood"},{"id":"usgs","name":"USGS 3DEP"},{"id":"nrcs","name":"NRCS soils"},{"id":"mi","name":"Michigan GIS"},{"id":"el","name":"East Lansing zoning"}],
"prints":[{"id":"bean","label":"John Bean Building","kind":"footprint","lat":42.7184,"lon":-84.5440,"ring":[[42.7196,-84.5456],[42.7196,-84.5424],[42.7172,-84.5424],[42.7172,-84.5456]]},
{"id":"portal","label":"Grand Portal Point","kind":"watering","lat":46.5434,"lon":-86.3097},
{"id":"chapel","label":"Chapel Rock","kind":"watering","lat":46.5100,"lon":-86.2900}]},
"tideglass":{"mouth":"https://tideglass.primals.eco/","kind":"protist","role":"GPS gene-sign","paper":"Xing 2026 Cell",
"modules":[{"id":"rges","label":"RGES"},{"id":"rcl","label":"RCL"},{"id":"gps4drug","label":"GPS4Drug"},{"id":"screen","label":"ZINC screen"},{"id":"mcts","label":"MCTS"},{"id":"octad","label":"OCTAD"},{"id":"nf","label":"NF1"}],
"pins":[{"id":"addrc","label":"MSU ADDRC · Gonzales","kind":"sign","lat":42.7226,"lon":-84.4748},
{"id":"wells","label":"Wells Hall · Anderson-QS","kind":"sign","lat":42.7313,"lon":-84.4833}]},
"wlan":{"vis":"lan","painted":false,"law":"chromatic GIS + wifi radar stay private · never dump homestead IPs on public GIS"},
"shared":"one lat/lon grid · NOAA skin · footprints nest on crust · signatures nest on ADDRC"}"#.into()
}
