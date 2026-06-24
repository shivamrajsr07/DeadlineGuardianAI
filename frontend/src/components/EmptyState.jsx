import { Sparkles } from 'lucide-react'

export default function EmptyState({ title, children }) {
  return (
    <div className="glass rounded-lg p-8 text-center">
      <Sparkles className="mx-auto mb-3 h-8 w-8 text-teal-300" />
      <h3 className="text-xl font-black text-white">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-slate-400">{children}</p>
    </div>
  )
}
