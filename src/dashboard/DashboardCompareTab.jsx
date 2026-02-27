import { useMemo, useState } from 'react'
import { CAREERS_DB } from '../data/careers.js'
import { useAuth } from '../context/AuthContext.tsx'

function metricNumber(c) {
  // salaryNum already exists; treat it as 0..40-ish.
  return c.salaryNum
}

const NAMES_BY_LEVEL = {
  '10TH': ['Software Engineer', 'MBBS Doctor', 'Graphic Designer', 'IAS / Civil Services'],
  INTER: ['Software Engineer', 'MBBS Doctor', 'Graphic Designer', 'IAS / Civil Services'],
  BTECH: ['Software Engineer', 'Data Scientist', 'Product Manager', 'Data Engineer'],
  GRADUATE: ['Product Manager', 'IAS / Civil Services', 'Investment Banker', 'Data Scientist'],
  JOB_SEEKER: ['Software Engineer', 'Data Engineer', 'Digital Marketing Strategist', 'Product Manager'],
}

const FALLBACK_NAMES = ['Software Engineer', 'Data Scientist', 'Product Manager']

export default function DashboardCompareTab() {
  const { user } = useAuth()
  const level = user?.educationLevel || 'BTECH'

  const targetNames = NAMES_BY_LEVEL[level] || FALLBACK_NAMES
  const filtered = CAREERS_DB.filter((c) => targetNames.includes(c.name))
  const careers = filtered.length ? filtered : CAREERS_DB.filter((c) => FALLBACK_NAMES.includes(c.name))

  const [aId, setAId] = useState(careers[0]?.id ?? 1)
  const [bId, setBId] = useState(careers[1]?.id ?? careers[0]?.id ?? 1)

  const a = useMemo(() => CAREERS_DB.find((c) => c.id === Number(aId)) || CAREERS_DB[0], [aId])
  const b = useMemo(() => CAREERS_DB.find((c) => c.id === Number(bId)) || CAREERS_DB[1], [bId])

  const aSalary = Math.min((metricNumber(a) / 40) * 100, 100)
  const bSalary = Math.min((metricNumber(b) / 40) * 100, 100)

  const growthOrder = { 'Very High': 95, High: 85, Moderate: 70, Stable: 60 }
  const aGrowth = growthOrder[a.growthLabel] ?? 75
  const bGrowth = growthOrder[b.growthLabel] ?? 75

  const diffOrder = { Easy: 70, Medium: 78, Hard: 90, 'Very Hard': 96 }
  const aDiff = diffOrder[a.difficulty] ?? 80
  const bDiff = diffOrder[b.difficulty] ?? 80

  return (
    <div className="max-w-3xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="text-xs font-semibold text-ink-400 uppercase tracking-wider block mb-2">Career A</label>
          <select
            value={aId}
            onChange={(e) => setAId(e.target.value)}
            className="w-full bg-white border border-sand-200 rounded-xl px-4 py-3 text-sm text-ink-700 outline-none focus:border-sand-500 font-body"
          >
            {careers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold text-ink-400 uppercase tracking-wider block mb-2">Career B</label>
          <select
            value={bId}
            onChange={(e) => setBId(e.target.value)}
            className="w-full bg-white border border-sand-200 rounded-xl px-4 py-3 text-sm text-ink-700 outline-none focus:border-sand-500 font-body"
          >
            {careers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-sand-100">
        <h3 className="font-display text-lg font-bold text-ink-900 mb-5">Side-by-Side Comparison</h3>

        <div className="space-y-5">
          <div>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-ink-500">Avg Salary Strength</span>
              <div className="flex gap-4">
                <span className="text-sand-600 font-semibold">{a.salary} · A</span>
                <span className="text-sage-600 font-semibold">{b.salary} · B</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${aSalary}%` }} />
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${bSalary}%`, background: 'linear-gradient(90deg,#4a8065,#92bca4)' }} />
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-ink-500">Market Demand</span>
              <div className="flex gap-4">
                <span className="text-sand-600 font-semibold">{a.growthLabel}</span>
                <span className="text-sage-600 font-semibold">{b.growthLabel}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${aGrowth}%` }} />
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${bGrowth}%`, background: 'linear-gradient(90deg,#4a8065,#92bca4)' }} />
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-ink-500">Difficulty Level</span>
              <div className="flex gap-4">
                <span className="text-sand-600 font-semibold">{a.difficulty}</span>
                <span className="text-sage-600 font-semibold">{b.difficulty}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${aDiff}%` }} />
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${bDiff}%`, background: 'linear-gradient(90deg,#4a8065,#92bca4)' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

