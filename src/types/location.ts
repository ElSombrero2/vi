export interface Location {
  id: string
  kind: string
  x: number
  y: number
  name: string
  type: string
  categorie: Categorie
  description: string
  area?: string
  region?: string
  confidence?: string
  source_urls?: string[]
  edition?: string
  long_description: string
  screenshots: string[]
  loot: Loot
  transport: Transport
  real_life?: string
}

export interface Categorie {
  id: string
  label: string
}

export interface Loot {
  min: number
  max: number
}

export interface Transport {
  count: number
  bus_stops: number
  stations: number
  radius_units: number
}
