import { Mail, ShieldCheck, User } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { firebaseReady } from '../lib/firebase.js'

export default function Profile() {
  const { user } = useAuth()
  return (
    <>
      <PageHeader eyebrow="Profile" title="User profile">
        Firebase Authentication profile and productivity preferences.
      </PageHeader>
      <section className="glass max-w-3xl rounded-lg p-6">
        <div className="mb-6 grid h-20 w-20 place-items-center rounded-lg bg-teal-300 text-slate-950">
          <User className="h-10 w-10" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="soft-panel rounded-lg p-4">
            <p className="text-sm text-slate-400">Name</p>
            <p className="mt-1 font-black">{user?.displayName || 'Deadline Guardian User'}</p>
          </div>
          <div className="soft-panel rounded-lg p-4">
            <p className="flex items-center gap-2 text-sm text-slate-400"><Mail className="h-4 w-4" />Email</p>
            <p className="mt-1 font-black">{user?.email}</p>
          </div>
          <div className="soft-panel rounded-lg p-4">
            <p className="flex items-center gap-2 text-sm text-slate-400"><ShieldCheck className="h-4 w-4" />Auth mode</p>
            <p className="mt-1 font-black">{firebaseReady ? 'Firebase connected' : 'Demo mode'}</p>
          </div>
        </div>
      </section>
    </>
  )
}
