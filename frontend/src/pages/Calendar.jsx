import { useMemo, useState } from 'react'
import { CalendarDays } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { useTasks } from '../hooks/useTasks.js'

export default function Calendar() {
  const { tasks, updateTask } = useTasks()
  const [dragged, setDragged] = useState(null)
  const days = useMemo(() => Array.from({ length: 35 }, (_, index) => {
    const date = new Date()
    date.setDate(date.getDate() - date.getDay() + index)
    return date
  }), [])

  function moveTask(day) {
    if (!dragged) return
    const current = new Date(dragged.deadline || Date.now())
    const target = new Date(day)
    target.setHours(current.getHours() || 9, current.getMinutes() || 0, 0, 0)
    updateTask(dragged.id, { deadline: target.toISOString() })
    setDragged(null)
  }

  return (
    <>
      <PageHeader eyebrow="Calendar" title="Monthly and weekly scheduling">
        Drag task chips across days to reschedule deadlines and keep the recovery plan current.
      </PageHeader>
      <div className="glass rounded-lg p-4">
        <div className="mb-4 flex items-center gap-2 text-lg font-black">
          <CalendarDays className="h-5 w-5 text-teal-300" />
          This month
        </div>
        <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => <div key={day}>{day}</div>)}
        </div>
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-7">
          {days.map((day) => {
            const dayTasks = tasks.filter((task) => task.deadline && new Date(task.deadline).toDateString() === day.toDateString())
            return (
              <div
                key={day.toISOString()}
                className="min-h-36 rounded-lg border border-white/10 bg-white/[0.035] p-3"
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => moveTask(day)}
              >
                <div className="mb-2 text-sm font-black text-white">{day.getDate()}</div>
                <div className="space-y-2">
                  {dayTasks.map((task) => (
                    <button
                      draggable
                      onDragStart={() => setDragged(task)}
                      key={task.id}
                      className="w-full rounded-md bg-teal-300/15 px-2 py-2 text-left text-xs font-bold text-teal-100"
                    >
                      {task.title}
                    </button>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      <section className="mt-6 grid gap-4 lg:grid-cols-3">
        {tasks.slice(0, 6).map((task) => (
          <div className="soft-panel rounded-lg p-4" key={task.id}>
            <p className="text-sm text-slate-400">Weekly overlay</p>
            <h3 className="font-black">{task.title}</h3>
            <p className="mt-2 text-sm text-teal-300">{task.priority} priority</p>
          </div>
        ))}
      </section>
    </>
  )
}
