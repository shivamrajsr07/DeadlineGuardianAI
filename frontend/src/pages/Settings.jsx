import { Bell, Moon, Save } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'

export default function Settings() {
  return (
    <>
      <PageHeader eyebrow="Settings" title="Preferences and notifications">
        Manage theme, smart reminders, profile preferences, and deadline alerts.
      </PageHeader>
      <div className="grid gap-6 xl:grid-cols-2">
        <section className="glass rounded-lg p-5">
          <div className="mb-5 flex items-center gap-2">
            <Moon className="h-5 w-5 text-teal-300" />
            <h3 className="text-xl font-black">Appearance</h3>
          </div>
          <label className="flex items-center justify-between rounded-lg bg-white/[0.04] p-4">
            <span>
              <strong>Dark glass theme</strong>
              <p className="text-sm text-slate-400">Premium SaaS interface optimized for focus.</p>
            </span>
            <input type="checkbox" defaultChecked className="h-5 w-5 accent-teal-300" />
          </label>
        </section>
        <section className="glass rounded-lg p-5">
          <div className="mb-5 flex items-center gap-2">
            <Bell className="h-5 w-5 text-teal-300" />
            <h3 className="text-xl font-black">Notifications</h3>
          </div>
          {['Upcoming deadline alerts', 'Overdue alerts', 'AI-generated reminders', 'Smart scheduling reminders'].map((item) => (
            <label className="mb-3 flex items-center justify-between rounded-lg bg-white/[0.04] p-4" key={item}>
              <span className="font-bold">{item}</span>
              <input type="checkbox" defaultChecked className="h-5 w-5 accent-teal-300" />
            </label>
          ))}
        </section>
      </div>
      <button className="btn-primary mt-6"><Save className="h-5 w-5" />Save preferences</button>
    </>
  )
}
