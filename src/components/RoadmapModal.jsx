export default function RoadmapModal({ open, career, onClose }) {
  if (!open || !career) return null

  const phaseColors = ['#4a8065', '#c49535', '#7c3aed', '#f4522a']

  return (
    <div className="modal-overlay open" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-box p-0" onClick={(e) => e.stopPropagation()}>
        <div className="p-8 rounded-t-3xl relative overflow-hidden" style={{ background: career.cardBg, color: career.cardText }}>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center hover:bg-opacity-30 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <div className="text-4xl mb-4">{career.icon}</div>
          <h2 className="font-display text-3xl font-black mb-1">{career.name}</h2>
          <p className="text-sm opacity-80 leading-relaxed max-w-sm">{career.desc}</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center bg-sand-50 rounded-xl p-4">
              <div className="font-display text-xl font-bold text-ink-900 mb-0.5">{career.salary}</div>
              <div className="text-xs text-ink-400">Avg Salary</div>
            </div>
            <div className="text-center bg-sand-50 rounded-xl p-4">
              <div className="font-display text-xl font-bold text-ink-900 mb-0.5">{career.growthPct}</div>
              <div className="text-xs text-ink-400">Job Growth</div>
            </div>
            <div className="text-center bg-sand-50 rounded-xl p-4">
              <div className="font-display text-xl font-bold text-ink-900 mb-0.5">{career.difficulty}</div>
              <div className="text-xs text-ink-400">Difficulty</div>
            </div>
          </div>

          {career.exams && career.exams.length > 0 ? (
            <div className="mb-8">
              <h3 className="font-display text-lg font-bold text-ink-900 mb-3">🎓 Entrance & Key Exams</h3>
              <div className="space-y-2">
                {career.exams.map((e) => (
                  <div key={e.name} className="flex items-start gap-3 bg-sand-50 border border-sand-100 rounded-2xl p-3">
                    <div className="mt-0.5 text-sm font-semibold text-sand-700">{e.name}</div>
                    <div className="flex-1 text-xs text-ink-500">
                      {e.when ? <div className="font-semibold text-ink-700 mb-0.5">When: {e.when}</div> : null}
                      {e.notes ? <div>{e.notes}</div> : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <h3 className="font-display text-lg font-bold text-ink-900 mb-4">📍 Learning Roadmap</h3>
          <div className="space-y-3 mb-8">
            {career.roadmap.map((p, i) => (
              <div key={p.phase} className="flex gap-4 items-start">
                <div className="flex flex-col items-center flex-shrink-0" style={{ marginTop: 2 }}>
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white"
                    style={{ background: phaseColors[i % phaseColors.length] }}
                  >
                    {i + 1}
                  </div>
                  {i < career.roadmap.length - 1 ? (
                    <div className="w-0.5 bg-sand-200 flex-1 my-1" style={{ minHeight: 20 }} />
                  ) : null}
                </div>
                <div className="pb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-sm text-ink-900">{p.phase}</span>
                    <span
                      className="tag text-xs"
                      style={{ background: `${phaseColors[i % phaseColors.length]}18`, color: phaseColors[i % phaseColors.length] }}
                    >
                      ⏱ {p.dur}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tasks.map((t) => (
                      <span key={t} className="text-xs bg-sand-100 text-ink-600 px-2.5 py-1 rounded-lg">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <h3 className="font-display text-lg font-bold text-ink-900 mb-3">🛠️ Key Skills to Build</h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {career.skills.map((s) => (
              <span
                key={s}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{ background: `${career.accentCol}15`, color: '#1a1710', border: `1px solid ${career.accentCol}40` }}
              >
                {s}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full bg-ink-900 text-sand-50 py-4 rounded-2xl font-bold hover:bg-ink-800 transition-all hover:shadow-xl"
          >
            Save This Roadmap →
          </button>
        </div>
      </div>
    </div>
  )
}

