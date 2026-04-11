import type { CatImage } from '../types'

const FAVORITES_KEY = 'cat_favorites'

export const loadFavoritesFromStorage = (): CatImage[] => {
  try {
    const saved = localStorage.getItem(FAVORITES_KEY)
    return saved ? (JSON.parse(saved) as CatImage[]) : []
  } catch {
    return []
  }
}

export const saveFavoritesToStorage = (favorites: CatImage[]): void => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites))
}
