import { ImageCard } from "../common/components/ImageCard/ImageCard"
import type { CatImage } from "../common/types"
import s from './AllCats.module.css'

interface FavoriteCatsProps {
  favorites: CatImage[]
  toggleFavorite: (id: string) => void
}

export function LikedCats({ favorites, toggleFavorite }: FavoriteCatsProps) {
  if (favorites.length === 0) {
    return <div>Нет любимых котиков</div>
  }

  return (
    <div className={s.wrap}>
      {favorites.map(cat => (
        <ImageCard
          key={cat.id}
          {...cat}
          isLiked={true}
          onClick={toggleFavorite}
        />
      ))}
    </div>
  )
}