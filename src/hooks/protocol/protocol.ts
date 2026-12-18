'use client';
import * as maplibregl from "maplibre-gl";
import { useEffect } from "react";

export const useProtocol = (name: string, loadfn: maplibregl.AddProtocolAction) => {
   useEffect(() => {
      maplibregl.addProtocol(name, loadfn);
      return () => {
         maplibregl.removeProtocol(name);
      }
   }, []);
}