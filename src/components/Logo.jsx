export default function Logo({ className = '', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-2.5 cursor-pointer ${className}`}
      style={{ background: 'transparent', border: 0, padding: 0 }}
    >
      <div className="w-8 h-8 rounded-xl bg-ink-900 flex items-center justify-center flex-shrink-0">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f7f0e0"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      </div>
      <span className="font-display font-bold text-xl text-ink-900 tracking-tight">CareerVerse</span>
    </button>
  )
}

