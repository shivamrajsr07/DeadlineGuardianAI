import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { LogIn, ShieldCheck } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login, firebaseReady } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: 'demo@deadlineguardian.ai', password: 'password123' })
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    setError('')
    try {
      await login(form.email, form.password)
      navigate('/app')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <form className="glass w-full max-w-md rounded-lg p-6" onSubmit={submit}>
        <ShieldCheck className="mb-5 h-10 w-10 text-teal-300" />
        <h1 className="text-3xl font-black text-white">Welcome back</h1>
        <p className="mt-2 text-slate-400">{firebaseReady ? 'Sign in with Firebase Authentication.' : 'Demo mode is active until Firebase env vars are added.'}</p>
        <label className="mt-6 block text-sm font-bold">Email</label>
        <input className="input mt-2" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <label className="mt-4 block text-sm font-bold">Password</label>
        <input className="input mt-2" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        {error && <p className="mt-4 text-sm text-red-200">{error}</p>}
        <button className="btn-primary mt-6 w-full" type="submit">
          <LogIn className="h-5 w-5" />
          Login
        </button>
        <p className="mt-5 text-center text-sm text-slate-400">
          Need an account? <Link className="font-bold text-teal-300" to="/register">Register</Link>
        </p>
      </form>
    </main>
  )
}
