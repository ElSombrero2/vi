import { MAP_STYLE } from "@/services/map/coords";
import { Layer, Source } from "react-map-gl/maplibre"

export const WorldMap = () => {
   const baseUrl = process.env.NEXT_PUBLIC_MAP_SERVER_URL;

   return (
      <Source id="world-map" type="raster" tileSize={1024} url={`pmtiles://${baseUrl}/leonida-${MAP_STYLE}.pmtiles`}>
         <Layer
            id="world-map-later"
            type="raster"
            source-layer="NOM_COUCHE"
         />
      </Source>
   )
}