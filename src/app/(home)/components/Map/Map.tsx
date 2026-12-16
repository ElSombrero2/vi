'use client';
import Map from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

const maxBounds = [[-160, -73], [100, 78]] as never;

export const MapWrapper = () => {
   return (
      <Map
         maxBounds={maxBounds}
         initialViewState={{
            longitude: -35,
            latitude: 20,
            zoom: 0
         }}
         maxZoom={5}
         minZoom={0}
         attributionControl={false}
         transformRequest={(url) => {
            const coords = url.replaceAll('custom://', '');
            const [z, y, x] = coords.split(',');
            const f = +z - 2;
            return { url: `http://localhost:8000/tiles/night/${f}/${f},${y},${x}.webp` }
         }}
         mapStyle={{
            version: 8,
            sources: {
               game: {
                  type: 'raster',
                  tiles: ['custom://{z},{y},{x}'],
                  tileSize: 256,
               }
            },
            layers: [
               { id: 'bg', type: 'background', paint: { 'background-color': 'black' } },
               { id: 'game', type: 'raster', source: 'game', paint: { 'raster-resampling': 'linear' } },
            ],
         }}
         style={{
            width: '100%',
            height: '100%',
            borderTopLeftRadius: '30px',
         }}
      >
      </Map>
   )
}