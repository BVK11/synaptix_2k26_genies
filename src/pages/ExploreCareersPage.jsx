import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CareerCard from '../components/CareerCard.jsx'
import RoadmapModal from '../components/RoadmapModal.jsx'
import Logo from '../components/Logo.jsx'
import { CAREERS_DB } from '../data/careers.js'
import { useAuth } from '../context/AuthContext.tsx'

export default function ExploreCareersPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [filter, setFilter] = useState('all')
  const [sortBy, setSortBy] = useState('salary')
  const [query, setQuery] = useState('')
  const [modalCareer, setModalCareer] = useState(null)

  const levelOrder = {
    '10TH': 1,
    INTER: 2,
    BTECH: 3,
    GRADUATE: 4,
    JOB_SEEKER: 5,
  }

  const careers = useMemo(() => {
    let data = [...CAREERS_DB]

    if (user) {
      const userRank = levelOrder[user.educationLevel] || 3
      data = data.filter((c) => {
        const careerRank = levelOrder[c.minimumEducationLevel] || 3
        // 10th & Inter students should be able to see all future options
        if (user.educationLevel === '10TH' || user.educationLevel === 'INTER') return true
        return careerRank <= userRank
      })
    }

    if (filter !== 'all') data = data.filter((c) => c.field === filter)
    if (query.trim()) {
      const q = query.trim().toLowerCase()
      data = data.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.desc.toLowerCase().includes(q) ||
          c.skills.some((s) => s.toLowerCase().includes(q)),
      )
    }
    if (sortBy === 'salary') data.sort((a, b) => b.salaryNum - a.salaryNum)
    if (sortBy === 'growth') {
      const order = { 'Very High': 4, High: 3, Moderate: 2, Stable: 1 }
      data.sort((a, b) => (order[b.growthLabel] || 0) - (order[a.growthLabel] || 0))
    }
    return data
  }, [filter, query, sortBy, user])

  return (
    <div>
      <nav className="nav-glass fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo onClick={() => navigate('/')} />
          <div className="hidden md:flex items-center gap-7">
            <button type="button" className="nav-link" onClick={() => navigate('/assessment')}>
              Career Assessment
            </button>
            <button type="button" className="nav-link active" onClick={() => navigate('/explore')}>
              Explore Careers
            </button>
            <button type="button" className="nav-link" onClick={() => navigate('/dashboard')}>
              Dashboard
            </button>
            <button type="button" className="nav-link" onClick={() => navigate('/login')}>
              Login
            </button>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-ink-900 text-sand-100 px-4 py-2 rounded-xl text-sm font-semibold">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-sand-300 to-coral-300 flex items-center justify-center font-display font-bold text-white text-xs">
              A
            </div>
            Arjun Verma
          </div>
        </div>
      </nav>

      <section className="pt-20 min-h-screen">
        <div className="hero-bg dot-bg relative overflow-hidden pt-16 pb-12">
          <div className="orb w-72 h-72 bg-sand-200 opacity-40 -top-16 right-0" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="max-w-2xl">
              <span className="tag bg-sand-100 text-sand-700 mb-4 inline-flex">200+ Careers</span>
              <h1 className="font-display text-5xl md:text-6xl font-black leading-[0.95] mb-4">
                Explore <em className="g-text not-italic">Careers</em>
              </h1>
              <p className="text-ink-400 text-lg leading-relaxed">
                Browse all career paths — filtered by domain, salary, and growth potential. Click any card to see a full roadmap.
              </p>
            </div>

            <div className="flex items-center gap-3 mt-8 max-w-xl">
              <div className="flex-1 flex items-center gap-3 bg-white border border-sand-200 rounded-xl px-4 py-3 shadow-sm focus-within:border-sand-500 transition-colors">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#b0a690" strokeWidth="2" strokeLinecap="round">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search careers, skills…"
                  className="flex-1 outline-none text-sm text-ink-700 bg-transparent placeholder:text-ink-300 font-body"
                />
              </div>
              <button
                type="button"
                onClick={() => navigate('/assessment')}
                className="flex items-center gap-2 bg-ink-900 text-sand-50 px-5 py-3 rounded-xl text-sm font-bold hover:bg-ink-800 transition-all"
              >
                Take Assessment
              </button>
            </div>
          </div>
        </div>

        <div className="sticky top-16 z-40 bg-sand-50 border-b border-sand-100 py-3 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {[
              { id: 'all', label: 'All Fields' },
              { id: 'technology', label: '💻 Technology' },
              { id: 'medicine', label: '🏥 Medicine' },
              { id: 'business', label: '📈 Business' },
              { id: 'arts', label: '🎨 Arts & Design' },
              { id: 'government', label: '🏛️ Government' },
              { id: 'science', label: '🔬 Science' },
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors ${
                  filter === f.id ? 'bg-ink-900 text-sand-50 border-ink-900' : 'bg-white text-ink-500 border-sand-200 hover:border-sand-400'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm text-ink-400 font-medium">
              Showing {careers.length} career{careers.length !== 1 ? 's' : ''}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSortBy('salary')}
                className="text-xs text-ink-400 hover:text-ink-700 transition-colors font-semibold border border-sand-200 px-3 py-1.5 rounded-lg hover:border-sand-400"
              >
                Sort: Salary ↓
              </button>
              <button
                type="button"
                onClick={() => setSortBy('growth')}
                className="text-xs text-ink-400 hover:text-ink-700 transition-colors font-semibold border border-sand-200 px-3 py-1.5 rounded-lg hover:border-sand-400"
              >
                Sort: Growth
              </button>
            </div>
          </div>

          {careers.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-4xl mb-3">🔍</div>
              <div className="font-display text-xl font-bold text-ink-700">No careers found</div>
              <div className="text-ink-400 text-sm mt-1">Try a different search term or filter</div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {careers.map((c) => (
                <CareerCard key={c.id} career={c} onOpen={setModalCareer} />
              ))}
            </div>
          )}
        </div>
      </section>

      <RoadmapModal open={!!modalCareer} career={modalCareer} onClose={() => setModalCareer(null)} />
    </div>
  )
}

