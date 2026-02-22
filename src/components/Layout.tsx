import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import type { ReactNode } from 'react'

export function Layout({ children }: { children: ReactNode }) {
  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-slate-900/95 border-b border-slate-800 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link to="/" className="text-xl font-bold text-white tracking-tight hover:text-primary-600 transition">
            Movie DB
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-slate-300 hover:text-white transition text-sm font-medium"
            >
              Home
            </Link>
            <button
              onClick={handleLogout}
              className="text-slate-400 hover:text-red-400 transition text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  )
}
