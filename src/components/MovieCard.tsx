import { Link } from 'react-router-dom'
import { posterUrl } from '../api/tmdb'

type Item = {
  id: number
  title?: string
  name?: string
  poster_path: string | null
  vote_average: number
  release_date?: string
  first_air_date?: string
}
type MediaType = 'movie' | 'tv'

export function MovieCard({ item, type }: { item: Item; type: MediaType }) {
  const title = item.title ?? item.name ?? 'Untitled'
  const date = item.release_date ?? item.first_air_date ?? ''
  const year = date ? new Date(date).getFullYear() : '—'
  const href = `/${type}/${item.id}`

  return (
    <Link
      to={href}
      className="group block rounded-xl overflow-hidden bg-slate-800/60 border border-slate-700/60 hover:border-slate-500 transition shadow-lg hover:shadow-xl"
    >
      <div className="aspect-[2/3] relative bg-slate-800 overflow-hidden">
        <img
          src={posterUrl(item.poster_path)}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
          onError={(e) => {
            const target = e.currentTarget
            target.onerror = null
            target.src = 'https://placehold.co/342x513/1e293b/64748b?text=No+Image'
          }}
        />
        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/70 text-amber-400 text-sm font-medium">
          ★ {item.vote_average.toFixed(1)}
        </div>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-white truncate group-hover:text-primary-600 transition">
          {title}
        </h3>
        <p className="text-slate-500 text-sm">{year}</p>
      </div>
    </Link>
  )
}
