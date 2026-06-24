import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { UserPlus } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: 'Shivam', email: 'demo@deadlineguardian.ai', password: 'password123' })
  const [error, setError] = useState('')

  async function submit(event) {
    event.preventDefault()
    try {
      await register(form.name, form.email, form.password)
      navigate('/app')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <form className="glass w-full max-w-md rounded-lg p-6" onSubmit={submit}>
        <h1 className="text-3xl font-black text-white">Create your command center</h1>
        <p className="mt-2 text-slate-400">Your AI agents will organize tasks, schedules, reminders, and recovery plans.</p>
        <label className="mt-6 block text-sm font-bold">Name</label>
        <input className="input mt-2" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <label className="mt-4 block text-sm font-bold">Email</label>
        <input className="input mt-2" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <label className="mt-4 block text-sm font-bold">Password</label>
        <input className="input mt-2" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        {error && <p className="mt-4 text-sm text-red-200">{error}</p>}
        <button className="btn-primary mt-6 w-full" type="submit">
          <UserPlus className="h-5 w-5" />
          Register
        </button>
        <p className="mt-5 text-center text-sm text-slate-400">
          Already registered? <Link className="font-bold text-teal-300" to="/login">Login</Link>
        </p>
      </form>
    </main>
  )
}
