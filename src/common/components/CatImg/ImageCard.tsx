import { useState } from 'react'
import s from './ImageCard.module.css'
import type { CatImage } from '../../types'
import { Skeleton } from '../Skeleton/Skeleton'


type CatImageProps = CatImage & {
  onClick?: (url: string) => void
}

export function ImageCard({ url, id, onClick }: CatImageProps) {

  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [hasError, setHasError] = useState<boolean>(false)

  return (
    <div
      className={s.card}
      onClick={() => onClick?.(url)}
    >
      {isLoading && <Skeleton/>}

      {!hasError ? (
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
      ) : (
        <div className={s.error}>😿</div>
        //TODO - вставить заглушку
      )}
    </div>
  )
}