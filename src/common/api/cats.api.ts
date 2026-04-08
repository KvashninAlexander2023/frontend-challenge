import type { AxiosInstance } from 'axios'
import { instance } from './instance'
import type { CatImage } from '../types'


const mokResolve = [
        {
          breeds: Array(0),
          id: '2b0',
          url: 'https://cdn2.thecatapi.com/images/2b0.jpg',
          width: 500,
          height: 500,
        },

        {
          breeds: Array(0),
          id: '2ug',
          url: 'https://cdn2.thecatapi.com/images/2ug.jpg',
          width: 4288,
          height: 3216,
        },

        {
          breeds: Array(0),
          id: '3ll',
          url: 'https://cdn2.thecatapi.com/images/3ll.jpg',
          width: 640,
          height: 428,
        },

        {
          breeds: Array(0),
          id: '4gg',
          url: 'https://cdn2.thecatapi.com/images/4gg.gif',
          width: 254,
          height: 212,
        },

        {
          breeds: Array(0),
          categories: Array(1),
          id: '5h0',
          url: 'https://cdn2.thecatapi.com/images/5h0.jpg',
          width: 693,
        },

        {
          breeds: Array(0),
          id: '5mu',
          url: 'https://cdn2.thecatapi.com/images/5mu.jpg',
          width: 640,
          height: 427,
        },

        {
          breeds: Array(0),
          id: '5pf',
          url: 'https://cdn2.thecatapi.com/images/5pf.jpg',
          width: 600,
          height: 434,
        },

        {
          breeds: Array(0),
          id: '5s4',
          url: 'https://cdn2.thecatapi.com/images/5s4.jpg',
          width: 600,
          height: 369,
        },

        {
          breeds: Array(0),
          id: '66c',
          url: 'https://cdn2.thecatapi.com/images/66c.jpg',
          width: 500,
          height: 493,
        },

        {
          breeds: Array(0),
          id: '79d',
          url: 'https://cdn2.thecatapi.com/images/79d.png',
          width: 624,
          height: 407,
        },

        {
          breeds: Array(0),
          id: 'a03',
          url: 'https://cdn2.thecatapi.com/images/a03.jpg',
          width: 612,
          height: 612,
        },

        {
          breeds: Array(0),
          id: 'aqd',
          url: 'https://cdn2.thecatapi.com/images/aqd.jpg',
          width: 500,
          height: 333,
        },

        {
          breeds: Array(0),
          id: 'b1o',
          url: 'https://cdn2.thecatapi.com/images/b1o.jpg',
          width: 465,
          height: 700,
        },

        {
          breeds: Array(0),
          id: 'bht',
          url: 'https://cdn2.thecatapi.com/images/bht.jpg',
          width: 500,
          height: 333,
        },

        {
          breeds: Array(0),
          id: 'ci6',
          url: 'https://cdn2.thecatapi.com/images/ci6.jpg',
          width: 500,
          height: 333,
        },

        {
          breeds: Array(0),
          id: 'cm4',
          url: 'https://cdn2.thecatapi.com/images/cm4.jpg',
          width: 707,
          height: 800,
        },

        {
          breeds: Array(0),
          id: 'MTY0MDM5NA',
          url: 'https://cdn2.thecatapi.com/images/MTY0MDM5NA.gif',
          width: 300,
          height: 169,
        },

        {
          breeds: Array(0),
          id: 'MTY4NjQ4OA',
          url: 'https://cdn2.thecatapi.com/images/MTY4NjQ4OA.jpg',
          width: 640,
          height: 427,
        },

        {
          breeds: Array(1),
          id: '_np7TW9Iq',
          url: 'https://cdn2.thecatapi.com/images/_np7TW9Iq.jpg',
          width: 1080,
          height: 1080,
        },

        {
          breeds: Array(1),
          id: 'd8sbdRtLJ',
          url: 'https://cdn2.thecatapi.com/images/d8sbdRtLJ.jpg',
          width: 1050,
          height: 1126,
        },
      ] as CatImage[]

      //TODO Заменить моковые данные на запрос, добавить обработчик ошибок
      // запросы работают - долго загружаются данные
class CatsApi {
  private instance: AxiosInstance

  constructor(instance: AxiosInstance) {
    this.instance = instance
  }

  async getCats(signal?: AbortSignal) {
    try {
      // const res = await this.instance.get<CatImage[]>(`images/search?limit=20`, {
      //   signal,
      // })
      // return res.data

      const result:CatImage[] = await new Promise((res) => {
          setTimeout(()=>res(mokResolve), 2000)
      })

      return result
    } catch (error) {
      console.error(error)
      throw error
    }
  }
}

export const catApi = new CatsApi(instance)
