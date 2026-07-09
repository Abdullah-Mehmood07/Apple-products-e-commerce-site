export default function GhostButton({ children, type = 'button', disabled = false, onClick, className = '' }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`border border-white/15 hover:border-white/40 text-white/40 hover:text-white/80 text-xs tracking-[0.35em] uppercase transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed ${className}`}
    >
      {children}
    </button>
  )
}
