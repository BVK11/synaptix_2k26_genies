import { useEffect, useMemo, useRef, useState } from 'react'

export default function DashboardChatTab() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [error, setError] = useState('')
  const boxRef = useRef(null)

  const suggestions = useMemo(
    () => ['What careers suit me?', 'Best colleges for CSE?', 'Data Science skills?'],
    [],
  )

  useEffect(() => {
    setMessages([
      { role: 'assistant', content: "Hi! I'm your AI Career Coach. Ask me anything about careers, skills, colleges, or your roadmap." },
    ])
  }, [])

  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])

  const send = async (text) => {
    const msg = (text ?? input).trim()
    if (!msg) return
    setError('')
    setInput('')
    setTyping(true)

    setMessages((m) => [...m, { role: 'user', content: msg }])

    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content:
            'Great question. In this demo, imagine AI recommending 3 careers and a roadmap based on your profile. In production, this would call a real AI backend.',
        },
      ])
      setTyping(false)
    }, 800)
  }

  return (
    <div className="max-w-2xl mx-auto flex flex-col">
      <div className="bg-white rounded-3xl border border-sand-100 p-6">
        <div ref={boxRef} className="space-y-4 mb-4 max-h-[420px] overflow-y-auto pr-2">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} gap-3`}>
              {m.role !== 'user' ? (
                <div className="w-8 h-8 rounded-xl bg-ink-900 flex items-center justify-center flex-shrink-0">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fdfaf4" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
                  </svg>
                </div>
              ) : null}

              <div
                className={`rounded-2xl px-4 py-3 shadow-sm border max-w-sm ${
                  m.role === 'user'
                    ? 'bg-ink-900 text-sand-50 border-ink-900 rounded-tr-sm'
                    : 'bg-white text-ink-700 border-sand-100 rounded-tl-sm'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.content}</p>
              </div>
            </div>
          ))}

          {typing ? (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-xl bg-ink-900 flex items-center justify-center flex-shrink-0" />
              <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border border-sand-100 flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-sand-400 animate-bounce" style={{ animationDelay: '0s' }} />
                <div className="w-2 h-2 rounded-full bg-sand-400 animate-bounce" style={{ animationDelay: '0.15s' }} />
                <div className="w-2 h-2 rounded-full bg-sand-400 animate-bounce" style={{ animationDelay: '0.3s' }} />
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="bg-sand-100 text-ink-600 text-xs px-3 py-1.5 rounded-full hover:bg-sand-200 transition-colors font-medium"
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex gap-3 bg-white border border-sand-200 rounded-2xl p-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') send()
            }}
            placeholder="Ask your career coach anything..."
            className="flex-1 outline-none text-sm text-ink-700 bg-transparent placeholder:text-ink-300 font-body"
          />
          <button
            type="button"
            onClick={() => send()}
            className="w-10 h-10 rounded-xl bg-ink-900 flex items-center justify-center hover:bg-ink-800 transition-colors flex-shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fdfaf4" strokeWidth="2" strokeLinecap="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>

        {error ? <div className="text-xs text-coral-600 mt-3">{error}</div> : null}
      </div>
    </div>
  )
}

