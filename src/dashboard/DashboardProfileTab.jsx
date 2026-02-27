import { useAuth } from '../context/AuthContext.tsx'

const LEVEL_BADGE = {
  '10TH': '🎓 10th Student',
  INTER: '🎓 Intermediate Student',
  BTECH: '🎓 BTech Student',
  GRADUATE: '🎓 Graduate',
  JOB_SEEKER: '🧭 Job Seeker',
}

const LEVEL_SUMMARY = {
  '10TH': 'Focus this year: pick the right stream (PCM / PCB / Commerce / Arts) and understand exams like JEE, NEET, NID, CLAT and NDA.',
  INTER:
    'You are in the crucial Inter phase — balance boards with entrances (JEE / NEET / CA / design / law) and short-list colleges.',
  BTECH:
    'You are in BTech — build skills, projects and interview prep for placements, GATE or MS abroad depending on your goal.',
  GRADUATE:
    'You are a graduate — decide between UPSC, MBA, higher studies or corporate ladder and plan 1–2 key exams accordingly.',
  JOB_SEEKER:
    'You are a job seeker — sharpen skills, build portfolio and use targeted applications to break into your next role.',
}

export default function DashboardProfileTab() {
  const { user } = useAuth()
  const email = user?.email || 'demo.user@careerverse.app'
  const avatarLetter = email[0]?.toUpperCase() || 'U'
  const level = user?.educationLevel || 'BTECH'
  const badge = LEVEL_BADGE[level] || '🎓 Careerverse Demo'
  const summary = LEVEL_SUMMARY[level] || 'Set a clear goal and use exams, skills and projects to move towards it.'

  return (
    <div className="max-w-xl">
      <div className="bg-white rounded-3xl p-8 border border-sand-100 mb-5">
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-sand-300 to-coral-300 flex items-center justify-center font-display font-bold text-white text-3xl">
            {avatarLetter}
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-ink-900">{email}</h2>
            <p className="text-ink-400 text-sm">Profile type: {level}</p>
            <span className="tag bg-ink-900 text-sand-100 mt-2 inline-flex">{badge}</span>
          </div>
        </div>

        <div className="bg-sand-50 rounded-2xl p-4 mb-5">
          <div className="text-xs text-ink-400 mb-1">Stage Guidance</div>
          <div className="text-sm font-semibold text-ink-800">{summary}</div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-sand-50 rounded-xl p-4">
            <div className="text-xs text-ink-400 mb-1">Suggested Focus</div>
            <div className="text-sm font-semibold text-ink-800">
              {level === '10TH' && 'Decide stream + list possible careers'}
              {level === 'INTER' && 'Balance boards with entrance preparation'}
              {level === 'BTECH' && 'Projects, DSA and internships / placements'}
              {level === 'GRADUATE' && 'Pick 1–2 main exams (UPSC / MBA / GATE)'}
              {level === 'JOB_SEEKER' && 'Upskill, portfolio and targeted applications'}
              {!['10TH', 'INTER', 'BTECH', 'GRADUATE', 'JOB_SEEKER'].includes(level) && 'Clarify next-step goal'}
            </div>
          </div>
          <div className="bg-sand-50 rounded-xl p-4">
            <div className="text-xs text-ink-400 mb-1">Next 90 Days</div>
            <div className="text-sm font-semibold text-ink-800">
              {level === '10TH' && 'Lock stream + explore 3–5 careers in depth'}
              {level === 'INTER' && 'Finish NCERT once and start timed mock tests'}
              {level === 'BTECH' && 'Complete 1–2 projects and 50–75 DSA problems'}
              {level === 'GRADUATE' && 'Cover core syllabus once for your chosen exam'}
              {level === 'JOB_SEEKER' && 'Finish 1 course and apply to 20–30 targeted roles'}
              {!['10TH', 'INTER', 'BTECH', 'GRADUATE', 'JOB_SEEKER'].includes(level) && 'Define a concrete 3‑month target'}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

