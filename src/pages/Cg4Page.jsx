import { useEffect, useMemo, useState } from 'react'

const STEPS = [
  'Learn Python Basics',
  'Master Statistics',
  'Study Machine Learning',
  'Build 3 Real Projects',
  'Apply for Internships',
  'Prepare for Interviews',
]

export default function Cg4Page() {
  const [page, setPage] = useState('roadmap') // roadmap | compare | dashboard
  const [checked, setChecked] = useState(() => {
    const next = {}
    for (let i = 0; i < STEPS.length; i++) next[i] = false
    return next
  })
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    const next = {}
    for (let i = 0; i < STEPS.length; i++) next[i] = window.localStorage.getItem(`cg4-step-${i}`) === 'true'
    setChecked(next)
  }, [])

  const percent = useMemo(() => {
    const total = STEPS.length
    const done = Object.values(checked).filter(Boolean).length
    return Math.round((done / total) * 100)
  }, [checked])

  const toggle = (i) => {
    setChecked((prev) => {
      const next = { ...prev, [i]: !prev[i] }
      window.localStorage.setItem(`cg4-step-${i}`, String(next[i]))
      return next
    })
  }

  return (
    <div>
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between">
        <div className="font-display text-xl font-bold">CareerVerse</div>
        <div className="flex gap-6 text-sm font-medium">
          <button type="button" onClick={() => setPage('roadmap')}>
            Roadmap
          </button>
          <button type="button" onClick={() => setPage('compare')}>
            Compare Careers
          </button>
          <button type="button" onClick={() => setPage('dashboard')}>
            Dashboard
          </button>
        </div>
      </nav>

      {page === 'roadmap' && (
        <div className="max-w-4xl mx-auto px-6 py-10">
          <h1 className="font-display text-4xl mb-6">Data Scientist Roadmap</h1>

          <div className="mb-8">
            <div className="flex justify-between mb-2 text-sm font-medium">
              <span>Roadmap Progress</span>
              <span>{percent}% Complete</span>
            </div>
            <div className="progress-track" style={{ height: 10 }}>
              <div className="progress-fill" style={{ width: `${percent}%` }} />
            </div>
          </div>

          <div className="space-y-4">
            {STEPS.map((s, i) => (
              <div key={s} className="bg-white p-4 rounded-xl shadow flex items-center gap-3">
                <input type="checkbox" checked={!!checked[i]} onChange={() => toggle(i)} />
                <div className="flex-1">{s}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === 'compare' && (
        <div className="max-w-5xl mx-auto px-6 py-10">
          <h1 className="font-display text-4xl mb-8">Career Comparison</h1>

          <div className="overflow-x-auto bg-white rounded-2xl shadow">
            <table className="min-w-full text-sm text-left">
              <thead className="bg-sand-100 text-ink-800 font-semibold">
                <tr>
                  <th className="px-6 py-4">Criteria</th>
                  <th className="px-6 py-4">Data Scientist</th>
                  <th className="px-6 py-4">Software Engineer</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                <tr>
                  <td className="px-6 py-4">Required Skills</td>
                  <td className="px-6 py-4">Python, ML, Statistics</td>
                  <td className="px-6 py-4">DSA, JavaScript, System Design</td>
                </tr>
                <tr>
                  <td className="px-6 py-4">Average Salary</td>
                  <td className="px-6 py-4">₹12L – ₹25L</td>
                  <td className="px-6 py-4">₹8L – ₹20L</td>
                </tr>
                <tr>
                  <td className="px-6 py-4">Growth Rate</td>
                  <td className="px-6 py-4 text-sage-500 font-semibold">High</td>
                  <td className="px-6 py-4 text-sage-500 font-semibold">Very High</td>
                </tr>
                <tr>
                  <td className="px-6 py-4">Difficulty Level</td>
                  <td className="px-6 py-4">Hard</td>
                  <td className="px-6 py-4">Medium-Hard</td>
                </tr>
                <tr>
                  <td className="px-6 py-4">Work-life Balance</td>
                  <td className="px-6 py-4">Moderate</td>
                  <td className="px-6 py-4">Good</td>
                </tr>
                <tr>
                  <td className="px-6 py-4">Study Duration</td>
                  <td className="px-6 py-4">8–12 Months</td>
                  <td className="px-6 py-4">6–10 Months</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {page === 'dashboard' && (
        <div className="max-w-4xl mx-auto px-6 py-10">
          <h1 className="font-display text-4xl mb-6">Dashboard</h1>

          <div className="bg-white p-8 rounded-2xl shadow text-center">
            <h2 className="font-semibold text-xl mb-4">Ready to take the next step?</h2>
            <button type="button" onClick={() => setModalOpen(true)} className="bg-ink-900 text-white px-8 py-4 rounded-2xl font-semibold">
              Get Personalized Career Plan
            </button>
          </div>
        </div>
      )}

      {modalOpen ? (
        <div className="modal-overlay open" onClick={() => setModalOpen(false)}>
          <div className="modal-box p-8" onClick={(e) => e.stopPropagation()} style={{ background: '#fff' }}>
            <h2 className="font-display text-2xl mb-4">Your Personalized Plan</h2>
            <div className="space-y-3 text-sm">
              <p>
                <strong>Education Level:</strong> B.Tech (3rd Year)
              </p>
              <p>
                <strong>Top Recommended Career:</strong> Data Scientist
              </p>
              <p>
                <strong>Suggested Timeline:</strong> 12 Months Structured Roadmap
              </p>
            </div>
            <button type="button" className="mt-6 w-full bg-sand-500 text-white py-3 rounded-xl font-semibold">
              Start My Career Journey
            </button>
            <button type="button" onClick={() => setModalOpen(false)} className="mt-3 text-sm text-gray-500 w-full">
              Cancel
            </button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

