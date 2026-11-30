//! noaa_reality.rs — NOAA NESDIS Earth-in-Real-Time is the HUD backend to reality. (<100L)
pub fn json() -> String {
    "{\"ok\":true,\"organ\":\"reality\",\"law\":\"NOAA NESDIS is the HUD backend to reality\",\"source\":\"https://nesdis.noaa.gov/imagery/satellite-maps/earth-real-time\",\"refresh_s\":600,\"cdn\":\"https://cdn.star.nesdis.noaa.gov\",\"disks\":[\
{\"id\":\"east\",\"sat\":\"GOES-East\",\"nadir_lon\":-75.2,\"nadir_lat\":0.0,\"url\":\"https://cdn.star.nesdis.noaa.gov/GOES19/ABI/FD/{band}/1808x1808.jpg\"},\
{\"id\":\"west\",\"sat\":\"GOES-West\",\"nadir_lon\":-137.0,\"nadir_lat\":0.0,\"url\":\"https://cdn.star.nesdis.noaa.gov/GOES18/ABI/FD/{band}/1808x1808.jpg\"}\
],\"bands\":[\
{\"id\":\"geocolor\",\"path\":\"GEOCOLOR\",\"label\":\"GeoColor\"},\
{\"id\":\"ir\",\"path\":\"13\",\"label\":\"Infrared\"},\
{\"id\":\"vapor\",\"path\":\"09\",\"label\":\"Water Vapor\"}\
]}".into()
}
