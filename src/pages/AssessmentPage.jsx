import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CareerCard from '../components/CareerCard.jsx'
import RoadmapModal from '../components/RoadmapModal.jsx'
import Logo from '../components/Logo.jsx'
import { CAREERS_DB } from '../data/careers.js'
import { useAuth } from '../context/AuthContext.tsx'

const GROUPS = [
  {
    id: 'interests',
    title: 'What are your Interests?',
    subtitle: 'Select all that genuinely excite you — you can pick multiple.',
    items: [
      { value: 'technology', emoji: '💻', title: 'Technology', sub: 'Coding, AI, gadgets, software' },
      { value: 'medicine', emoji: '🏥', title: 'Medicine', sub: 'Healthcare, biology, patients' },
      { value: 'business', emoji: '📈', title: 'Business', sub: 'Finance, startups, strategy' },
      { value: 'arts', emoji: '🎨', title: 'Arts & Design', sub: 'Creativity, visuals, UX, media' },
      { value: 'government', emoji: '🏛️', title: 'Government & Law', sub: 'Civil services, policy, justice' },
      { value: 'science', emoji: '🔬', title: 'Science & Research', sub: 'Discovery, lab work, academia' },
    ],
  },
  {
    id: 'strengths',
    title: 'What are your Strengths?',
    subtitle: "Pick the skills you're naturally good at (or love developing).",
    items: [
      { value: 'problem-solving', emoji: '🧩', title: 'Problem Solving', sub: 'Breaking down complex challenges' },
      { value: 'creativity', emoji: '💡', title: 'Creativity', sub: 'Ideation, innovation, design thinking' },
      { value: 'leadership', emoji: '🎯', title: 'Leadership', sub: 'Guiding teams, strategy, decisions' },
      { value: 'analysis', emoji: '📊', title: 'Analysis', sub: 'Data, research, logical reasoning' },
      { value: 'communication', emoji: '💬', title: 'Communication', sub: 'Presenting, writing, negotiating' },
      { value: 'empathy', emoji: '🤝', title: 'Empathy & Care', sub: 'Helping people, listening, support' },
    ],
  },
  {
    id: 'workstyle',
    title: 'Preferred Work Style',
    subtitle: 'Where do you picture yourself thriving? Choose your ideal environment.',
    items: [
      { value: 'corporate', emoji: '🏢', title: 'Corporate', sub: 'Structured teams, MNCs, clear growth' },
      { value: 'startup', emoji: '🚀', title: 'Startup', sub: 'Fast-paced, ownership, innovation' },
      { value: 'research', emoji: '🔬', title: 'Research / Academia', sub: 'Deep thinking, labs, publishing' },
      { value: 'government', emoji: '🏛️', title: 'Government / PSU', sub: 'Stability, public service, impact' },
      { value: 'remote', emoji: '🌍', title: 'Remote / Freelance', sub: 'Independence, flexibility, global' },
      { value: 'creative-studio', emoji: '🎬', title: 'Creative Studio / Agency', sub: 'Collaborative, artistic, diverse' },
    ],
  },
]

function computeTopMatches(selections) {
  const allKeys = [...selections.interests, ...selections.strengths, ...selections.workstyle]
  const scored = CAREERS_DB.map((c) => {
    const matches = c.matchKeywords.filter((k) => allKeys.includes(k)).length
    const score = Math.round(60 + (matches / c.matchKeywords.length) * 38)
    return { ...c, score: Math.min(score, 99) }
  }).sort((a, b) => b.score - a.score)

  const top = []
  const usedFields = new Set()
  for (const c of scored) {
    if (!usedFields.has(c.field) && top.length < 3) {
      top.push(c)
      usedFields.add(c.field)
    }
    if (top.length === 3) break
  }
  for (const c of scored) {
    if (top.length >= 3) break
    if (!top.find((x) => x.id === c.id)) top.push(c)
  }
  return top.slice(0, 3)
}

export default function AssessmentPage() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [selections, setSelections] = useState({ interests: [], strengths: [], workstyle: [] })
  const [view, setView] = useState('assessment') // assessment | loading | results
  const [errors, setErrors] = useState({})
  const [modalCareer, setModalCareer] = useState(null)

  const profileChips = useMemo(() => {
    return [...selections.interests, ...selections.strengths, ...selections.workstyle]
  }, [selections])

  const results = useMemo(() => {
    if (view !== 'results') return []
    // filter careers visible for this user first
    const levelOrder = { '10TH': 1, INTER: 2, BTECH: 3, GRADUATE: 4, JOB_SEEKER: 5 }
    let pool = CAREERS_DB
    if (user) {
      const userRank = levelOrder[user.educationLevel] || 3
      pool = CAREERS_DB.filter((c) => {
        const careerRank = levelOrder[c.minimumEducationLevel] || 3
        // 10th & Inter students should still see long-term goal careers
        if (user.educationLevel === '10TH' || user.educationLevel === 'INTER') return true
        return careerRank <= userRank
      })
    }
    // reuse computeTopMatches but with narrowed pool
    const allKeys = [...selections.interests, ...selections.strengths, ...selections.workstyle]
    const scored = pool
      .map((c) => {
        const matches = c.matchKeywords.filter((k) => allKeys.includes(k)).length
        const score = Math.round(60 + (matches / c.matchKeywords.length) * 38)
        return { ...c, score: Math.min(score, 99) }
      })
      .sort((a, b) => b.score - a.score)
    return scored.slice(0, 3)
  }, [selections, view, user])

  const toggle = (group, value) => {
    setSelections((prev) => {
      const current = new Set(prev[group] || [])
      if (current.has(value)) current.delete(value)
      else current.add(value)
      return { ...prev, [group]: Array.from(current) }
    })
    setErrors((e) => ({ ...e, [group]: false }))
  }

  const submit = () => {
    const nextErrors = {}
    for (const g of GROUPS) {
      if (!selections[g.id] || selections[g.id].length === 0) nextErrors[g.id] = true
    }
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setView('loading')
    window.scrollTo(0, 0)
    window.setTimeout(() => setView('results'), 1400)
  }

  const reset = () => {
    setView('assessment')
    window.scrollTo(0, 0)
  }

  return (
    <div>
      <nav className="nav-glass fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo onClick={() => navigate('/')} />

          <div className="hidden md:flex items-center gap-7">
            <button type="button" className={`nav-link ${view !== 'results' ? 'active' : ''}`} onClick={() => setView('assessment')}>
              Career Assessment
            </button>
            <button type="button" className="nav-link" onClick={() => navigate('/explore')}>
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

      <section className="pt-20">
        {view === 'assessment' && (
          <div>
            <div className="hero-bg dot-bg relative overflow-hidden pt-16 pb-12">
              <div className="orb w-72 h-72 bg-sand-200 opacity-40 -top-16 -left-16" />
              <div className="orb w-56 h-56 bg-coral-100 opacity-30 top-10 right-0" />

              <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
                <span className="tag bg-sand-100 text-sand-700 mb-4 inline-flex animate-fade-in">
                  <span className="w-1.5 h-1.5 rounded-full bg-coral-400 animate-pulse inline-block" />
                  AI-Powered Assessment
                </span>
                <h1 className="font-display text-5xl md:text-6xl font-black leading-[0.95] tracking-tight mb-4 animate-fade-up">
                  Career
                  <br />
                  <em className="g-text not-italic">Assessment</em>
                </h1>
                <p className="text-ink-400 text-lg leading-relaxed max-w-xl mx-auto animate-fade-up">
                  Answer 3 quick sections about yourself. Our AI will analyse your profile and recommend the best career paths for you.
                </p>
              </div>
            </div>

            <div className="max-w-3xl mx-auto px-6 py-12">
              {GROUPS.map((g, idx) => (
                <div key={g.id}>
                  <div className="flex items-start gap-4 mb-7">
                    <div className="w-10 h-10 rounded-xl bg-sand-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="font-display font-bold">{idx + 1}</span>
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-ink-900 mb-1">{g.title}</h2>
                      <p className="text-ink-400 text-sm">{g.subtitle}</p>
                    </div>
                  </div>

                  <div className={`grid grid-cols-1 sm:grid-cols-2 ${g.id === 'interests' ? 'lg:grid-cols-3' : ''} gap-3`}>
                    {g.items.map((it) => {
                      const selected = selections[g.id]?.includes(it.value)
                      return (
                        <div
                          key={it.value}
                          className={`opt-card ${selected ? 'selected' : ''}`}
                          role="button"
                          tabIndex={0}
                          onClick={() => toggle(g.id, it.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') toggle(g.id, it.value)
                          }}
                        >
                          <div className="opt-emoji-bg">{it.emoji}</div>
                          <div>
                            <div className="font-semibold text-sm">{it.title}</div>
                            <div className={`text-xs ${selected ? 'text-sand-300' : 'text-ink-400'}`}>{it.sub}</div>
                          </div>
                          <div className="opt-check">
                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {errors[g.id] ? (
                    <p className="text-xs text-ink-300 mt-3 italic">Please select at least one option to continue.</p>
                  ) : null}

                  <div className="my-10 h-px bg-gradient-to-r from-transparent via-sand-200 to-transparent" />
                </div>
              ))}

              <div className="mt-2">
                <div className="bg-white rounded-2xl border border-sand-100 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <div className="font-display text-lg font-bold text-ink-900 mb-1">Ready to discover your career path?</div>
                    <div className="text-sm text-ink-400">
                      Our AI will match your profile to <strong className="text-ink-700">200+ career options</strong> instantly.
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={submit}
                    className="flex-shrink-0 flex items-center gap-3 bg-ink-900 text-sand-50 px-8 py-4 rounded-2xl font-bold text-base hover:bg-ink-800 transition-all hover:shadow-2xl hover:-translate-y-1 group"
                  >
                    Analyse My Profile →
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {view === 'loading' && (
          <div className="min-h-screen flex flex-col items-center justify-center py-32">
            <div className="relative mb-8">
              <div className="w-20 h-20 rounded-2xl bg-ink-900 flex items-center justify-center mx-auto">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c49535" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
              </div>
              <div className="absolute inset-0 w-20 h-20 mx-auto rounded-2xl bg-sand-400 opacity-40" />
            </div>
            <h2 className="font-display text-2xl font-bold text-ink-900 mb-2">Analysing Your Profile…</h2>
            <p className="text-ink-400 text-sm mb-10">Matching against 200+ career paths</p>
            <div className="flex gap-2 mt-2">
              <div className="w-2 h-2 rounded-full bg-sand-400 animate-bounce" style={{ animationDelay: '0s' }} />
              <div className="w-2 h-2 rounded-full bg-sand-400 animate-bounce" style={{ animationDelay: '.15s' }} />
              <div className="w-2 h-2 rounded-full bg-sand-400 animate-bounce" style={{ animationDelay: '.3s' }} />
            </div>
          </div>
        )}

        {view === 'results' && (
          <div className="min-h-screen">
            <div className="hero-bg relative overflow-hidden pt-16 pb-10">
              <div className="orb w-80 h-80 bg-sand-100 opacity-50 -top-20 -right-20" />
              <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-6">
                  <div>
                    <button type="button" onClick={reset} className="flex items-center gap-2 text-sm text-ink-400 hover:text-ink-700 transition-colors mb-4">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <line x1="19" y1="12" x2="5" y2="12" />
                        <polyline points="12 19 5 12 12 5" />
                      </svg>
                      Retake Assessment
                    </button>
                    <span className="tag bg-sage-100 text-sage-700 mb-3 inline-flex">Analysis Complete</span>
                    <h2 className="font-display text-4xl md:text-5xl font-black text-ink-900 leading-tight mb-2">
                      Your Top Career
                      <br />
                      <em className="g-text not-italic">Matches</em>
                    </h2>
                    <p className="text-ink-400 text-base max-w-lg">
                      Based on your interests, strengths, and work style, here are your <strong className="text-ink-700">3 best-fit careers</strong>.
                    </p>
                  </div>

                  <div className="flex-shrink-0">
                    <div className="bg-white rounded-2xl border border-sand-100 p-5 min-w-[220px]">
                      <div className="text-xs font-bold text-ink-400 uppercase tracking-widest mb-3">Your Profile</div>
                      <div className="flex flex-wrap gap-2">
                        {profileChips.map((v) => (
                          <span key={v} className="tag bg-sand-100 text-sand-700">
                            {v.replace('-', ' ')}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-10">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {results.map((c) => (
                  <CareerCard key={c.id} career={c} onOpen={setModalCareer} />
                ))}
              </div>

              <div className="mt-12 text-center">
                <p className="text-ink-400 text-sm mb-4">Want to explore more options?</p>
                <button
                  type="button"
                  onClick={() => navigate('/explore')}
                  className="inline-flex items-center gap-2 bg-ink-900 text-sand-50 px-7 py-3.5 rounded-xl font-bold text-sm hover:bg-ink-800 transition-all hover:shadow-xl hover:-translate-y-1"
                >
                  Browse All Careers →
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      <RoadmapModal open={!!modalCareer} career={modalCareer} onClose={() => setModalCareer(null)} />
    </div>
  )
}

