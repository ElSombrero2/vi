
export interface District {
  id: string
  name: string
  type: string
  county?: string
  region?: string
  x: number
  y: number
  rings: number[][][]
}
