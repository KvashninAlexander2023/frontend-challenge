export const BASE_URL = 'https://api.thecatapi.com/v1';
export const BASE_API_KEY = 'live_eqgwYVT0bAYRY2f8eb0CeX2wOOFMLX0ptTQMAriYcXhjKdgG4tOmf0eIXR7KPOn8'


export const API_ENDPOINTS = {
  SEARCH: '/images/search',
  FAVORITES: '/favourites',
} as const;

export type ApiEndpoint = typeof API_ENDPOINTS[keyof typeof API_ENDPOINTS];

