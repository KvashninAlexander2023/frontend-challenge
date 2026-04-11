import axios from 'axios'
import { BASE_API_KEY, BASE_URL } from '../constants/api'

export const instance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'x-api-key': BASE_API_KEY,
  },
})
