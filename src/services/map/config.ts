import { MapProps } from "react-map-gl/maplibre";
import { MAP_LIMITS } from "./coords";
import * as maplibregl from 'maplibre-gl';

export const MapConfig: MapProps = {
   maxBounds: MAP_LIMITS,
   mapLib: maplibregl,
   initialViewState: {
      longitude: -26,
      latitude: 22.5,
      zoom: 6.2,
   },


   maxZoom: 10,
   minZoom: 5,
   style: {
      width: '100%',
      height: '100%',
      borderTopLeftRadius: '20px',
   },

   attributionControl: false,
}