import { Link } from 'react-router-dom'

export default function EmptyState({ message, sub, cta = 'Browse Products', ctaTo = '/shop' }) {
  return (
    <div className="flex flex-col items-start gap-6 max-w-lg">
      <p className="text-white/30 text-sm leading-relaxed">{message}</p>
      {sub && <p className="text-white/20 text-sm">{sub}</p>}
      <Link
        to={ctaTo}
        className="px-8 py-3 border border-white/15 hover:border-white/40 text-white/40 hover:text-white/80 text-xs tracking-[0.35em] uppercase transition-all duration-300"
      >
        {cta}
      </Link>
    </div>
  )
}
