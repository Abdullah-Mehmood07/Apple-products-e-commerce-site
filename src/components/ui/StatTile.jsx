import { Link } from 'react-router-dom'

export default function StatTile({ label, value, subLabel, to, 'data-anim': dataAnim }) {
  return (
    <Link
      to={to}
      data-anim={dataAnim}
      className="bg-[#050505] p-8 group block min-h-[160px] flex flex-col justify-between"
    >
      <div>
        <p className="text-white/30 text-[10px] tracking-[0.3em] uppercase">{label}</p>
        <p className="text-white font-thin text-xl tracking-[0.1em] mt-2">{value}</p>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-white/30 text-xs tracking-[0.2em]">{subLabel}</p>
        <span className="text-white/30 group-hover:text-white/70 transition-all duration-300 group-hover:translate-x-1 inline-block">→</span>
      </div>
    </Link>
  )
}
