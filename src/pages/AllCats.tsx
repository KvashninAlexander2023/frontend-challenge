import { useEffect, useState } from "react"
import { catApi } from "../common/api/cats.api"
import type { CatImage, Nullable } from "../common/types"
import { ImageCard } from "../common/components/CatImg/ImageCard"
import s from './AllCats.module.css'


export function AllCats() {

  const [cats, setCats] = useState<Nullable<CatImage[]>>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchCats = async () => {
      setLoading(true)
      try {
        const data = await catApi.getCats()
        setCats(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    void fetchCats()
  }, [])

  const onCatClick = (url: string) => { console.log(url) }

  return (
    <>
      {loading && <p>Загружаем котиков...</p>}
      <div className={s.wrap}>
        {cats && cats.map((cat) => {
          return <ImageCard
            key={cat.id}
            {...cat}
            onClick={onCatClick}
          />
        })
        }
      </div>
    </>)
}


