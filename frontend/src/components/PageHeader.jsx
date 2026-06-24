export default function PageHeader({ eyebrow, title, children, action }) {
  return (
    <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-teal-300">{eyebrow}</p>
        <h2 className="text-3xl font-black text-white sm:text-4xl">{title}</h2>
        {children && <p className="mt-3 max-w-2xl text-slate-300">{children}</p>}
      </div>
      {action}
    </div>
  )
}
