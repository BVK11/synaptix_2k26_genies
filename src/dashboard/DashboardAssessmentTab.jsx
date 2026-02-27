import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext.tsx'

const DEFAULT_QUESTIONS = [
  {
    id: 'subjects',
    title: 'Which subjects excite you the most?',
    options: [
      '🧮 Mathematics & Physics',
      '🧬 Biology & Chemistry',
      '📚 History & Literature',
      '💻 Computers & Technology',
      '💰 Commerce & Economics',
      '🎨 Art & Design',
    ],
  },
  {
    id: 'workstyle',
    title: 'What type of work feels most enjoyable?',
    options: ['🧠 Solving puzzles', '🧑‍🤝‍🧑 Helping people', '🎨 Creating visuals', '📊 Working with data', '🧭 Leading teams', '🛠️ Building products'],
  },
  {
    id: 'goal',
    title: 'Your current goal is closest to…',
    options: ['🎓 Get clarity', '📈 High salary path', '🌍 Work abroad', '🏠 Remote/freelance', '🏛️ Government job', '🚀 Startup journey'],
  },
]

const QUESTIONS_BY_LEVEL = {
  '10TH': [
    {
      id: 'tenth_next',
      title: 'What are you leaning towards after 10th?',
      options: [
        'Science (PCM – JEE path)',
        'Science (PCB – NEET path)',
        'Commerce (CA / business)',
        'Arts & Humanities',
        'Diploma / ITI / skill track',
        'Not sure – want to explore first',
      ],
    },
    {
      id: 'tenth_exams',
      title: 'Which entrance exams sound most relevant right now?',
      options: [
        'Engineering (JEE / state engineering exams)',
        'Medical (NEET)',
        'Design / Architecture (NID / NIFT / UCEED / NATA)',
        'Commerce / CA (CA Foundation, CMA)',
        'Law / Defence (CLAT / NDA)',
        'Not sure – need guidance',
      ],
    },
    {
      id: 'tenth_clarity',
      title: 'How clear are you about your career direction?',
      options: [
        'Very clear – just need a roadmap',
        'Somewhat clear – 2–3 options in mind',
        'Confused between science / commerce / arts',
        'No idea – starting from zero',
      ],
    },
  ],
  INTER: [
    {
      id: 'inter_stream',
      title: 'Your current Inter combination is closest to…',
      options: [
        'MPC / PCM (Maths, Physics, Chemistry)',
        'BiPC / PCB (Biology, Physics, Chemistry)',
        'Commerce with Maths',
        'Commerce without Maths',
        'Humanities / Arts',
        'Other / vocational combination',
      ],
    },
    {
      id: 'inter_primary_goal',
      title: 'Your primary goal after Inter is…',
      options: [
        'Top engineering college (IIT / NIT / IIIT / Tier‑1)',
        'MBBS / BDS / other medical course',
        'CA / Commerce & finance track',
        'Design / Architecture / Law / Defence',
        'Study abroad for undergraduate degree',
        'Not sure – still exploring',
      ],
    },
    {
      id: 'inter_prep_style',
      title: 'How are you preparing for entrances right now?',
      options: [
        'Coaching + self study daily',
        'Self study with online resources',
        'Focusing on board exams first',
        'Have not started serious prep yet',
        'Only planning to write a few exams casually',
      ],
    },
  ],
  BTECH: [
    {
      id: 'btech_goal',
      title: 'What is your preferred path after BTech?',
      options: [
        'Software job / product company',
        'Data / AI / analytics roles',
        'Core + GATE / PSU opportunities',
        'MBA / management track',
        'MS abroad',
        'Not sure – need clarity',
      ],
    },
    {
      id: 'btech_exam_interest',
      title: 'Which exams are you seriously considering?',
      options: [
        'GATE',
        'CAT / XAT / other MBA exams',
        'GRE + IELTS / TOEFL',
        'Government exams (UPSC / SSC / Bank / others)',
        'No major exams – focus on placements only',
        'Still deciding',
      ],
    },
    {
      id: 'btech_readiness',
      title: 'Where do you stand right now in terms of preparation?',
      options: [
        'Strong projects + DSA – ready for placements',
        'Basics done – need a structured roadmap',
        'Just getting started with skills',
        'Planning to change branch / field completely',
      ],
    },
  ],
  GRADUATE: [
    {
      id: 'grad_goal',
      title: 'What are you mainly aiming for now?',
      options: [
        'UPSC / State civil services',
        'MBA / management roles',
        'Higher studies / research (MTech / MSc / PhD)',
        'Corporate job or career switch',
        'Study / work abroad',
        'Not sure – exploring options',
      ],
    },
    {
      id: 'grad_constraints',
      title: 'Your biggest constraint right now is…',
      options: [
        'Time (job + preparation is difficult)',
        'Money / exam or college fees',
        'Family responsibilities / location',
        'Lack of clarity / information',
        'Consistency / discipline',
        'None – ready to go all in',
      ],
    },
    {
      id: 'grad_exam_plan',
      title: 'Which exam track attracts you the most?',
      options: [
        'UPSC / State PSC',
        'CAT / XAT / GMAT',
        'GATE / CSIR NET / other technical exams',
        'IELTS / TOEFL + GRE',
        'Bank / SSC / other govt exams',
        'Not exam-focused – prefer skill based path',
      ],
    },
  ],
  JOB_SEEKER: [
    {
      id: 'js_target',
      title: 'What kind of switch are you trying for?',
      options: [
        'Software / web / app developer',
        'Data / analytics / BI roles',
        'Digital marketing / growth',
        'Product / business / operations',
        'Government / bank / PSU role',
        'Not sure – open to options',
      ],
    },
    {
      id: 'js_current_status',
      title: 'Where are you right now in your job journey?',
      options: [
        'Final year student / fresher',
        '0–2 years experience',
        '2–5 years – looking to switch',
        'Career break and restarting',
        'No prior experience, starting new',
      ],
    },
    {
      id: 'js_priority',
      title: 'What is your top priority for the next 6 months?',
      options: [
        'Get any stable job quickly',
        'Target higher salary / better company',
        'Switch to new field (IT, data, etc.)',
        'Prepare for government exams',
        'Build portfolio and freelancing income',
      ],
    },
  ],
}

const SUBTITLE_BY_LEVEL = {
  '10TH': '3 quick questions to align your stream, future careers and entrance exams (IIT / NEET / Design / CA / Govt).',
  INTER:
    'Preview which careers fit your Inter combination and exam plans — JEE, NEET, CA, design, law, abroad and more.',
  BTECH:
    'Shortcut check for BTech: which roles (software, data, product, government, abroad) best match your current interests.',
  GRADUATE:
    'High-level check for post-graduation paths like UPSC, MBA, higher studies or corporate careers before the full AI assessment.',
  JOB_SEEKER:
    'Quick reflection to see which switch paths (IT, data, marketing, govt, abroad) align with how you like to work.',
}

export default function DashboardAssessmentTab({ onOpenFullAssessment }) {
  const { user } = useAuth()
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState({})

  const level = user?.educationLevel || 'BTECH'
  const questions = QUESTIONS_BY_LEVEL[level] || DEFAULT_QUESTIONS
  const q = questions[idx]
  const total = questions.length
  const progressPct = useMemo(() => Math.round(((idx + 1) / total) * 100), [idx, total])
  const subtitle = SUBTITLE_BY_LEVEL[level] || 'Quick preview inside dashboard (full assessment available too)'

  const select = (opt) => setAnswers((a) => ({ ...a, [q.id]: opt }))
  const selected = answers[q.id]

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl p-8 border border-sand-100 shadow-sm mb-6">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-sand-100 flex items-center justify-center mx-auto mb-4">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#a87b27" strokeWidth="2" strokeLinecap="round">
              <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" />
              <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" />
            </svg>
          </div>
          <h2 className="font-display text-2xl font-bold text-ink-900 mb-2">Career Assessment</h2>
          <p className="text-ink-400 text-sm">{subtitle}</p>
        </div>

        <div className="mb-6">
          <div className="text-xs font-semibold text-sand-600 uppercase tracking-widest mb-1">
            Question {idx + 1} of {total}
          </div>
          <div className="progress-track mb-5">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <h3 className="font-display text-lg font-bold text-ink-900 mb-5">{q.title}</h3>

          <div className="grid grid-cols-2 gap-3">
            {q.options.map((opt) => {
              const active = selected === opt
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => select(opt)}
                  className={`border rounded-xl p-4 cursor-pointer transition-all text-sm text-left ${
                    active ? 'border-ink-900 bg-ink-900 text-sand-50' : 'border-sand-200 hover:border-sand-500 hover:bg-sand-50 text-ink-700'
                  }`}
                >
                  {opt}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setIdx((v) => Math.max(0, v - 1))}
            className="w-full bg-sand-100 text-ink-700 py-4 rounded-2xl font-semibold hover:bg-sand-200 transition-all"
            disabled={idx === 0}
          >
            Back
          </button>
          <button
            type="button"
            onClick={() => setIdx((v) => Math.min(total - 1, v + 1))}
            className="w-full bg-ink-900 text-sand-50 py-4 rounded-2xl font-semibold hover:bg-ink-800 transition-all hover:shadow-lg"
            disabled={!selected}
          >
            {idx === total - 1 ? 'Finish' : 'Next Question →'}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 border border-sand-100">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-bold text-ink-900 mb-1">Want the full AI assessment?</h3>
            <p className="text-sm text-ink-400">Get results + top matches and explore all careers.</p>
          </div>
          <button
            type="button"
            onClick={onOpenFullAssessment}
            className="bg-ink-900 text-sand-50 px-5 py-3 rounded-xl text-sm font-bold hover:bg-ink-800 transition-all"
          >
            Open Full Assessment →
          </button>
        </div>
      </div>
    </div>
  )
}

