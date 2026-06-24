import { Navigate } from 'react-router-dom'
import { Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-950 text-white">
        <Loader2 className="h-8 w-8 animate-spin text-teal-300" aria-label="Loading" />
      </main>
    )
  }
  return user ? children : <Navigate to="/login" replace />
}
