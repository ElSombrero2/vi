'use client';
import * as maplibregl from "maplibre-gl";
import { useEffect } from "react";

export const useProtocol = (name: string, loadFn: maplibregl.AddProtocolAction) => {
   useEffect(() => {
      maplibregl.addProtocol(name, loadFn);
      return () => {
         maplibregl.removeProtocol(name);
      }
   }, [name, loadFn]);
}