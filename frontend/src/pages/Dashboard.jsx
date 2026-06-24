import { motion } from 'framer-motion'
import { CalendarClock, CheckCircle2, Clock, Flame, Target, TrendingUp } from 'lucide-react'
import ChartPanel from '../components/ChartPanel.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import TaskCard from '../components/TaskCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { activity } from '../data/demoData'
import { useTasks } from '../hooks/useTasks.js'

export default function Dashboard() {
  const { user } = useAuth()
  const { tasks, metrics, updateTask, removeTask } = useTasks()
  const upcoming = tasks.filter((task) => task.status !== 'completed').slice(0, 3)

  return (
    <>
      <PageHeader eyebrow="Dashboard" title={`Welcome, ${user?.displayName || 'Guardian'}`}>
        Your agents are watching deadlines, workload, completion velocity, and recovery risk.
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard icon={Flame} label="Productivity score" value={metrics.productivityScore} helper="AI-adjusted momentum" />
        <StatCard icon={CalendarClock} label="Due today" value={metrics.dueToday} helper="Needs attention" />
        <StatCard icon={Clock} label="Focus hours" value={`${metrics.focusHours}h`} helper="Estimated workload" />
        <StatCard icon={Target} label="Completion rate" value={`${metrics.completionRate}%`} helper="All active tasks" />
        <StatCard icon={CheckCircle2} label="Completed" value={metrics.completed} helper="Finished items" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
        <ChartPanel title="Weekly focus activity" data={activity} />
        <motion.section className="glass rounded-lg p-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-teal-300" />
            <h3 className="text-lg font-black">AI Chief of Staff brief</h3>
          </div>
          <div className="space-y-3 text-sm text-slate-300">
            <p>Critical path: finish the highest priority study task before the next work block.</p>
            <p>Recovery rule: overdue tasks will be pushed into the earliest available focus slot and all lower priority work will be shifted.</p>
            <p>Recommendation: protect two 75-minute deep work sessions today.</p>
          </div>
        </motion.section>
      </div>
      <section className="mt-6">
        <h3 className="mb-4 text-xl font-black">Upcoming deadlines</h3>
        <div className="grid gap-4 xl:grid-cols-3">
          {upcoming.map((task) => (
            <TaskCard key={task.id} task={task} onUpdate={updateTask} onDelete={removeTask} />
          ))}
        </div>
      </section>
    </>
  )
}
