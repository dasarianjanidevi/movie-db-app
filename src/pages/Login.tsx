import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { login as loginApi } from '../api/auth'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname ?? '/'

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const { jwt_token } = await loginApi({ username, password })
      login(jwt_token)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 to-slate-950 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight">Movie DB</h1>
          <p className="text-slate-400 mt-1">Sign in to browse movies & shows</p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="bg-slate-800/80 border border-slate-700 rounded-xl p-6 shadow-xl"
        >
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-500/20 text-red-300 text-sm" role="alert">
              {error}
            </div>
          )}
          <label className="block text-sm font-medium text-slate-300 mb-1">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none mb-4"
            placeholder="Enter username"
            required
            autoComplete="username"
          />
          <label className="block text-sm font-medium text-slate-300 mb-1">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-900 border border-slate-600 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-600 focus:border-transparent outline-none mb-6"
            placeholder="Enter password"
            required
            autoComplete="current-password"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
          <div className="mt-4 pt-4 border-t border-slate-600">
            <p className="text-slate-500 text-sm text-center mb-2">Don&apos;t have CCBP credentials?</p>
            <button
              type="button"
              onClick={() => {
                login('demo-token')
                navigate(from, { replace: true })
              }}
              className="w-full py-2.5 rounded-lg bg-slate-600 hover:bg-slate-500 text-white font-medium transition"
            >
              Use Demo Login
            </button>
          </div>
        </form>
        <p className="text-center text-slate-500 text-sm mt-4">
          Or use your CCBP Learning Portal credentials
        </p>
      </div>
    </div>
  )
}
