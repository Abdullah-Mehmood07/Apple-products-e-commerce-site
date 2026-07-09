export default function SectionLabel({ children, className = '' }) {
  return (
    <p className={`text-white/20 text-[10px] tracking-[0.5em] uppercase mb-6 ${className}`}>
      {children}
    </p>
  )
}
