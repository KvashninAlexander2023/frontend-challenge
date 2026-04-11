import type { CatImage } from '../types'
import {
  loadFavoritesFromStorage,
  saveFavoritesToStorage,
} from '../utils/localStorage'

type CatsState = {
  items: CatImage[]
  favorites: CatImage[]
  loading: boolean
  hasMore: boolean
  page: number
  error: string | null
}

type CatsAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'ADD_CATS'; payload: CatImage[] }
  | { type: 'SET_HAS_MORE'; payload: boolean }
  | { type: 'INCREMENT_PAGE' }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'TOGGLE_FAVORITE'; payload: string }
  | { type: 'LOAD_FAVORITES_FROM_STORAGE' }

export const initialState: CatsState = {
  items: [],
  favorites: loadFavoritesFromStorage(),
  loading: false,
  hasMore: true,
  page: 0,
  error: null,
}

export function catsReducer(state: CatsState, action: CatsAction): CatsState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }

    case 'ADD_CATS': {
      const existingIds = new Set(state.items.map((cat) => cat.id))
      const newCats = action.payload.filter((cat) => !existingIds.has(cat.id))
      return {
        ...state,
        items: [...state.items, ...newCats],
      }
    }

    case 'SET_HAS_MORE':
      return { ...state, hasMore: action.payload }

    case 'INCREMENT_PAGE':
      return { ...state, page: state.page + 1 }

    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }

    case 'TOGGLE_FAVORITE': {
      const catId = action.payload

      const catToToggle = state.items.find((cat) => cat.id === catId)

      const isFavorite = state.favorites.some((cat) => cat.id === catId)

      let newFavorites: CatImage[]

      if (isFavorite) {
        newFavorites = state.favorites.filter((cat) => cat.id !== catId)
      } else if (catToToggle) {
        newFavorites = [...state.favorites, catToToggle]
      } else {
        newFavorites = [...state.favorites]
      }

      saveFavoritesToStorage(newFavorites)

      return {
        ...state,
        favorites: newFavorites,
      }
    }

    case 'LOAD_FAVORITES_FROM_STORAGE':
      return {
        ...state,
        favorites: loadFavoritesFromStorage(),
      }

    default:
      return state
  }
}
