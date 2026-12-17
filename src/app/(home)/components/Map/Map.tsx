'use client';
import { MAP_LIMITS, MAP_STYLE, unitsToLngLat } from "@/services/coords/coords";
import Map, { Layer, Marker, Source } from 'react-map-gl/maplibre';
import * as maplibregl from "maplibre-gl";
import 'maplibre-gl/dist/maplibre-gl.css';
import { useEffect, useState } from 'react';
import { Modal } from "@/components/Modal/Modal";
import clsx from "clsx";
import { Protocol } from "pmtiles";
import { District } from "@/types/district";

maplibregl.setWorkerUrl("/worker.mjs");

const Label = ({district, onClick}: {district: District, onClick: (value: string) => void}) => {
   const { lng, lat } = unitsToLngLat(district.x, district.y);
   return (
      <Marker longitude={lng} latitude={lat}>
         <button
            className={clsx(
               'font-bold text-zinc-200 hover:cursor-pointer hover:text-candy',
               {
                  'text-xs': district.type === 'district',
                  'text-4xl font-bold': district.type === 'county',
                  'text-xl': district.type === 'region',
               }
            )} 
            onClick={() => onClick(district.name)}>
            {district.name}
         </button>
      </Marker>
   )
}

type MapWrapperProps = {
   districts: District[];
}

export const MapWrapper = ({ districts }: MapWrapperProps) => {
   const baseUrl = process.env.NEXT_PUBLIC_MAP_SERVER_URL;

   const [open, setOpen] = useState(false);
   const [isTransition, setIsTransition] = useState(false);

   useEffect(() => {
      const protocol = new Protocol();
      maplibregl.addProtocol("pmtiles", protocol.tile);
      return () => {
         maplibregl.removeProtocol('pmtiles');
      }
   }, []);

   return (
      <div className="w-full h-full">
         <Map
            maxBounds={MAP_LIMITS}
            mapLib={maplibregl}
            initialViewState={{
               longitude: -26,
               latitude: 22.5,
               zoom: 6.2,
            }}
            maxZoom={10}
            minZoom={5}
            style={{
               width: '100%',
               height: '100%',
               borderTopLeftRadius: '20px',
            }}
            attributionControl={false}
         >
            <Source id="mes-tuiles" type="raster" tileSize={1024} url={`pmtiles://${baseUrl}/leonida-${MAP_STYLE}.pmtiles`}>
               <Layer
                  id="debug-fill"
                  type="raster"
                  source-layer="NOM_COUCHE"
               />
            </Source>
            {districts.map((d: District) => (<Label onClick={() => {
               if (!isTransition) {
                  if (!open) setOpen(true)
                  else {
                     setOpen(false);
                     setTimeout(() => setOpen(true), 1000);
                  }
               }
            }} key={d.name + d.id} district={d} />))}
         </Map>
         <Modal
            open={open}
            onClose={() => setOpen(false)}
            onTransitionStart={() => setIsTransition(true)}
            onTransitionEnd={() => setTimeout(() => setIsTransition(false), 500)}
         >
         </Modal>
      </div>
   )
}