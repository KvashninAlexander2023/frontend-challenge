import { ImageCard } from "../common/components/ImageCard/ImageCard"
import s from './AllCats.module.css'
import { useEffect } from "react"
import type { CatImage } from "../common/types"


interface AllCatsProps {
  cats: CatImage[]
  loading: boolean
  hasMore: boolean
  fetchCats: () => void | Promise<void>
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
}

export function AllCats({ cats,
  loading,
  fetchCats,
  toggleFavorite,
  isFavorite
}: AllCatsProps) {


  useEffect(() => {
    void fetchCats()
  }, [fetchCats])


  return (
    <>
      {loading && <p>Загружаем котиков...</p>}
      <div className={s.wrap}>
        {cats && cats.map((cat) => {
          return (
            <ImageCard
              key={cat.id}
              {...cat}
              isLiked={isFavorite(cat.id)}
              onClick={toggleFavorite}
            />
          )
        })
        }
      </div>
    </>)
}


