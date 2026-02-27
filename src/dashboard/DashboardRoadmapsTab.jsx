import { useMemo, useState } from 'react'
import { CAREERS_DB } from '../data/careers.js'
import { useAuth } from '../context/AuthContext.tsx'

const BASE_STEPS = [
  { id: 'python', label: 'Python Basics' },
  { id: 'html', label: 'HTML/CSS' },
  { id: 'git', label: 'Git & GitHub' },
  { id: 'oop', label: 'OOP Concepts' },
  { id: 'dsa', label: 'DSA Basics' },
  { id: 'sql', label: 'SQL & NoSQL' },
  { id: 'apis', label: 'REST APIs' },
  { id: 'sys', label: 'System Design' },
]

const STEPS_BY_LEVEL = {
  '10TH': [
    { id: 'stream', label: 'Choose 11th–12th stream (PCM / PCB / Commerce / Arts)' },
    { id: 'research', label: 'Research careers from each stream (IIT, NEET, CA, Design, Law, Govt)' },
    { id: 'exams', label: 'List entrance exams you may attempt (JEE, NEET, NID, CLAT, NDA, etc.)' },
    { id: 'talk', label: 'Discuss options with parents / teachers and lock direction' },
  ],
  INTER: [
    { id: 'syllabus', label: 'Finish boards + NCERT basics for core subjects' },
    { id: 'plan', label: 'Create timetable for JEE / NEET / CA Foundation / other goals' },
    { id: 'mocks', label: 'Attempt regular mock tests and analyse mistakes' },
    { id: 'counselling', label: 'Understand counselling / application process for colleges' },
  ],
  BTECH: BASE_STEPS,
  GRADUATE: [
    { id: 'path', label: 'Decide primary path (UPSC, MBA, higher studies, corporate)' },
    { id: 'syllabusGrad', label: 'Download syllabus / exam pattern for your chosen exams' },
    { id: 'planGrad', label: 'Set 6–12 month prep plan with weekly targets' },
    { id: 'mocksGrad', label: 'Take mocks and iterate on weak areas' },
  ],
  JOB_SEEKER: [
    { id: 'gap', label: 'Identify skill gaps vs target role (IT, data, marketing, govt)' },
    { id: 'course', label: 'Pick 1–2 focused courses / certifications' },
    { id: 'portfolio', label: 'Build resume, LinkedIn and 2–3 strong projects / case studies' },
    { id: 'apply', label: 'Apply weekly and practice interviews / online tests' },
  ],
}

const DEMO_CAREER_BY_LEVEL = {
  '10TH': 'Software Engineer',
  INTER: 'MBBS Doctor',
  BTECH: 'Software Engineer',
  GRADUATE: 'IAS / Civil Services',
  JOB_SEEKER: 'Digital Marketing Strategist',
}

const SAVED_BY_LEVEL = {
  '10TH': ['Software Engineer', 'MBBS Doctor', 'Graphic Designer'],
  INTER: ['Software Engineer', 'MBBS Doctor', 'Graphic Designer'],
  BTECH: ['Software Engineer', 'Data Scientist', 'Product Manager'],
  GRADUATE: ['IAS / Civil Services', 'Product Manager', 'Investment Banker'],
  JOB_SEEKER: ['Software Engineer', 'Data Engineer', 'Digital Marketing Strategist'],
}

export default function DashboardRoadmapsTab({ onExplore }) {
  const { user } = useAuth()
  const [progress, setProgress] = useState({})

  const level = user?.educationLevel || 'BTECH'

  const steps = useMemo(() => STEPS_BY_LEVEL[level] || BASE_STEPS, [level])

  const pct = useMemo(() => {
    const done = steps.filter((s) => progress[s.id]).length
    return Math.round((done / steps.length) * 100)
  }, [progress, steps])

  const toggle = (stepId) => {
    const nextDone = !progress[stepId]
    setProgress((p) => ({ ...p, [stepId]: nextDone }))
  }

  const demoCareerName = DEMO_CAREER_BY_LEVEL[level] || 'Software Engineer'
  const demoCareer = useMemo(
    () => CAREERS_DB.find((c) => c.name === demoCareerName) || CAREERS_DB[0],
    [demoCareerName],
  )

  const taglineByLevel = {
    '10TH': 'Foundation roadmap for your 10th, streams and entrance direction.',
    INTER: 'Roadmap for boards + entrances like JEE / NEET / CA / design.',
    BTECH: 'Placement-focused roadmap · 12–18 months.',
    GRADUATE: 'Planner for UPSC, MBA, higher studies or corporate roles.',
    JOB_SEEKER: 'Execution roadmap for job switch and upskilling.',
  }

  const savedNames = SAVED_BY_LEVEL[level] || SAVED_BY_LEVEL.BTECH

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-7 border border-sand-100">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="tag bg-sand-100 text-sand-700 mb-2 inline-flex">Active Roadmap</div>
            <h2 className="font-display text-2xl font-bold text-ink-900">{demoCareer.name}</h2>
            <p className="text-sm text-ink-400 mt-1">
              {taglineByLevel[level] || 'Sample roadmap view for your profile.'}
            </p>
          </div>
          <button type="button" onClick={onExplore} className="text-sm text-sand-600 font-semibold hover:text-sand-800 underline underline-offset-2">
            Explore careers →
          </button>
        </div>

        <div className="mt-6">
          <div className="flex justify-between text-xs mb-2">
            <span className="text-ink-400">Progress</span>
            <span className="font-semibold text-sand-600">{pct}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="text-xs text-ink-400 mt-2">Demo-only progress (stored in memory for this session).</div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-7 border border-sand-100">
        <h3 className="font-display text-lg font-bold text-ink-900 mb-4">Checklist</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {steps.map((s) => (
            <label key={s.id} className="flex items-center gap-3 bg-sand-50 border border-sand-100 rounded-2xl p-4 cursor-pointer">
              <input type="checkbox" checked={!!progress[s.id]} onChange={() => toggle(s.id)} />
              <span className="text-sm text-ink-700 font-medium">{s.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-3xl p-7 border border-sand-100">
        <h3 className="font-display text-lg font-bold text-ink-900 mb-4">Saved Roadmaps</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {savedNames.map((name) => (
            <div key={name} className="card-lift bg-white rounded-2xl p-6 border border-sand-100 relative overflow-hidden">
              <div className="tag bg-sand-100 text-sand-700 mb-2 inline-flex">{name.split(' ')[0]}</div>
              <div className="font-display font-bold text-base text-ink-900">{name}</div>
              <div className="text-xs text-ink-400 mt-1">Demo card</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

