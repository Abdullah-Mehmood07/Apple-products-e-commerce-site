export default function PageHeader({ eyebrow, title, subtitle, className = '' }) {
  return (
    <div className={`px-8 md:px-16 pt-16 pb-12 border-b border-white/[0.06] ${className}`}>
      {eyebrow && (
        <p className="text-white/20 text-[10px] tracking-[0.6em] uppercase mb-3">{eyebrow}</p>
      )}
      <h1 className="text-white font-thin text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-[0.1em] uppercase">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-5 text-white/30 text-sm leading-relaxed max-w-md">{subtitle}</p>
      )}
    </div>
  )
}
