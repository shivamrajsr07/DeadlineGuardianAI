import { CalendarClock, CheckCircle2, Circle, Trash2 } from 'lucide-react'
import { formatDate, isOverdue } from '../lib/dates'

const priorityStyle = {
  Critical: 'bg-red-400/15 text-red-200',
  High: 'bg-amber-300/15 text-amber-100',
  Medium: 'bg-blue-300/15 text-blue-100',
  Low: 'bg-emerald-300/15 text-emerald-100',
}

export default function TaskCard({ task, onUpdate, onDelete }) {
  const done = task.status === 'completed'
  return (
    <article className="glass rounded-lg p-4">
      <div className="flex items-start justify-between gap-3">
        <button
          className="mt-1 text-teal-300"
          onClick={() => onUpdate(task.id, { status: done ? 'todo' : 'completed', progress: done ? 40 : 100 })}
          aria-label={done ? 'Mark incomplete' : 'Mark complete'}
        >
          {done ? <CheckCircle2 className="h-6 w-6" /> : <Circle className="h-6 w-6" />}
        </button>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-black text-white">{task.title}</h3>
          <p className="mt-1 text-sm text-slate-400">{task.notes || 'No notes added'}</p>
        </div>
        <button className="rounded-md p-2 text-slate-400 hover:bg-red-400/10 hover:text-red-200" onClick={() => onDelete(task.id)} aria-label="Delete task">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <span className={`badge ${priorityStyle[task.priority] || priorityStyle.Medium}`}>{task.priority}</span>
        <span className="badge bg-white/8 text-slate-200">{task.category || 'General'}</span>
        <span className={`badge ${isOverdue(task) ? 'bg-red-400/15 text-red-200' : 'bg-teal-300/15 text-teal-100'}`}>
          <CalendarClock className="h-3.5 w-3.5" />
          {formatDate(task.deadline)}
        </span>
      </div>
      <div className="mt-4">
        <div className="mb-2 flex justify-between text-xs font-bold text-slate-400">
          <span>{task.status}</span>
          <span>{task.progress || 0}%</span>
        </div>
        <div className="h-2 rounded-full bg-white/8">
          <div className="h-2 rounded-full bg-gradient-to-r from-teal-300 to-blue-400" style={{ width: `${task.progress || 0}%` }} />
        </div>
      </div>
    </article>
  )
}
