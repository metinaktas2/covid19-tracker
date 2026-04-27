/**
 * world-atlas (Natural Earth) ülke adları ile disease.sh / JHU ülke adlarını eşler.
 * Harita `properties.name` küçük harf URL parametresi olarak gelir.
 */
const TOPO_LOWER_TO_COVID = {
  "w. sahara": "Western Sahara",
  "dem. rep. congo": "DRC",
  "dominican rep.": "Dominican Republic",
  "falkland is.": "Falkland Islands (Malvinas)",
  "central african rep.": "Central African Republic",
  "eq. guinea": "Equatorial Guinea",
  "solomon is.": "Solomon Islands",
  "bosnia and herz.": "Bosnia",
  "s. sudan": "South Sudan",
};

export function topoNameToCovidCountryName(routeCountryParam) {
  const raw = (routeCountryParam || "").trim();
  const key = raw.toLowerCase();
  return TOPO_LOWER_TO_COVID[key] ?? raw;
}
