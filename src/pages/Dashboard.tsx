import { useState, useEffect } from 'react'
import { Layout } from '../components/Layout'
import { MovieCard } from '../components/MovieCard'
import {
  getTrendingMovies,
  getTrendingTv,
  searchMovies,
  searchTv,
  type MovieListItem,
  type TvListItem,
} from '../api/tmdb'

type Tab = 'movies' | 'tv'

export default function Dashboard() {
  const [tab, setTab] = useState<Tab>('movies')
  const [search, setSearch] = useState('')
  const [trendingMovies, setTrendingMovies] = useState<MovieListItem[]>([])
  const [trendingTv, setTrendingTv] = useState<TvListItem[]>([])
  const [searchMoviesList, setSearchMoviesList] = useState<MovieListItem[] | null>(null)
  const [searchTvList, setSearchTvList] = useState<TvListItem[] | null>(null)
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false
    setError('')
    setLoading(true)
    Promise.all([getTrendingMovies(), getTrendingTv()])
      .then(([movies, tv]) => {
        if (!cancelled) {
          setTrendingMovies(movies)
          setTrendingTv(tv)
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => { cancelled = true }
  }, [])

  useEffect(() => {
    if (!search.trim()) {
      setSearchMoviesList(null)
      setSearchTvList(null)
      setSearching(false)
      return
    }
    const t = setTimeout(() => {
      setSearching(true)
      setError('')
      Promise.all([searchMovies(search), searchTv(search)])
        .then(([movies, tv]) => {
          setSearchMoviesList(movies)
          setSearchTvList(tv)
        })
        .catch((err) => {
          setError(err instanceof Error ? err.message : 'Search failed')
          setSearchMoviesList([])
          setSearchTvList([])
        })
        .finally(() => setSearching(false))
    }, 300)
    return () => clearTimeout(t)
  }, [search])

  const showSearch = search.trim().length > 0
  const movies = showSearch ? (searchMoviesList ?? []) : trendingMovies
  const tv = showSearch ? (searchTvList ?? []) : trendingTv
  const noResults = showSearch && !searching && searchMoviesList?.length === 0 && searchTvList?.length === 0

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h1 className="text-2xl font-bold text-white">
            {showSearch ? 'Search results' : 'Trending'}
          </h1>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search movies or TV shows…"
            className="w-full sm:w-72 px-4 py-2 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none"
          />
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab('movies')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              tab === 'movies'
                ? 'bg-primary-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            Movies
          </button>
          <button
            onClick={() => setTab('tv')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              tab === 'tv'
                ? 'bg-primary-600 text-white'
                : 'bg-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            TV Shows
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-lg bg-red-500/20 text-red-300 border border-red-500/30">
            {error}
          </div>
        )}

        {noResults && (
          <div className="text-center py-12 text-slate-400">
            No results found for &quot;{search}&quot;
          </div>
        )}

        {(loading || searching) && (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {!loading && !searching && !noResults && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {tab === 'movies'
              ? movies.map((m) => <MovieCard key={m.id} item={m} type="movie" />)
              : tv.map((t) => <MovieCard key={t.id} item={t} type="tv" />)}
          </div>
        )}
      </div>
    </Layout>
  )
}
