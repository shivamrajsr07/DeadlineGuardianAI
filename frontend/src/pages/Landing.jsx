import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Bot, CalendarCheck, ShieldCheck, Sparkles, Zap } from 'lucide-react'
import { testimonials } from '../data/demoData'

const features = [
  ['Task Breakdown Agent', 'Turns vague goals into ordered subtasks with effort estimates.', Bot],
  ['Smart Scheduler', 'Balances deadlines, workload, and available focus hours.', CalendarCheck],
  ['Recovery Agent', 'Detects missed work, reschedules, and reprioritizes automatically.', Zap],
]

export default function Landing() {
  return (
    <main className="text-slate-100">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5">
        <Link to="/" className="flex items-center gap-2 text-lg font-black">
          <ShieldCheck className="h-7 w-7 text-teal-300" />
          Deadline Guardian AI
        </Link>
        <div className="flex gap-2">
          <Link className="btn-secondary !min-h-10" to="/login">Login</Link>
          <Link className="btn-primary !min-h-10" to="/register">Start</Link>
        </div>
      </nav>
      <section className="mx-auto grid min-h-[78vh] max-w-7xl items-center gap-10 px-4 py-10 lg:grid-cols-[1fr_.82fr]">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <span className="badge mb-5 bg-teal-300/15 text-teal-100">
            <Sparkles className="h-4 w-4" />
            Autonomous productivity companion
          </span>
          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] text-white sm:text-7xl">
            Deadline Guardian AI
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            An AI Chief of Staff that breaks down work, ranks urgency, plans your day, and recovers missed deadlines before they become disasters.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link className="btn-primary" to="/register">
              Build my command center
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link className="btn-secondary" to="/login">View dashboard</Link>
          </div>
        </motion.div>
        <motion.div className="glass rounded-lg p-4" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }}>
          <div className="rounded-lg border border-white/10 bg-slate-950/70 p-4">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Recovery Agent</p>
                <h2 className="text-2xl font-black">Deadline risk map</h2>
              </div>
              <span className="badge bg-red-400/15 text-red-100">2 critical</span>
            </div>
            {['DSA assignment', 'Product demo script', 'Security rules review'].map((task, index) => (
              <div key={task} className="mb-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <div className="flex justify-between gap-3">
                  <strong>{task}</strong>
                  <span className="text-sm text-teal-300">{index === 0 ? 'Tonight' : `${index + 1} days`}</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/8">
                  <div className="h-2 rounded-full bg-gradient-to-r from-teal-300 to-blue-400" style={{ width: `${76 - index * 18}%` }} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(([title, text, Icon]) => (
            <motion.article key={title} className="glass rounded-lg p-6" whileHover={{ y: -4 }}>
              <Icon className="mb-4 h-8 w-8 text-teal-300" />
              <h2 className="text-xl font-black">{title}</h2>
              <p className="mt-3 text-slate-400">{text}</p>
            </motion.article>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-12 lg:grid-cols-3">
        {['Capture messy work', 'Agents plan the path', 'Recovery keeps momentum'].map((step, index) => (
          <div className="soft-panel rounded-lg p-6" key={step}>
            <span className="text-sm font-black text-teal-300">0{index + 1}</span>
            <h2 className="mt-2 text-2xl font-black">{step}</h2>
            <p className="mt-3 text-slate-400">Deadline Guardian AI converts intent into a live operating plan with reminders, schedules, and analytics.</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map(([name, quote]) => (
            <blockquote className="glass rounded-lg p-6" key={name}>
              <p className="text-slate-200">"{quote}"</p>
              <footer className="mt-4 text-sm font-bold text-teal-300">{name}</footer>
            </blockquote>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl px-4 py-12">
        {['Does it use Gemini?', 'Can I drag tasks on the calendar?', 'What happens when I miss a deadline?'].map((q) => (
          <details className="mb-3 rounded-lg border border-white/10 bg-white/[0.04] p-5" key={q}>
            <summary className="cursor-pointer font-black">{q}</summary>
            <p className="mt-3 text-slate-400">Yes. The app ships with the required workflow and environment hooks so you can connect Firebase and Gemini for production.</p>
          </details>
        ))}
      </section>
      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-slate-500">
        Deadline Guardian AI. Built for people whose deadlines move faster than their calendar.
      </footer>
    </main>
  )
}
