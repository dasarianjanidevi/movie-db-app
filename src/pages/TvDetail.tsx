import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { getTvDetails, posterUrl, backdropUrl, type TvDetails } from '../api/tmdb'

export default function TvDetail() {
  const { id } = useParams<{ id: string }>()
  const [show, setShow] = useState<TvDetails | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    setLoading(true)
    setError('')
    getTvDetails(id)
      .then(setShow)
      .catch((err) => setError(err instanceof Error ? err.message : 'Failed to load'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center py-24">
          <div className="w-10 h-10 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
        </div>
      </Layout>
    )
  }

  if (error || !show) {
    return (
      <Layout>
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <p className="text-red-400 mb-4">{error || 'Show not found'}</p>
          <Link to="/" className="text-primary-600 hover:underline">Back to Home</Link>
        </div>
      </Layout>
    )
  }

  const backdrop = backdropUrl(show.backdrop_path)
  const firstYear = show.first_air_date ? new Date(show.first_air_date).getFullYear() : '—'
  const genres = show.genres?.map((g) => g.name).join(', ') || '—'

  return (
    <Layout>
      <div className="relative">
        {backdrop && (
          <div className="absolute inset-0 h-64 sm:h-80 bg-slate-900">
            <img
              src={backdrop}
              alt=""
              className="w-full h-full object-cover opacity-40"
              onError={(e) => { e.currentTarget.style.display = 'none' }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-slate-950" />
          </div>
        )}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-12">
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">
            <div className="flex-shrink-0 w-40 sm:w-52 mx-auto sm:mx-0">
              <img
                src={posterUrl(show.poster_path)}
                alt={show.name}
                className="w-full rounded-xl shadow-xl border border-slate-700"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/342x513/1e293b/64748b?text=No+Poster'
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">{show.name}</h1>
              <div className="flex flex-wrap gap-3 text-slate-400 text-sm mb-4">
                <span>★ {show.vote_average.toFixed(1)}</span>
                <span>{firstYear}</span>
                {show.number_of_seasons != null && (
                  <span>{show.number_of_seasons} season{show.number_of_seasons !== 1 ? 's' : ''}</span>
                )}
              </div>
              <p className="text-slate-300 mb-4 leading-relaxed">{show.overview || 'No overview.'}</p>
              <dl className="grid grid-cols-1 gap-2 text-sm">
                <dt className="text-slate-500">Genre</dt>
                <dd className="text-slate-300">{genres}</dd>
                <dt className="text-slate-500">First air date</dt>
                <dd className="text-slate-300">{show.first_air_date || '—'}</dd>
              </dl>
              <Link
                to="/"
                className="inline-block mt-6 px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium transition"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
