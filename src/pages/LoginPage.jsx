import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/Logo.jsx'
import { useAuth } from '../context/AuthContext.tsx'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login, loading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [educationLevel, setEducationLevel] = useState('BTECH')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!email || !educationLevel) {
      setError('Please enter email and select education level.')
      return
    }
    login(email, educationLevel)
    navigate('/dashboard')
  }

  const loginDemo = (level) => {
    const map = {
      '10TH': '10th@careerverse.demo',
      INTER: 'inter@careerverse.demo',
      BTECH: 'btech@careerverse.demo',
      GRADUATE: 'graduate@careerverse.demo',
      JOB_SEEKER: 'jobseeker@careerverse.demo',
    }
    const demoEmail = map[level]
    if (!demoEmail) return
    login(demoEmail, level)
    navigate('/dashboard')
  }

  return (
    <div className="min-h-screen hero-mesh flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-md">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-ink-400 text-sm mb-8 hover:text-ink-700 transition-colors"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Home
        </button>

        <div className="bg-white rounded-3xl p-8 shadow-2xl border border-sand-100">
          <div className="mb-8">
            <Logo onClick={() => navigate('/')} />
          </div>

          <h2 className="font-display text-3xl font-bold text-ink-900 mb-1">Welcome back</h2>
          <p className="text-ink-400 text-sm mb-8">Sign in to continue your career journey</p>

          <button
            type="button"
            className="w-full flex items-center justify-center gap-3 bg-sand-50 border border-sand-200 rounded-xl py-3 text-sm font-medium text-ink-700 hover:bg-sand-100 transition-colors mb-5"
            disabled
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-sand-200" />
            <span className="text-xs text-ink-300 font-medium">or</span>
            <div className="flex-1 h-px bg-sand-200" />
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="text-xs font-semibold text-ink-500 block mb-2">Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-sand-50 border border-sand-200 rounded-xl px-4 py-3 text-sm text-ink-700 outline-none focus:border-sand-500 focus:bg-white transition-all font-body placeholder:text-ink-300"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-500 block mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-sand-50 border border-sand-200 rounded-xl px-4 py-3 text-sm text-ink-700 outline-none focus:border-sand-500 focus:bg-white transition-all font-body placeholder:text-ink-300"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-ink-500 block mb-2">Education Level</label>
              <select
                value={educationLevel}
                onChange={(e) => setEducationLevel(e.target.value)}
                className="w-full bg-sand-50 border border-sand-200 rounded-xl px-4 py-3 text-sm text-ink-700 outline-none focus:border-sand-500 focus:bg-white transition-all font-body"
              >
                <option value="10TH">10th Student</option>
                <option value="INTER">Intermediate Student</option>
                <option value="BTECH">BTech Student</option>
                <option value="GRADUATE">Graduate</option>
                <option value="JOB_SEEKER">Job Seeker</option>
              </select>
            </div>
            <div className="flex justify-end">
              <button type="button" className="text-xs text-sand-600 font-semibold hover:text-sand-800 transition-colors">
                Forgot password?
              </button>
            </div>
            {error ? <div className="text-xs text-coral-600">{error}</div> : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-ink-900 text-sand-50 py-3.5 rounded-xl font-semibold text-sm hover:bg-ink-800 transition-all hover:shadow-lg mt-2 disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign In →'}
            </button>
          </form>

          <div className="mt-6">
            <div className="text-xs font-semibold text-ink-400 uppercase tracking-widest mb-2">Demo logins</div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => loginDemo('10TH')}
                className="w-full text-left text-xs bg-sand-50 hover:bg-sand-100 border border-sand-200 rounded-xl px-3 py-2"
              >
                Login as 10th Student
              </button>
              <button
                type="button"
                onClick={() => loginDemo('INTER')}
                className="w-full text-left text-xs bg-sand-50 hover:bg-sand-100 border border-sand-200 rounded-xl px-3 py-2"
              >
                Login as Inter Student
              </button>
              <button
                type="button"
                onClick={() => loginDemo('BTECH')}
                className="w-full text-left text-xs bg-sand-50 hover:bg-sand-100 border border-sand-200 rounded-xl px-3 py-2"
              >
                Login as BTech Student
              </button>
              <button
                type="button"
                onClick={() => loginDemo('GRADUATE')}
                className="w-full text-left text-xs bg-sand-50 hover:bg-sand-100 border border-sand-200 rounded-xl px-3 py-2"
              >
                Login as Graduate
              </button>
              <button
                type="button"
                onClick={() => loginDemo('JOB_SEEKER')}
                className="w-full text-left text-xs bg-sand-50 hover:bg-sand-100 border border-sand-200 rounded-xl px-3 py-2"
              >
                Login as Job Seeker
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

