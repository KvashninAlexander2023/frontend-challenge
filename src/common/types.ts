import type { HttpStatusCode } from 'axios'

type Category = {
  id: number
  name: string
}
type CatBreedNumber =
  | 'adaptability'
  | 'affection_level'
  | 'child_friendly'
  | 'dog_friendly'
  | 'energy_level'
  | 'grooming'
  | 'health_issues'
  | 'intelligence'
  | 'shedding_level'
  | 'social_needs'
  | 'stranger_friendly'
  | 'vocalisation'
  | 'indoor'
  | 'lap'
  | 'experimental'
  | 'hairless'
  | 'natural'
  | 'rare'
  | 'rex'
  | 'suppressed_tail'
  | 'short_legs'
  | 'hypoallergenic'

type CatBreedBase = {
  id: string
  name: string
  weight: {
    imperial: string
    metric: string
  }
  vetstreet_url: string
  temperament: string
  origin: string
  country_codes: string
  country_code: string
  description: string
  life_span: string
  alt_names: string
  wikipedia_url: string
  reference_image_id: string
}

type CatBreed = CatBreedBase & {
  [key in CatBreedNumber]: number
}

type Favourite = {
  id: number
}
export type CatImage = {
  breeds: CatBreed[] | []
  categories?: Category[]
  id: string
  url: string
  favourite?: Favourite
  width: number
  height: number
}

export type FetchCats = {
  page: number
  signal?: AbortSignal
  order?: string
  limit?: number
  userId?: Nullable<string>
}

export type Nullable<T> = T | null

export type ErrorMessage = {
  field: string
  message: string
}

export type ErrorResponse = {
  error: string
  messages: ErrorMessage[] | string
  statusCode: HttpStatusCode
}

export type SortDirection = 'asc' | 'desc'
