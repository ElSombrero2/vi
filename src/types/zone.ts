
export interface Zone {
  id: string
  name: string
  type: string
  county?: string
  region?: string
  x: number
  y: number
  rings: number[][][]
}

export interface Zones {
  districts: Zone[],
  cities: Zone[],
  counties: Zone[],
  regions: Zone[],
}
