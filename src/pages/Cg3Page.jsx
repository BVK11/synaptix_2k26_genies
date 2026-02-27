import { useState } from 'react'

export default function Cg3Page() {
  const [page, setPage] = useState('roadmap')
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { from: 'ai', text: 'Hi! Ask me anything about your career path.' },
  ])
  const [typing, setTyping] = useState(false)

  const send = (text) => {
    const msg = (text ?? input).trim()
    if (!msg) return
    setMessages((m) => [...m, { from: 'user', text: msg }])
    setInput('')
    setTyping(true)
    window.setTimeout(() => {
      setTyping(false)
      setMessages((m) => [
        ...m,
        {
          from: 'ai',
          text: 'Great question! Based on your interest, I recommend building strong fundamentals and working on real-world projects.',
        },
      ])
    }, 1200)
  }

  return (
    <div>
      <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
        <div className="font-display text-xl font-bold">CareerVerse</div>
        <div className="flex gap-6 text-sm font-medium">
          <button type="button" onClick={() => setPage('roadmap')} className="hover:text-black">
            Roadmap
          </button>
          <button type="button" onClick={() => setPage('chat')} className="hover:text-black">
            AI Career Chat
          </button>
        </div>
      </nav>

      {page === 'roadmap' && (
        <div className="page active">
          <section className="relative">
            <div
              className="h-72 bg-cover bg-center flex items-end p-10"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555949963-aa79dcee981c')" }}
            >
              <div>
                <h1 className="text-5xl font-display text-white font-black">Data Scientist</h1>
                <p className="text-white text-lg mt-2">AI • Machine Learning • Analytics</p>
              </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 py-12">
              <h2 className="font-display text-3xl mb-4">Career Overview</h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Data Scientists analyze complex data to help organizations make strategic decisions. They combine statistics, programming,
                and domain knowledge to build predictive models.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <div className="bg-white p-6 rounded-2xl shadow">
                  <h3 className="font-semibold mb-2">📈 Growth Potential</h3>
                  <p className="text-2xl font-bold text-sage-500">4.8 / 5</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow">
                  <h3 className="font-semibold mb-2">💰 Salary Range</h3>
                  <p className="text-2xl font-bold">₹8L – ₹30L</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow">
                  <h3 className="font-semibold mb-2">🎓 Education</h3>
                  <p className="text-gray-600">B.Tech / BSc + ML Specialization</p>
                </div>
              </div>

              <h2 className="font-display text-3xl mb-8">Career Roadmap</h2>

              <div className="timeline pl-16 space-y-10">
                {[
                  { title: 'Phase 1: Foundations', items: ['Learn Python basics', 'Statistics fundamentals', 'Linear Algebra'], time: '3–4 Months' },
                  { title: 'Phase 2: Core Skills', items: ['Machine Learning', 'Data Visualization', 'SQL & Databases'], time: '4–6 Months' },
                  { title: 'Phase 3: Projects', items: ['Build ML models', 'Kaggle competitions', 'Portfolio website'], time: '3 Months' },
                  { title: 'Phase 4: Internships', items: ['Apply for internships', 'Networking', 'Real-world datasets'], time: '6 Months' },
                  { title: 'Phase 5: Job Preparation', items: ['Resume & LinkedIn', 'Mock Interviews', 'System Design Basics'], time: '2 Months' },
                ].map((p, idx) => (
                  <div key={p.title}>
                    <div className="absolute -left-2 w-10 h-10 bg-sand-500 rounded-full flex items-center justify-center text-white font-bold">
                      {idx + 1}
                    </div>
                    <h3 className="font-semibold text-xl">{p.title}</h3>
                    <ul className="list-disc ml-5 mt-2 text-gray-600">
                      {p.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                    <p className="text-sm text-gray-400 mt-2">Timeline: {p.time}</p>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <button type="button" className="bg-ink-900 text-white px-8 py-4 rounded-2xl font-semibold hover:opacity-90 transition">
                  Save Roadmap
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {page === 'chat' && (
        <div className="page active">
          <div className="max-w-3xl mx-auto px-6 py-12 flex flex-col h-[80vh]">
            <h1 className="font-display text-4xl mb-6">AI Career Chat</h1>

            <div className="flex-1 overflow-y-auto space-y-4 mb-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`${m.from === 'ai' ? 'chat-bubble-ai shadow w-fit max-w-md' : 'chat-bubble-user w-fit max-w-md ml-auto'} p-4`}
                >
                  {m.text}
                </div>
              ))}
              {typing ? (
                <div className="chat-bubble-ai p-4 flex gap-2 w-fit">
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                  <div className="typing-dot" />
                </div>
              ) : null}
            </div>

            <div className="flex flex-wrap gap-3 mb-4">
              <button type="button" onClick={() => send('How to become Data Scientist?')} className="px-4 py-2 bg-sand-100 rounded-full text-sm">
                How to become Data Scientist?
              </button>
              <button type="button" onClick={() => send('MBA or MTech?')} className="px-4 py-2 bg-sand-100 rounded-full text-sm">
                MBA or MTech?
              </button>
              <button type="button" onClick={() => send('Government jobs after BTech?')} className="px-4 py-2 bg-sand-100 rounded-full text-sm">
                Government jobs after BTech?
              </button>
            </div>

            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') send()
                }}
                type="text"
                placeholder="Type your question..."
                className="flex-1 border rounded-xl px-4 py-3 outline-none"
              />
              <button type="button" onClick={() => send()} className="bg-ink-900 text-white px-6 rounded-xl">
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

