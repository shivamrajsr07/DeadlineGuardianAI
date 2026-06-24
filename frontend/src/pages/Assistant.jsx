import { useState } from 'react'
import { Bot, Send, Sparkles } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useTasks } from '../hooks/useTasks.js'
import { apiFetch } from '../lib/api.js'

const starters = ['Build a study plan for this week', 'Which task should I do first?', 'Recover my missed deadlines']

export default function Assistant() {
  const { user } = useAuth()
  const { tasks } = useTasks()
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'I am watching your deadlines. Ask me for a plan, reprioritization, or recovery strategy.' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  async function send(content = input) {
    if (!content.trim()) return
    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setInput('')
    setLoading(true)
    try {
      const token = await user?.getIdToken?.()
      const result = await apiFetch('/chat', {
        method: 'POST',
        token,
        body: JSON.stringify({ message: content, history: next, tasks }),
      })
      setMessages([...next, { role: 'assistant', content: result.reply }])
    } catch {
      setMessages([...next, { role: 'assistant', content: 'Here is the practical move: protect the nearest critical deadline, split it into two focus blocks, then reschedule lower priority work after that block.' }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHeader eyebrow="AI Assistant" title="Productivity coaching and deadline management">
        Gemini-powered chat for recommendations, study plans, and autonomous recovery.
      </PageHeader>
      <div className="grid gap-6 xl:grid-cols-[1fr_.35fr]">
        <section className="glass flex h-[70vh] flex-col rounded-lg p-4">
          <div className="scrollbar-thin flex-1 space-y-3 overflow-y-auto pr-2">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[82%] rounded-lg px-4 py-3 ${message.role === 'user' ? 'bg-teal-300 text-slate-950' : 'bg-white/8 text-slate-100'}`}>
                  {message.content}
                </div>
              </div>
            ))}
            {loading && <div className="rounded-lg bg-white/8 px-4 py-3 text-slate-400">Thinking through your workload...</div>}
          </div>
          <form className="mt-4 flex gap-2" onSubmit={(event) => { event.preventDefault(); send() }}>
            <input className="input" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Ask your AI Chief of Staff..." />
            <button className="btn-primary !px-4" type="submit" aria-label="Send"><Send className="h-5 w-5" /></button>
          </form>
        </section>
        <aside className="space-y-4">
          <div className="glass rounded-lg p-5">
            <Bot className="mb-3 h-8 w-8 text-teal-300" />
            <h3 className="text-lg font-black">Agent toolkit</h3>
            <p className="mt-2 text-sm text-slate-400">Task breakdown, priority scoring, smart scheduling, and missed-deadline recovery.</p>
          </div>
          {starters.map((starter) => (
            <button key={starter} className="btn-secondary w-full justify-start" onClick={() => send(starter)}>
              <Sparkles className="h-4 w-4" />
              {starter}
            </button>
          ))}
        </aside>
      </div>
    </>
  )
}
