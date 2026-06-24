export default function StatCard({ icon: Icon, label, value, helper }) {
  return (
    <section className="glass rounded-lg p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-bold text-slate-300">{label}</span>
        <Icon className="h-5 w-5 text-teal-300" />
      </div>
      <strong className="text-3xl font-black text-white">{value}</strong>
      <p className="mt-2 text-sm text-slate-400">{helper}</p>
    </section>
  )
}
