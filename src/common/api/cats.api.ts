import type { AxiosInstance } from 'axios'
import { instance } from './instance'
import type { CatImage, SortDirection } from '../types'

const endpointsFetchCats = 'images/search'

class CatsApi {
  private instance: AxiosInstance

  constructor(instance: AxiosInstance) {
    this.instance = instance
  }

  async getCats({
    limit = 15,
    page,
    order = 'asc',
  }: {
    limit: number
    page: number
    order?: SortDirection
  }) {
    try {
      const res = await this.instance.get<CatImage[]>(endpointsFetchCats, {
        params: {
          page,
          limit,
          order,
          size: 'small',
        },
      })
      return res.data
    } catch (error) {
      console.error(error)
      throw error
    }
  }
}

export const catApi = new CatsApi(instance)
