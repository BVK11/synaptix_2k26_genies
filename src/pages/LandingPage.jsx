import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import { useAuth } from '../context/AuthContext.tsx'

export default function LandingPage() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { user, logout } = useAuth()

  const todayLabel = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-IN', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      }).format(new Date())
    } catch {
      return 'Friday, 27 February 2026'
    }
  }, [])

  const go = (path) => {
    setMobileOpen(false)
    navigate(path)
    window.scrollTo(0, 0)
  }

  const scrollToFeatures = () => {
    setMobileOpen(false)
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div>
      <nav className="nav-glass fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo onClick={() => go('/')} />

          <div className="nav-desktop flex items-center gap-8">
            <button className="nav-link" type="button" onClick={() => go('/')}>
              Home
            </button>
            <button className="nav-link" type="button" onClick={scrollToFeatures}>
              Explore Careers
            </button>
            <button className="nav-link" type="button" onClick={() => go('/dashboard')}>
              Dashboard
            </button>
            {user ? (
              <button
                className="nav-link"
                type="button"
                onClick={() => {
                  logout()
                  navigate('/login')
                }}
              >
                Logout
              </button>
            ) : (
              <button className="nav-link" type="button" onClick={() => go('/login')}>
                Login
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go('/dashboard')}
              className="hidden md:flex items-center gap-2 bg-ink-900 text-sand-50 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-ink-800 transition-all hover:shadow-lg hover:-translate-y-0.5"
            >
              Get Started
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="mobile-toggle hidden w-10 h-10 rounded-xl bg-sand-100 items-center justify-center"
              aria-label="Toggle mobile menu"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2c2620"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
          <button className="sidebar-item" type="button" onClick={() => go('/')}>
            Home
          </button>
          <button className="sidebar-item" type="button" onClick={scrollToFeatures}>
            Explore Careers
          </button>
          <button className="sidebar-item" type="button" onClick={() => go('/dashboard')}>
            Dashboard
          </button>
          <button className="sidebar-item" type="button" onClick={() => go('/login')}>
            Login
          </button>
          <button
            type="button"
            onClick={() => go('/dashboard')}
            className="mt-3 w-full bg-ink-900 text-sand-50 py-3 rounded-xl text-sm font-semibold"
          >
            Get Started →
          </button>
        </div>
      </nav>

      <section className="hero-mesh relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden dot-grid">
        <div className="orb w-96 h-96 bg-sand-300 opacity-30 top-0 -left-24 animate-float" style={{ animationDelay: '0s' }} />
        <div className="orb w-72 h-72 bg-coral-200 opacity-25 top-20 right-0 animate-float" style={{ animationDelay: '2s' }} />
        <div
          className="orb w-64 h-64 bg-sage-200 opacity-30 bottom-0 left-1/2 animate-float"
          style={{ animationDelay: '4s' }}
        />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white bg-opacity-80 border border-sand-200 rounded-full px-4 py-2 text-xs font-semibold text-ink-600 mb-8 shadow-sm animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse-soft inline-block" />
              AI-Powered Career Guidance Platform
            </div>

            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-black leading-[0.92] tracking-tight mb-8 animate-fade-up delay-100">
              Your Personal
              <br />
              <em className="grad-text not-italic">AI Career</em>
              <br />
              Mentor
            </h1>

            <p className="text-ink-500 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-up delay-200">
              CareerVerse uses advanced AI to understand your strengths, interests, and goals — then builds a personalized
              roadmap to your dream career. From 10th grade to working professional.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-up delay-300">
              <button
                type="button"
                onClick={() => go('/assessment')}
                className="group relative flex items-center gap-3 bg-ink-900 text-sand-50 px-8 py-4 rounded-2xl text-base font-semibold hover:bg-ink-800 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                </svg>
                Get Started — It's Free
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="group-hover:translate-x-1 transition-transform"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>

              <button
                type="button"
                onClick={scrollToFeatures}
                className="flex items-center gap-2 text-ink-600 font-semibold text-sm hover:text-ink-900 transition-colors underline underline-offset-4 decoration-sand-300 hover:decoration-sand-500"
              >
                Explore Features
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <polyline points="19 12 12 19 5 12" />
                </svg>
              </button>
            </div>

            <div className="relative max-w-3xl mx-auto animate-fade-up delay-400">
              <div className="gradient-border bg-white rounded-3xl shadow-2xl overflow-hidden">
                <div className="bg-ink-900 px-6 py-4 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-coral-400 opacity-80" />
                    <div className="w-3 h-3 rounded-full bg-sand-400 opacity-80" />
                    <div className="w-3 h-3 rounded-full bg-sage-400 opacity-80" />
                  </div>
                  <span className="text-sand-300 text-xs font-mono">CareerVerse AI Coach</span>
                  <span className="ml-auto text-sand-400 text-xs">{todayLabel}</span>
                </div>
                <div className="p-6 text-left bg-sand-50">
                  <div className="flex gap-3 mb-4">
                    <div className="w-8 h-8 rounded-full bg-ink-900 flex items-center justify-center flex-shrink-0">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fdfaf4" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                      </svg>
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-md">
                      <p className="text-sm text-ink-700 leading-relaxed">
                        Based on your interests in <strong>Mathematics</strong> and <strong>Problem Solving</strong>, I've
                        identified 3 high-growth career paths for you.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 mb-4 ml-11 flex-wrap">
                    <span className="tag bg-sage-100 text-sage-700">Software Engineering</span>
                    <span className="tag bg-sand-100 text-sand-700">Data Science</span>
                    <span className="tag bg-coral-50 text-coral-700">Product Design</span>
                  </div>

                  <div className="flex justify-end mb-4">
                    <div className="bg-ink-900 text-sand-50 rounded-2xl rounded-tr-sm px-4 py-3 max-w-xs">
                      <p className="text-sm leading-relaxed">Tell me more about Data Science! What skills do I need?</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-full bg-ink-900 flex items-center justify-center flex-shrink-0">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fdfaf4" strokeWidth="2">
                        <circle cx="12" cy="12" r="10" />
                        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                      </svg>
                    </div>
                    <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-sand-400 animate-bounce" style={{ animationDelay: '0s' }} />
                      <div className="w-2 h-2 rounded-full bg-sand-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
                      <div className="w-2 h-2 rounded-full bg-sand-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-8 top-1/3 bg-white rounded-2xl shadow-xl px-4 py-3 hidden md:block animate-float" style={{ animationDelay: '1s' }}>
                <div className="text-2xl font-display font-bold text-ink-900">50K+</div>
                <div className="text-xs text-ink-400 font-medium">Students guided</div>
              </div>
              <div className="absolute -right-8 bottom-1/4 bg-ink-900 text-sand-50 rounded-2xl shadow-xl px-4 py-3 hidden md:block animate-float" style={{ animationDelay: '3s' }}>
                <div className="text-2xl font-display font-bold">97%</div>
                <div className="text-xs text-sand-400 font-medium">Satisfaction rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 md:py-32 bg-white relative overflow-hidden">
        <div className="orb w-80 h-80 bg-sand-100 -top-20 -right-20 opacity-60" />
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <span className="tag bg-sand-100 text-sand-700 mb-4 inline-flex">What We Offer</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight text-ink-900 mb-4">
              Everything you need to
              <br />
              <span className="grad-text">navigate your career</span>
            </h2>
            <p className="text-ink-400 text-lg leading-relaxed">
              From assessing your strengths to generating actionable roadmaps — CareerVerse guides you at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-lift group relative bg-sand-50 border border-sand-100 rounded-3xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-sand-100 opacity-50 translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500" />
              <div className="icon-blob bg-sand-200 mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a87b27" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
                  <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
                </svg>
              </div>
              <span className="tag bg-sand-200 text-sand-700 mb-4 inline-flex">AI-Powered</span>
              <h3 className="font-display text-2xl font-bold text-ink-900 mb-3">AI Career Guidance</h3>
              <p className="text-ink-400 leading-relaxed text-sm mb-6">
                Our AI analyses your interests, academic background, and personality to suggest the most suitable career
                paths with detailed insights.
              </p>
            </div>

            <div className="card-lift group relative bg-ink-900 border border-ink-800 rounded-3xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-ink-800 opacity-40 translate-x-12 -translate-y-12 group-hover:scale-150 transition-transform duration-500" />
              <div className="icon-blob bg-ink-800 mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c49535" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
                  <line x1="8" y1="2" x2="8" y2="18" />
                  <line x1="16" y1="6" x2="16" y2="22" />
                </svg>
              </div>
              <span className="tag bg-sand-900 text-sand-400 mb-4 inline-flex">Step-by-Step</span>
              <h3 className="font-display text-2xl font-bold text-sand-50 mb-3">Personalized Roadmaps</h3>
              <p className="text-sand-400 leading-relaxed text-sm mb-6">
                Get a crystal-clear, month-by-month action plan tailored to your chosen career — with resources,
                milestones, and checkpoints.
              </p>
            </div>

            <div className="card-lift group relative bg-sage-50 border border-sage-100 rounded-3xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-sage-100 opacity-50 translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform duration-500" />
              <div className="icon-blob bg-sage-100 mb-6">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3a6651" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <span className="tag bg-sage-100 text-sage-700 mb-4 inline-flex">24/7 Available</span>
              <h3 className="font-display text-2xl font-bold text-ink-900 mb-3">Career Q&A Chat</h3>
              <p className="text-ink-400 leading-relaxed text-sm mb-6">
                Ask anything — from "What subjects should I choose?" to "How do I crack a Google interview?" — our AI coach
                answers instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-sand-100 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-ink-900 flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f7f0e0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                </svg>
              </div>
              <span className="font-display font-bold text-lg text-ink-900">CareerVerse</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-ink-400">
              <button type="button" className="hover:text-ink-700 transition-colors" onClick={() => go('/assessment')}>
                Assessment
              </button>
              <button type="button" className="hover:text-ink-700 transition-colors" onClick={() => go('/explore')}>
                Explore
              </button>
              <button type="button" className="hover:text-ink-700 transition-colors" onClick={() => go('/cg3')}>
                CG3
              </button>
              <button type="button" className="hover:text-ink-700 transition-colors" onClick={() => go('/cg4')}>
                CG4
              </button>
            </div>

            <p className="text-xs text-ink-300">© 2026 CareerVerse. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

