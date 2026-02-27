import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import { useAuth } from '../context/AuthContext.tsx'
import DashboardAssessmentTab from '../dashboard/DashboardAssessmentTab.jsx'
import DashboardRoadmapsTab from '../dashboard/DashboardRoadmapsTab.jsx'
import DashboardChatTab from '../dashboard/DashboardChatTab.jsx'
import DashboardCompareTab from '../dashboard/DashboardCompareTab.jsx'
import DashboardProfileTab from '../dashboard/DashboardProfileTab.jsx'

const TAB_TITLES = {
  overview: 'Overview',
  assessment: 'Career Assessment',
  roadmap: 'My Roadmaps',
  chat: 'Ask AI Coach',
  compare: 'Career Compare',
  profile: 'My Profile',
}

export default function DashboardPage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('overview')
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false)

  const dateLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' }).format(
        new Date(),
      )
    } catch {
      return 'Friday, 27 February 2026'
    }
  }, [])

  const setTab = (t) => {
    setActiveTab(t)
    setSidebarOpenMobile(false)
  }

  const headingByLevel = {
    '10TH': 'Choose Your Stream & Plan Entrance Exams',
    INTER: 'Exam & College Planner (JEE / NEET / Abroad)',
    BTECH: 'Placement, GATE & MS Abroad Roadmaps',
    GRADUATE: 'UPSC / MBA / Higher Studies Planner',
    JOB_SEEKER: 'Job Switch, Upskilling & Execution Roadmap',
  }

  const tracksByLevel = {
    '10TH': ['Intermediate Streams', 'Diploma', 'ITI', 'Early Tech Skills'],
    INTER: ['Engineering', 'Medical', 'CA / Commerce', 'Law / Design', 'Defense'],
    BTECH: ['Software Jobs', 'Data / AI', 'Core + GATE', 'MBA', 'MS Abroad'],
    GRADUATE: ['MBA', 'Govt Exams', 'Corporate Jobs', 'Career Switch'],
    JOB_SEEKER: ['IT Switch', 'Data / Analytics', 'Digital Marketing', 'Govt Exams', 'Freelancing'],
  }

  const examsByLevel = {
    '10TH': [
      {
        title: 'IIT / NIT Engineering Path',
        exams: [
          'JEE Main – for NITs, IIITs and many state colleges',
          'JEE Advanced – for IITs (after qualifying JEE Main)',
        ],
      },
      {
        title: 'MBBS / Medical Path',
        exams: ['NEET-UG – for MBBS, BDS and most medical UG courses'],
      },
      {
        title: 'Study Abroad (UG)',
        exams: ['SAT / ACT – for many US undergrad programmes', 'IELTS / TOEFL – English test for most countries'],
      },
      {
        title: 'Other Options',
        exams: ['NID / NIFT – Design colleges', 'CLAT – Law colleges', 'NDA – Defence services after 12th'],
      },
    ],
    INTER: [
      {
        title: 'Engineering (India)',
        exams: [
          'JEE Main & Advanced – for IITs, NITs and top colleges',
          'State engineering exams (EAMCET, MHT-CET, etc.)',
        ],
      },
      {
        title: 'Medical (MBBS / BDS)',
        exams: ['NEET-UG – mandatory for MBBS and most medical courses in India'],
      },
      {
        title: 'Commerce / CA',
        exams: ['CA Foundation – first step towards CA', 'CMA Foundation – for cost & management accounting'],
      },
      {
        title: 'Study Abroad (UG)',
        exams: ['SAT (where required)', 'IELTS / TOEFL – English proficiency'],
      },
    ],
    BTECH: [
      {
        title: 'Core / PSU & MTech',
        exams: ['GATE – for MTech and many PSU jobs'],
      },
      {
        title: 'MBA (Product / Management)',
        exams: ['CAT, XAT, NMAT, etc. – Indian B-schools', 'GMAT / GRE – for global MBAs'],
      },
      {
        title: 'MS Abroad',
        exams: ['GRE – for many MS programmes', 'IELTS / TOEFL – English proficiency'],
      },
    ],
    GRADUATE: [
      {
        title: 'UPSC & Government',
        exams: ['UPSC CSE – IAS / IPS / IFS', 'State PSC – state civil services'],
      },
      {
        title: 'MBA & Management',
        exams: ['CAT, XAT, CMAT, etc. – Indian MBAs', 'GMAT / GRE – global MBAs'],
      },
      {
        title: 'Higher Studies / Research',
        exams: ['GATE / CSIR NET – MTech / MSc / research roles', 'GRE + IELTS / TOEFL – MS / PhD abroad'],
      },
    ],
    JOB_SEEKER: [
      {
        title: 'IT & Product Roles',
        exams: ['Company online tests (Aptitude + Coding)', 'Hackathons & coding challenges for referrals'],
      },
      {
        title: 'Govt Exams',
        exams: ['Bank PO, SSC CGL, other central/state exams'],
      },
      {
        title: 'Upskilling',
        exams: ['Vendor certs (AWS, Azure, Google, Meta, etc.) based on your target role'],
      },
    ],
  }

  return (
    <div className="flex h-screen overflow-hidden bg-sand-50">
      <aside
        className={`dash-sidebar w-64 flex-shrink-0 bg-white border-r border-sand-100 flex flex-col p-5 overflow-y-auto ${
          sidebarOpenMobile ? 'mobile-open' : ''
        }`}
      >
        <div className="mb-8">
          <Logo onClick={() => navigate('/')} />
        </div>

        <div className="bg-sand-50 rounded-2xl p-4 mb-6 border border-sand-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sand-300 to-coral-300 flex items-center justify-center font-display font-bold text-white text-lg">
              {user?.email?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <div className="text-sm font-semibold text-ink-900">{user?.email || 'Demo User'}</div>
              <div className="text-xs text-ink-400">{user?.educationLevel || 'BTECH'}</div>
            </div>
          </div>
          <span className="tag bg-ink-900 text-sand-100 text-xs">
            {user ? `🎓 ${user.educationLevel} Student` : '🎓 Demo'}
          </span>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          <p className="text-xs font-semibold text-ink-300 uppercase tracking-widest px-2 mb-2">Menu</p>

          <button type="button" className={`sidebar-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setTab('overview')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            Overview
          </button>

          <button
            type="button"
            className={`sidebar-item ${activeTab === 'assessment' ? 'active' : ''}`}
            onClick={() => setTab('assessment')}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
              <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
            </svg>
            Career Assessment
          </button>

          <button type="button" className={`sidebar-item ${activeTab === 'roadmap' ? 'active' : ''}`} onClick={() => setTab('roadmap')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
              <line x1="8" y1="2" x2="8" y2="18" />
              <line x1="16" y1="6" x2="16" y2="22" />
            </svg>
            Roadmaps
          </button>

          <button type="button" className={`sidebar-item ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setTab('chat')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Ask AI
          </button>

          <p className="text-xs font-semibold text-ink-300 uppercase tracking-widest px-2 mb-2 mt-4">Career Tools</p>
          <button type="button" className={`sidebar-item ${activeTab === 'compare' ? 'active' : ''}`} onClick={() => setTab('compare')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
            Career Compare
          </button>
          <button type="button" className={`sidebar-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setTab('profile')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            Profile
          </button>
        </nav>

        <div className="border-t border-sand-100 pt-4 mt-4">
          <button type="button" className="sidebar-item" onClick={() => navigate('/')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Back to Home
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="dash-topbar px-8 py-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpenMobile((v) => !v)}
              className="md:hidden w-9 h-9 rounded-xl bg-sand-100 flex items-center justify-center"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2c2620" strokeWidth="2" strokeLinecap="round">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            </button>
            <div>
              <h1 className="font-display text-xl font-bold text-ink-900">{TAB_TITLES[activeTab] || activeTab}</h1>
              <p className="text-xs text-ink-400">{dateLabel}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="relative w-9 h-9 rounded-xl bg-sand-100 flex items-center justify-center hover:bg-sand-200 transition-colors"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#736553" strokeWidth="2" strokeLinecap="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-coral-500" />
            </button>
            <button
              type="button"
              onClick={() => {
                logout()
                navigate('/login')
              }}
              className="text-xs text-ink-500 hover:text-ink-900 border border-sand-200 px-3 py-1.5 rounded-xl"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          {activeTab === 'overview' && (
            <div>
              <div className="relative bg-ink-900 rounded-3xl p-8 mb-8 overflow-hidden">
                <div className="orb w-64 h-64 bg-sand-800 opacity-20 -top-10 -right-10" />
                <div className="orb w-48 h-48 bg-coral-800 opacity-15 bottom-0 right-20" />
                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <span className="tag bg-sand-800 text-sand-300 mb-3 inline-flex">
                        <span className="w-1.5 h-1.5 rounded-full bg-sage-400 animate-pulse-soft inline-block mr-1" />
                        Active Session
                      </span>
                      <h2 className="font-display text-3xl md:text-4xl font-bold text-sand-50 mb-2">
                        {headingByLevel[user?.educationLevel || 'BTECH']}
                      </h2>
                      <p className="text-sand-400 text-sm leading-relaxed max-w-md">
                        This dashboard adapts to your profile and shows careers, roadmaps, and tools for your current stage.
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="relative w-28 h-28">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                          <circle cx="50" cy="50" r="42" fill="none" stroke="#2c2620" strokeWidth="10" />
                          <circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            stroke="url(#progressGrad)"
                            strokeWidth="10"
                            strokeDasharray="264"
                            strokeDashoffset="84"
                            strokeLinecap="round"
                          />
                          <defs>
                            <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#c49535" />
                              <stop offset="100%" stopColor="#f4522a" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-display text-2xl font-bold text-sand-50">68%</span>
                          <span className="text-xs text-sand-400">Progress</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { emoji: '🎯', value: '94%', label: 'Career Match Score' },
                  { emoji: '📚', value: '8', label: 'Skills in Progress' },
                  { emoji: '💬', value: '12', label: 'AI Chat Sessions' },
                  { emoji: '🏆', value: '3', label: 'Roadmaps Saved' },
                ].map((s) => (
                  <div key={s.label} className="relative bg-white rounded-2xl p-5 border border-sand-100 card-lift overflow-hidden">
                    <div className="text-2xl mb-1">{s.emoji}</div>
                    <div className="font-display text-2xl font-bold text-ink-900 mb-0.5">{s.value}</div>
                    <div className="text-xs text-ink-400">{s.label}</div>
                    <div className="stat-bar bg-gradient-to-r from-sand-300 to-sand-500" />
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <h3 className="font-display text-lg font-bold text-ink-900 mb-1">Quick Actions</h3>
                <p className="text-xs text-ink-400 mb-4">
                  Tracks for you:{' '}
                  {(tracksByLevel[user?.educationLevel || 'BTECH'] || []).join(' · ')}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('/assessment')}
                    className="group flex items-center gap-4 bg-ink-900 text-sand-50 rounded-2xl p-5 hover:bg-ink-800 transition-all text-left hover:shadow-xl hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 rounded-xl bg-ink-800 flex items-center justify-center flex-shrink-0 group-hover:bg-sand-800 transition-colors" />
                    <div>
                      <div className="font-semibold text-sm mb-0.5">Take Career Assessment</div>
                      <div className="text-xs text-sand-400">15 questions · 5 min</div>
                    </div>
                    <span className="ml-auto opacity-60">→</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('/explore')}
                    className="group flex items-center gap-4 bg-sand-100 rounded-2xl p-5 hover:bg-sand-200 transition-all text-left hover:shadow-lg hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center flex-shrink-0 shadow-sm" />
                    <div>
                      <div className="font-semibold text-sm text-ink-900 mb-0.5">Explore Roadmaps</div>
                      <div className="text-xs text-ink-400">Browse career paths</div>
                    </div>
                    <span className="ml-auto opacity-60">→</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setTab('chat')}
                    className="group flex items-center gap-4 bg-sage-50 border border-sage-100 rounded-2xl p-5 hover:bg-sage-100 transition-all text-left hover:shadow-lg hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sage-100 flex items-center justify-center flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-sm text-ink-900 mb-0.5">Ask AI Coach</div>
                      <div className="text-xs text-ink-400">Get instant guidance</div>
                    </div>
                    <span className="ml-auto opacity-60">→</span>
                  </button>
                </div>
              </div>

              <div className="mb-8 mt-6">
                <h3 className="font-display text-lg font-bold text-ink-900 mb-1">Entrance Exams for Your Stage</h3>
                <p className="text-xs text-ink-400 mb-4">
                  Curated exam roadmap based on your profile – 10th, Inter, BTech, Graduate or Job Seeker.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {(examsByLevel[user?.educationLevel || 'BTECH'] || []).map((block) => (
                    <div key={block.title} className="bg-white border border-sand-100 rounded-2xl p-4">
                      <div className="font-semibold text-sm text-ink-900 mb-2">{block.title}</div>
                      <ul className="space-y-1.5">
                        {block.exams.map((exam) => (
                          <li key={exam} className="text-xs text-ink-500 leading-snug">
                            {exam}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'assessment' && <DashboardAssessmentTab onOpenFullAssessment={() => navigate('/assessment')} />}
          {activeTab === 'roadmap' && <DashboardRoadmapsTab onExplore={() => navigate('/explore')} />}
          {activeTab === 'chat' && <DashboardChatTab />}
          {activeTab === 'compare' && <DashboardCompareTab />}
          {activeTab === 'profile' && <DashboardProfileTab />}
        </main>
      </div>
    </div>
  )
}

