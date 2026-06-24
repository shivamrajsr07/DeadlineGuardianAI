import { useState } from 'react'
import { Plus, Sparkles } from 'lucide-react'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import TaskCard from '../components/TaskCard.jsx'
import { apiFetch } from '../lib/api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useTasks } from '../hooks/useTasks.js'

const initialForm = {
  title: '',
  category: 'Study',
  priority: 'Medium',
  status: 'todo',
  progress: 0,
  deadline: '',
  notes: '',
  estimatedMinutes: 60,
}

export default function Tasks() {
  const { user } = useAuth()
  const { tasks, createTask, updateTask, removeTask } = useTasks()
  const [form, setForm] = useState(initialForm)
  const [breakdown, setBreakdown] = useState(null)
  const [loadingAi, setLoadingAi] = useState(false)

  async function submit(event) {
    event.preventDefault()
    await createTask({ ...form, deadline: form.deadline ? new Date(form.deadline).toISOString() : '' })
    setForm(initialForm)
  }

  async function breakdownTask() {
    setLoadingAi(true)
    try {
      const token = await user?.getIdToken?.()
      const result = await apiFetch('/tasks/breakdown', {
        method: 'POST',
        token,
        body: JSON.stringify({ title: form.title || 'Finish DSA assignment' }),
      })
      setBreakdown(result.breakdown)
    } catch {
      setBreakdown({
        summary: 'Split the work into research, implementation, review, and final submission.',
        subtasks: ['Clarify requirements', 'Solve core problems', 'Test edge cases', 'Package submission'],
        estimatedMinutes: 150,
        order: ['Clarify requirements', 'Solve core problems', 'Test edge cases', 'Package submission'],
      })
    } finally {
      setLoadingAi(false)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Task Management"
        title="Turn obligations into executable plans"
        action={<button className="btn-secondary" onClick={breakdownTask}><Sparkles className="h-4 w-4" />AI breakdown</button>}
      >
        Create, edit, complete, and recover tasks with deadline-aware priority.
      </PageHeader>
      <div className="grid gap-6 xl:grid-cols-[.8fr_1.2fr]">
        <section className="glass rounded-lg p-5">
          <h3 className="mb-4 text-xl font-black">Create task</h3>
          <form className="space-y-4" onSubmit={submit}>
            <input className="input" placeholder="Task title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <div className="grid gap-3 sm:grid-cols-2">
              <select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                {['Critical', 'High', 'Medium', 'Low'].map((item) => <option key={item}>{item}</option>)}
              </select>
              <input className="input" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input className="input" type="datetime-local" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
              <input className="input" type="number" min="0" max="100" value={form.progress} onChange={(e) => setForm({ ...form, progress: e.target.value })} />
            </div>
            <textarea className="input min-h-28" placeholder="Notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            <button className="btn-primary w-full" type="submit"><Plus className="h-5 w-5" />Add task</button>
          </form>
          {breakdown && (
            <div className="soft-panel mt-5 rounded-lg p-4">
              <p className="font-bold text-teal-300">{loadingAi ? 'Thinking...' : 'AI plan'}</p>
              <p className="mt-2 text-sm text-slate-300">{breakdown.summary}</p>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-300">
                {(breakdown.order || breakdown.subtasks || []).map((item) => <li key={item}>{item}</li>)}
              </ol>
            </div>
          )}
        </section>
        <section className="space-y-4">
          {tasks.length ? tasks.map((task) => <TaskCard key={task.id} task={task} onUpdate={updateTask} onDelete={removeTask} />) : (
            <EmptyState title="No tasks yet">Create your first task and let the agents build a plan around it.</EmptyState>
          )}
        </section>
      </div>
    </>
  )
}
