import { useReducer, useCallback, useRef } from 'react'
import { catsReducer, initialState } from '../reducer/catsReducer'
import { catApi } from '../api/cats.api'
import { errorHandler } from '../utils/errorHandler'

export function useCats() {
  const [state, dispatch] = useReducer(catsReducer, initialState)
  const isLoadingRef = useRef(false)

  const fetchCats = useCallback(async () => {
    if (isLoadingRef.current) return
    if (!state.hasMore) return

    isLoadingRef.current = true
    dispatch({ type: 'SET_LOADING', payload: true })

    try {
      const data = await catApi.getCats({ page: state.page, limit: 15 })

      dispatch({ type: 'ADD_CATS', payload: data })
      dispatch({ type: 'INCREMENT_PAGE' })

      if (data.length < 15) {
        dispatch({ type: 'SET_HAS_MORE', payload: false })
      }
    } catch (error) {
      errorHandler(error)
      dispatch({ type: 'SET_ERROR', payload: 'Ошибка загрузки котиков' })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
      isLoadingRef.current = false
    }
  }, [state.hasMore, state.page])

  const toggleFavorite = useCallback((catId: string) => {
    dispatch({ type: 'TOGGLE_FAVORITE', payload: catId })
  }, [])

  const isFavorite = useCallback(
    (catId: string) => {
      return state.favorites.some((cat) => cat.id === catId)
    },
    [state.favorites]
  )

  const refresh = useCallback(() => {
    void fetchCats()
  }, [fetchCats])

  return {
    cats: state.items,
    favorites: state.favorites,
    loading: state.loading,
    hasMore: state.hasMore,
    error: state.error,

    fetchCats,
    toggleFavorite,
    isFavorite,
    refresh,
  }
}
