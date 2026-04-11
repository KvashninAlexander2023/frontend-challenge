import { ImageCard } from "../common/components/ImageCard/ImageCard"
import s from './AllCats.module.css'
import { useEffect, useRef } from "react"
import type { CatImage } from "../common/types"


type AllCatsProps = {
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
  hasMore,
  toggleFavorite,
  isFavorite
}: AllCatsProps) {

  const loaderRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const first = entries[0]

        if (first.isIntersecting && hasMore && !loading) {
          void fetchCats()
        }
      },
      { threshold: 0.5 }
    )
    const current = loaderRef.current
    if (current) {
      observer.observe(current)
    }
    return () => {
      if (current) observer.unobserve(current)
    }
  }, [fetchCats, hasMore, loading])

  return (
    <>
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
      {loading && <p>... загружаем еще котиков ...</p>}
      <div ref={loaderRef} className={s.loadTriger}></div>
    </>)
}


