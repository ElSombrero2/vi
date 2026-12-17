export const WORLD = 8192;
export const OFFSET = 3072;

export const TILES = { minX: 160, minY: 160, maxX: 832, maxY: 800 };

export type LngLat = { lng: number; lat: number };

export function unitsToLngLat(x: number, y: number): LngLat {
  const mx = (x + OFFSET) / WORLD,
    my = (y + OFFSET) / WORLD;
  return { lng: mx * 360 - 180, lat: (Math.atan(Math.sinh(Math.PI * (1 - 2 * my))) * 180) / Math.PI };
}

export function lngLatToUnits({ lng, lat }: LngLat): { x: number; y: number } {
  const mx = (lng + 180) / 360;
  const s = Math.sin((lat * Math.PI) / 180);
  const my = 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI);
  return { x: mx * WORLD - OFFSET, y: my * WORLD - OFFSET };
}

export const MAP_LIMITS = [[-50, 8], [0, 37]] as never;

export const MAP_STYLE = 'night';