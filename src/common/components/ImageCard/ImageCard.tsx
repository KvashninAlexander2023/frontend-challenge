import { useState } from 'react'
import s from './ImageCard.module.css'
import type { CatImage } from '../../types'
import { Skeleton } from '../Skeleton/Skeleton'
import { LikeButton } from '../LikeBtn/LikeBtn'


type CatImageProps = CatImage & {
  onClick?: (url: string) => void
  isLiked?: boolean
}

export function ImageCard({ url, id, isLiked = false, onClick }: CatImageProps) {

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [hasError, setHasError] = useState<boolean>(false)
  const [isCardHovered, setIsCardHovered] = useState(false)

  return (
    <div
      className={s.card}
      onMouseEnter={() => setIsCardHovered(true)}
      onMouseLeave={() => setIsCardHovered(false)}
    >
      {isLoading && <Skeleton />}
      {!hasError ? (
        <>
          <img
            src={url}
            alt={`Cat ${id}`}
            className={`${s.image} ${isLoading ? s.imageHidden : ''}`}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false)
              setHasError(true)
            }}
          />
          <LikeButton isLiked={isLiked} onClick={() => onClick?.(id)} isVisible={isCardHovered || isLiked} />
        </>
      ) : (
        <div className={s.error}>😿</div>
      )}
    </div>
  )
}