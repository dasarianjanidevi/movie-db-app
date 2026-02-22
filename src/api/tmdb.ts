const BASE = 'https://api.themoviedb.org/3'
const IMAGE_BASE = 'https://image.tmdb.org/t/p'

function getApiKey(): string {
  const key = import.meta.env.VITE_TMDB_API_KEY
  if (!key) throw new Error('VITE_TMDB_API_KEY is not set. Add it in .env')
  return key
}

export function posterUrl(path: string | null, size: 'w342' | 'w500' = 'w500'): string {
  if (!path) return 'https://placehold.co/342x513/1e293b/64748b?text=No+Image'
  return `${IMAGE_BASE}/${size}${path}`
}

export function backdropUrl(path: string | null): string {
  if (!path) return ''
  return `${IMAGE_BASE}/w780${path}`
}

export type MovieListItem = {
  id: number
  title: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  release_date: string
  vote_average: number
  genre_ids: number[]
}

export type TvListItem = {
  id: number
  name: string
  poster_path: string | null
  backdrop_path: string | null
  overview: string
  first_air_date: string
  vote_average: number
  genre_ids: number[]
}

export type Genre = { id: number; name: string }

export type MovieDetails = MovieListItem & {
  genres: Genre[]
  runtime?: number
}

export type TvDetails = Omit<TvListItem, 'name'> & {
  name: string
  genres: Genre[]
  number_of_seasons?: number
}

type TrendingMovieRes = { results: MovieListItem[] }
type TrendingTvRes = { results: TvListItem[] }
type SearchMovieRes = { results: MovieListItem[]; total_results: number }
type SearchTvRes = { results: TvListItem[]; total_results: number }
type GenresRes = { genres: Genre[] }

async function fetchTmdb<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const key = getApiKey()
  const search = new URLSearchParams({ api_key: key, language: 'en-US', ...params })
  const url = `${BASE}${path}?${search}`
  const res = await fetch(url)
  if (!res.ok) {
    if (res.status === 429) throw new Error('Rate limit exceeded. Please try again later.')
    throw new Error(`TMDB error: ${res.status}`)
  }
  return res.json() as Promise<T>
}

export async function getTrendingMovies(): Promise<MovieListItem[]> {
  const data = await fetchTmdb<TrendingMovieRes>('/trending/movie/day')
  return data.results
}

export async function getTrendingTv(): Promise<TvListItem[]> {
  const data = await fetchTmdb<TrendingTvRes>('/trending/tv/day')
  return data.results
}

export async function searchMovies(query: string): Promise<MovieListItem[]> {
  if (!query.trim()) return []
  const data = await fetchTmdb<SearchMovieRes>('/search/movie', { query: query.trim(), page: '1' })
  return data.results
}

export async function searchTv(query: string): Promise<TvListItem[]> {
  if (!query.trim()) return []
  const data = await fetchTmdb<SearchTvRes>('/search/tv', { query: query.trim(), page: '1' })
  return data.results
}

export async function getMovieDetails(id: string): Promise<MovieDetails | null> {
  try {
    return await fetchTmdb<MovieDetails>(`/movie/${id}`)
  } catch {
    return null
  }
}

export async function getTvDetails(id: string): Promise<TvDetails | null> {
  try {
    return await fetchTmdb<TvDetails>(`/tv/${id}`)
  } catch {
    return null
  }
}

export async function getMovieGenres(): Promise<Genre[]> {
  const data = await fetchTmdb<GenresRes>('/genre/movie/list')
  return data.genres
}

export async function getTvGenres(): Promise<Genre[]> {
  const data = await fetchTmdb<GenresRes>('/genre/tv/list')
  return data.genres
}
