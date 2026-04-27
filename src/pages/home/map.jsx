import { useNavigate } from "react-router-dom";
import {
  ComposableMap,
  Geographies,
  ZoomableGroup,
  Geography,
} from "react-simple-maps";

const Map = () => {
  const navigate = useNavigate();
  const geoUrl =
    "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

  //tıklanan ülkenin detay sayfasına yönlendir
  const redirect = (geo) => {
    navigate(`/detail/${geo.properties.name.toLowerCase()}`);
  };

  return (
    <div className="container mx-auto mt-10 mb-20 px-4 sm:px-6 lg:px-8">
      <h1 className="pb-5 text-2xl font-semibold">Ülke Seçin</h1>

      <div className="border shadow-lg md:rounded-xl bg-gray-200 rounded-lg cursor-pointer w-full overflow-hidden [&_svg]:mx-auto [&_svg]:block [&_svg]:w-full [&_svg]:max-w-full [&_svg]:h-auto">
        <ComposableMap>
          <ZoomableGroup>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    onClick={() => redirect(geo)}
                    key={geo.rsmKey}
                    geography={geo}
                    style={{
                      default: {
                        fill: "white",
                        stroke: "gray",
                      },

                      hover: { fill: "#DB2777" },
                    }}
                  />
                ))
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>
    </div>
  );
};

export default Map;
