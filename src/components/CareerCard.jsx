export default function CareerCard({ career, onOpen }) {
  const growthColors = { 'Very High': '#4a8065', High: '#c49535', Moderate: '#8b5cf6', Stable: '#0d9488' }
  const gc = growthColors[career.growthLabel] || '#736553'

  const salaryWidth = Math.min((career.salaryNum / 40) * 100, 100)

  return (
    <div className="bg-white border border-sand-100 shadow-sm rounded-3xl overflow-hidden card-lift">
      <div style={{ height: 5, background: career.accentCol }} />
      <div className="p-6">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0" style={{ background: `${career.cardBg}22` }}>
              {career.icon}
            </div>
            <div>
              <div className="tag text-xs mb-0.5" style={{ background: `${gc}18`, color: gc }}>
                {career.field}
              </div>
              <h3 className="font-display font-bold text-lg text-ink-900 leading-tight">{career.name}</h3>
            </div>
          </div>
        </div>

        <p className="text-sm text-ink-400 leading-relaxed mb-5 line-clamp-2">{career.desc}</p>

        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="bg-sand-50 rounded-xl p-3 text-center">
            <div className="font-display font-bold text-sm text-ink-900 leading-tight mb-0.5">{career.salary}</div>
            <div className="text-xs text-ink-400">Avg Salary</div>
          </div>
          <div className="bg-sand-50 rounded-xl p-3 text-center">
            <div className="font-display font-bold text-sm leading-tight mb-0.5" style={{ color: gc }}>
              {career.growthPct}
            </div>
            <div className="text-xs text-ink-400">Job Growth</div>
          </div>
          <div className="bg-sand-50 rounded-xl p-3 text-center">
            <div className="font-display font-bold text-sm leading-tight mb-0.5">{career.difficulty}</div>
            <div className="text-xs text-ink-400">Level</div>
          </div>
        </div>

        <div className="mb-5">
          <div className="flex justify-between text-xs text-ink-400 mb-1.5">
            <span>Salary range in India</span>
            <span className="font-semibold text-ink-600">{career.salary}</span>
          </div>
          <div className="progress-track" style={{ height: 6, background: '#f7f0e0' }}>
            <div className="progress-fill" style={{ width: `${salaryWidth}%`, background: career.accentCol }} />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-5">
          {career.skills.slice(0, 3).map((s) => (
            <span
              key={s}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{ background: `${career.accentCol}12`, color: '#2c2620', border: `1px solid ${career.accentCol}33` }}
            >
              {s}
            </span>
          ))}
          {career.skills.length > 3 ? (
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold bg-sand-100 text-ink-400 border border-sand-200">
              +{career.skills.length - 3} more
            </span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={() => onOpen?.(career)}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
          style={{ background: career.cardBg, color: career.cardText }}
        >
          View Roadmap →
        </button>
      </div>
    </div>
  )
}

