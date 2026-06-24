import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  Bell,
  Bot,
  CalendarDays,
  CheckSquare,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  User,
} from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

const navItems = [
  ['Dashboard', '/app', LayoutDashboard],
  ['Tasks', '/app/tasks', CheckSquare],
  ['Calendar', '/app/calendar', CalendarDays],
  ['AI Assistant', '/app/assistant', Bot],
  ['Analytics', '/app/analytics', BarChart3],
  ['Settings', '/app/settings', Settings],
  ['Profile', '/app/profile', User],
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen text-slate-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 font-black">
            <ShieldCheck className="h-6 w-6 text-teal-300" />
            Deadline Guardian AI
          </div>
          <button className="btn-secondary !min-h-10 !px-3" onClick={() => setOpen(!open)} aria-label="Menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>
      <div className="mx-auto flex max-w-[1500px]">
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-white/10 bg-slate-950/90 p-4 backdrop-blur-xl transition lg:sticky lg:translate-x-0 ${
            open ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className="mb-8 flex items-center gap-3 px-2 pt-2">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-teal-300 text-slate-950">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm text-slate-400">Autonomous Chief of Staff</p>
              <h1 className="text-lg font-black">Deadline Guardian AI</h1>
            </div>
          </div>
          <nav className="space-y-2">
            {navItems.map(([label, to, Icon]) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/app'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-bold transition ${
                    isActive ? 'bg-teal-300 text-slate-950' : 'text-slate-300 hover:bg-white/8'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="absolute inset-x-4 bottom-4">
            <div className="soft-panel mb-3 rounded-lg p-3">
              <p className="text-xs text-slate-400">Signed in as</p>
              <p className="truncate text-sm font-bold">{user?.email}</p>
            </div>
            <button className="btn-secondary w-full" onClick={handleLogout}>
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </div>
        </aside>
        {open && <button className="fixed inset-0 z-40 bg-black/55 lg:hidden" onClick={() => setOpen(false)} />}
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-8">
          <div className="mb-5 hidden items-center justify-end gap-3 lg:flex">
            <button className="btn-secondary !min-h-10 !px-3" aria-label="Notifications">
              <Bell className="h-5 w-5" />
            </button>
            <NavLink className="btn-secondary !min-h-10" to="/app/profile">
              <User className="h-4 w-4" />
              Profile
            </NavLink>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
