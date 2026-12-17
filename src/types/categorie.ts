export interface Categorie {
  id: string
  label: string
  icon: string
  color: string
  kinds: Kind[]
}

export interface Kind {
  id: string
  icon: string
  color: string
  types: Type[]
}

export interface Type {
  id: string
  icon: string
  color: string
}
