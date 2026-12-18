import { Layer, LayerProps, Source } from "react-map-gl/maplibre";
import  { Feature } from "geojson";
import { unitsToLngLat } from "@/services/map/coords";

type ZoneLayerProps = {
   id: string;
   rings: number[][];
   name: string;
   color: string;
   point: { x: number, y: number, }
}

export const ZoneLayer = ({ id, rings, color, point, name }: ZoneLayerProps) => {
   const polygonCoords = rings.map(([x, y]) => {
      const {lng, lat} = unitsToLngLat(x, y);
      return [lng, lat]
   });
   const pointCoords = unitsToLngLat(point.x, point.y)

   const pointData: Feature = {
      type: 'Feature',
      geometry: {
         type: 'Point',
         coordinates: [pointCoords.lng, pointCoords.lat ]
      },
      properties: { name: name, },
   }


   const labelLayer: LayerProps = {
      id: `${id}-label-layer`,
      type: 'symbol',
      layout: {
         'text-field': ['get', 'name'],
         'text-size': 16,
         'text-offset': [0, 1.2],
         'text-anchor': 'top',
         'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Bold'],
      },
      paint: {
         'text-color': '#ffffff',
         'text-halo-width': 1.5,
      },
   };

   const polygon: Feature = {
      type: 'Feature',
      geometry: {
         type: 'Polygon',
         coordinates: [polygonCoords],
      },
      properties: {},
   }

   const fillLayer: LayerProps = {
      id: `${id}-fill-layer`,
      type: 'fill',
      paint: {
         'fill-color': color,
         "fill-opacity": 0.1,
      }
   }

   const lineLayer: LayerProps = {
      id: `${id}-line-layer`,
      type: 'line',
      paint: {
         'line-color': color,
      }
   }

   return (
      <>
         <Source id={id} type="geojson" data={polygon as any} >
            <Layer {...fillLayer} />
            <Layer {...lineLayer} />
         </Source>
         <Source id={`${id}-point`} type="geojson" data={pointData}>
            <Layer {...labelLayer} />
         </Source>
      </>
   );
}