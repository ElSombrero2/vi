'use client';
import Map from 'react-map-gl/maplibre';
import * as maplibregl from "maplibre-gl";
import 'maplibre-gl/dist/maplibre-gl.css';
import { Protocol } from "pmtiles";
import { useProtocol } from "@/hooks/protocol/protocol";
import { MapConfig } from "@/services/map/config";
import { WorldMap } from "./Map";
import { ZoneLayer } from "./Layers/Zone/Zone";
import { Zones } from '@/types/zone';
import { Modal } from '@/components/Modal/Modal';
import { useState } from 'react';

maplibregl.setWorkerUrl("/worker.mjs");

type MapWrapperProps = {
   zones: Zones;
}

export const MapWrapper = ({ zones }: MapWrapperProps) => {
   useProtocol("pmtiles", new Protocol().tile);
   const [open, setOpen] = useState(false);

   return (
      <div className="w-full h-full">
         <Map {...MapConfig} onClick={() => setOpen(true)}>
            <WorldMap />
            {zones.regions.map((d) => (<ZoneLayer
               key={`${d.name}-${d.type}`}
               name={d.name}
               rings={d.rings[0]}
               id={`${d.name}-${d.type}`}
               color="#00ddff"
               point={{
                  x: d.x,
                  y: d.y,
               }}
            />))}
         </Map>
         <Modal open={open} onClose={() => setOpen(false)}  />
      </div>
   )
}