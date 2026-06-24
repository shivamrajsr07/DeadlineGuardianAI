import { Award, CircleAlert, Clock, Percent, TrendingUp } from 'lucide-react'
import ChartPanel from '../components/ChartPanel.jsx'
import PageHeader from '../components/PageHeader.jsx'
import StatCard from '../components/StatCard.jsx'
import { activity } from '../data/demoData.js'
import { useTasks } from '../hooks/useTasks.js'

export default function Analytics() {
  const { metrics } = useTasks()
  return (
    <>
      <PageHeader eyebrow="Analytics" title="Performance and weekly report">
        Understand completed tasks, missed work, focus hours, productivity trend, and success rate.
      </PageHeader>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        <StatCard icon={TrendingUp} label="Trend" value="+18%" helper="Week over week" />
        <StatCard icon={Award} label="Completed" value={metrics.completed} helper="Tasks finished" />
        <StatCard icon={CircleAlert} label="Missed" value={metrics.overdue} helper="Needs recovery" />
        <StatCard icon={Clock} label="Focus" value={`${metrics.focusHours}h`} helper="Estimated this week" />
        <StatCard icon={Percent} label="Success" value={`${metrics.completionRate}%`} helper="Completion rate" />
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <ChartPanel title="Productivity trend" data={activity} />
        <ChartPanel title="Completed vs missed" data={activity} type="bar" />
      </div>
      <section className="glass mt-6 rounded-lg p-5">
        <h3 className="text-xl font-black">Weekly report</h3>
        <p className="mt-3 text-slate-300">Your strongest pattern is midweek focus. The recommended intervention is to schedule critical tasks before lower priority admin work and reserve recovery slots after lunch.</p>
      </section>
    </>
  )
}
